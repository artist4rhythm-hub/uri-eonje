// 우리 언제 만날까? — 자료 저장소 v1.13
// v1.13 (2026-12-09): Google 로그인(선택). 처음 로그인하는 기기는 지금 기록에 계정을 '붙여서' 그대로 이어 가고,
//                     이미 다른 기기에서 쓰던 계정이면 이 기기의 칠하기·만든 모임 권한을 계정으로 옮긴 뒤 바꿔 타요.
//                     내 모임 목록·이름은 users/{계정} 한 곳에 저장. 로그인 상태를 지키려고, 이미 로그인돼 있으면 익명 로그인을 하지 않아요.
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
  const fbApp = await import(FB + 'firebase-app.js');
  const app = initializeApp(firebaseConfig);
  const a = auth.getAuth(app);
  const db = fs.initializeFirestore(app, { localCache: fs.persistentLocalCache() });
  // 저장된 로그인(익명이든 Google이든)이 있으면 그대로, 없을 때만 익명으로 들어가요
  await a.authStateReady();
  if (!a.currentUser) await auth.signInAnonymously(a);
  const user = a.currentUser;
  const mref = (id) => fs.doc(db, 'meetings', id);
  const real = () => a.currentUser && !a.currentUser.isAnonymous;
  const provider = () => { const g = new auth.GoogleAuthProvider(); g.setCustomParameters({ prompt: 'select_account' }); return g; };
  const painted = (d) => Object.values((d && d.avail) || {}).some((f) => f && f.length);
  // 이 기기(익명)의 기록을 이미 있는 Google 계정으로 옮기기.
  // 보조 연결(probe)로 계정 번호를 먼저 알아낸 뒤, 익명 상태에서 '만든 모임 권한 나누기·내 칠하기 지우기'를,
  // 계정 상태(probe)에서 '칠하기 다시 쓰기'를 해요. 다 끝나면 이 기기를 계정으로 바꿔 타요.
  async function moveTo(cred, ids) {
    const oldUid = a.currentUser.uid;
    const probe = fbApp.initializeApp(firebaseConfig, 'probe-' + Date.now());
    const pa = auth.getAuth(probe);
    try { await auth.setPersistence(pa, auth.inMemoryPersistence); } catch (e) {}
    const res = await auth.signInWithCredential(pa, cred);
    const newUid = res.user.uid, pdb = fs.getFirestore(probe);
    let moved = 0, owned = 0;
    for (const id of ids.slice(0, 40)) {
      try {
        const ms = await fs.getDoc(mref(id)); if (!ms.exists()) continue;
        const m = ms.data();
        if (m.owner === oldUid || (m.admins || []).includes(oldUid)) {
          await fs.updateDoc(mref(id), { admins: fs.arrayUnion(newUid), updatedAt: Date.now() }); owned++;
        }
        const mine = await fs.getDoc(fs.doc(db, 'meetings', id, 'people', oldUid));
        if (!mine.exists()) continue;
        const d = mine.data();
        const tref = fs.doc(pdb, 'meetings', id, 'people', newUid), t = await fs.getDoc(tref);
        const td = t.exists() ? t.data() : null;
        // 계정 쪽에 이미 칠한 게 있으면 더 최근 것을 남겨요 (빈 기록보다는 칠한 기록이 먼저)
        const useMine = !td || (painted(d) && (!painted(td) || (d.updatedAt || 0) > (td.updatedAt || 0)));
        if (useMine) await fs.setDoc(tref, { name: d.name, avail: d.avail || {}, joinedAt: Math.min(d.joinedAt || d.updatedAt || Date.now(), (td && (td.joinedAt || td.updatedAt)) || Infinity), updatedAt: Date.now() });
        await fs.deleteDoc(fs.doc(db, 'meetings', id, 'people', oldUid));
        moved++;
      } catch (e) { console.warn('옮기기 실패', id, e); }
    }
    try { await auth.signOut(pa); await fbApp.deleteApp(probe); } catch (e) {}
    try { await auth.signInWithCredential(a, cred); }
    catch (e) { await auth.signInWithPopup(a, provider()); }
    return { moved, owned };
  }
  return {
    mode: 'firebase',
    get uid() { return a.currentUser ? a.currentUser.uid : user.uid; },
    // ── 계정 ──
    account() { const u = a.currentUser; return real() ? { name: u.displayName || '', email: u.email || '', photo: u.photoURL || '' } : null; },
    async signIn(ids) {
      const u = a.currentUser;
      if (real()) return { changed: false };
      try { await auth.linkWithPopup(u, provider()); await a.currentUser.getIdToken(true); return { changed: false }; }
      catch (e) {
        if (e.code !== 'auth/credential-already-in-use') throw e;
        const cred = auth.GoogleAuthProvider.credentialFromError(e); if (!cred) throw e;
        const r = await moveTo(cred, ids || []);
        return { changed: true, ...r };
      }
    },
    async signOut() { await auth.signOut(a); await auth.signInAnonymously(a); },
    async getProfile() { if (!real()) return null; const s = await fs.getDoc(fs.doc(db, 'users', a.currentUser.uid)); return s.exists() ? s.data() : {}; },
    saveProfile(patch) { if (!real()) return Promise.resolve(); return fs.setDoc(fs.doc(db, 'users', a.currentUser.uid), { ...patch, updatedAt: Date.now() }, { merge: true }); },
    async createMeeting(data) {
      const id = newId();
      await fs.setDoc(mref(id), { ...data, owner: a.currentUser.uid, createdAt: Date.now(), updatedAt: Date.now() });
      return id;
    },
    updateMeeting(id, patch) { return fs.updateDoc(mref(id), { ...patch, updatedAt: Date.now() }); },
    watchMeeting(id, cb) {
      return fs.onSnapshot(mref(id), (s) => cb(s.exists() ? { id, ...s.data() } : null), (e) => cb(null, e));
    },
    watchPeople(id, cb) {
      return fs.onSnapshot(fs.collection(db, 'meetings', id, 'people'), (q) => cb(q.docs.map((d) => ({ id: d.id, ...d.data() }))), (e) => cb([], e));
    },
    savePerson(id, data) { return fs.setDoc(fs.doc(db, 'meetings', id, 'people', a.currentUser.uid), { ...data, updatedAt: Date.now() }); },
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
    account() { return null; },
    async signIn() { const e = new Error('체험 모드'); e.code = 'local'; throw e; },
    async signOut() {}, async getProfile() { return null; }, async saveProfile() {},
    async removePerson(id, who) { const p = read('p.' + id) || {}; delete p[who]; write('p.' + id, p); },
    logError(msg) { console.warn('[오류 기록]', msg); }
  };
}
