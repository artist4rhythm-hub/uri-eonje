// 우리 언제 만날까? — 자료 저장소 v1.3
// v1.3 (2026-12-02): 관제탑 스위치(config/flags) 읽기 추가
// v1 (2026-11-28): 처음 만듦. Firebase(익명 로그인 + Firestore 실시간) / 설정이 비어 있으면 이 기기 안 '체험 모드'
import { firebaseConfig, APP_VERSION } from './config.js';

const FB = 'https://www.gstatic.com/firebasejs/11.0.2/';
const ID_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789';
export function newId(n = 10) {
  const a = new Uint8Array(n); crypto.getRandomValues(a);
  return Array.from(a, (x) => ID_CHARS[x % ID_CHARS.length]).join('');
}

export async function createStore() {
  if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    try { return await firebaseStore(); } catch (e) { console.error('Firebase 연결 실패, 체험 모드로 엽니다', e); }
  }
  return localStore();
}

// ── Firebase ───────────────────────────────
async function firebaseStore() {
  const [{ initializeApp }, auth, fs] = await Promise.all([
    import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')
  ]);
  const app = initializeApp(firebaseConfig);
  const a = auth.getAuth(app);
  const db = fs.initializeFirestore(app, { localCache: fs.persistentLocalCache() });
  const user = await new Promise((resolve, reject) => {
    const off = auth.onAuthStateChanged(a, (u) => { if (u) { off(); resolve(u); } });
    auth.signInAnonymously(a).catch(reject);
  });
  const mref = (id) => fs.doc(db, 'meetings', id);
  return {
    mode: 'firebase',
    uid: user.uid,
    async createMeeting(data) {
      const id = newId();
      await fs.setDoc(mref(id), { ...data, owner: user.uid, createdAt: Date.now(), updatedAt: Date.now() });
      return id;
    },
    updateMeeting(id, patch) { return fs.updateDoc(mref(id), { ...patch, updatedAt: Date.now() }); },
    watchMeeting(id, cb) {
      return fs.onSnapshot(mref(id), (s) => cb(s.exists() ? { id, ...s.data() } : null), (e) => cb(null, e));
    },
    watchPeople(id, cb) {
      return fs.onSnapshot(fs.collection(db, 'meetings', id, 'people'), (q) => cb(q.docs.map((d) => ({ id: d.id, ...d.data() }))), (e) => cb([], e));
    },
    savePerson(id, data) { return fs.setDoc(fs.doc(db, 'meetings', id, 'people', user.uid), { ...data, updatedAt: Date.now() }); },
    removePerson(id, uid) { return fs.deleteDoc(fs.doc(db, 'meetings', id, 'people', uid)); },
    async getFlags() { const s = await fs.getDoc(fs.doc(db, 'config', 'flags')); return s.exists() ? s.data() : {}; },
    logError(msg, src) {
      try { fs.addDoc(fs.collection(db, 'errors'), { msg: String(msg).slice(0, 480), src: String(src || '').slice(0, 200), at: Date.now(), ua: navigator.userAgent.slice(0, 200), ver: APP_VERSION }); } catch (e) {}
    }
  };
}

// ── 체험 모드: 이 기기 안에서만 (탭끼리는 실시간으로 이어짐) ──
function localStore() {
  const K = 'ue.local.';
  let uid = localStorage.getItem(K + 'uid');
  if (!uid) { uid = 'local-' + newId(8); localStorage.setItem(K + 'uid', uid); }
  const bc = 'BroadcastChannel' in window ? new BroadcastChannel('ue-local') : null;
  const subs = new Set();
  const read = (k) => { try { return JSON.parse(localStorage.getItem(K + k)); } catch (e) { return null; } };
  const write = (k, v) => { localStorage.setItem(K + k, JSON.stringify(v)); subs.forEach((f) => f()); bc && bc.postMessage(k); };
  bc && (bc.onmessage = () => subs.forEach((f) => f()));
  window.addEventListener('storage', () => subs.forEach((f) => f()));
  const watch = (fn) => { subs.add(fn); setTimeout(fn, 0); return () => subs.delete(fn); };
  return {
    mode: 'local',
    uid,
    async createMeeting(data) { const id = newId(); write('m.' + id, { ...data, owner: uid, createdAt: Date.now(), updatedAt: Date.now() }); return id; },
    async updateMeeting(id, patch) { const m = read('m.' + id); if (m) write('m.' + id, { ...m, ...patch, updatedAt: Date.now() }); },
    watchMeeting(id, cb) { return watch(() => { const m = read('m.' + id); cb(m ? { id, ...m } : null); }); },
    watchPeople(id, cb) { return watch(() => { const p = read('p.' + id) || {}; cb(Object.entries(p).map(([k, v]) => ({ id: k, ...v }))); }); },
    async savePerson(id, data) { const p = read('p.' + id) || {}; p[uid] = { ...data, updatedAt: Date.now() }; write('p.' + id, p); },
    async getFlags() { return {}; },
    async removePerson(id, who) { const p = read('p.' + id) || {}; delete p[who]; write('p.' + id, p); },
    logError(msg) { console.warn('[오류 기록]', msg); }
  };
}
