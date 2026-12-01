// 우리 언제 만날까? — 관리자 화면 v1.3
// v1.3 (2026-12-02): 처음 만듦. Google 로그인(수퍼관리자만), 현황·관제탑·오류 알림판
import { firebaseConfig, APP_VERSION } from './config.js';

const FB = 'https://www.gstatic.com/firebasejs/11.0.2/';
const ADMINS = ['artist4rhythm@gmail.com'];
const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ms = (n, x = '') => `<span class="ms ${x}" aria-hidden="true">${n}</span>`;
const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200); };
const fmt = (t) => t ? new Date(t).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-';

const FLAGS = [
  ['paste', 'content_paste', '카톡 글로 채우기', '단톡방 글을 붙여 넣어 자동으로 칠하기'],
  ['fine', 'tune', '세부 시간 (길게 누르기)', '칸을 길게 눌러 10·5·1분 단위로 고르기'],
  ['share', 'share', '다른 앱으로 보내기', '휴대폰 기본 공유 창 단추'],
  ['shareApp', 'favorite', '앱 알리기 단추', '설정의 "이 앱을 지인에게 알리기"']
];

let fb, auth, fs, db, user, flags = {};

(async function boot() {
  const [{ initializeApp }, a, f] = await Promise.all([import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')]);
  fb = initializeApp(firebaseConfig); auth = a; fs = f;
  db = fs.getFirestore(fb);
  const au = auth.getAuth(fb);
  auth.onAuthStateChanged(au, (u) => {
    user = u;
    if (!u || u.isAnonymous) return renderLogin();
    if (!ADMINS.includes(u.email)) return renderLogin(`${esc(u.email)} 계정은 관리자가 아니에요.`);
    renderDash();
  });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const k = b.dataset.a;
    if (k === 'login') {
      const prov = new auth.GoogleAuthProvider();
      try { await auth.signInWithPopup(au, prov); }
      catch (err) {
        console.error(err);
        if (err.code === 'auth/popup-blocked') { toast('창이 막혀서 이 화면에서 로그인할게요'); await auth.signInWithRedirect(au, prov); }
        else if (err.code !== 'auth/popup-closed-by-user' && err.code !== 'auth/cancelled-popup-request') toast('로그인하지 못했어요');
      }
    }
    if (k === 'logout') { await auth.signOut(au); }
    if (k === 'flag') toggleFlag(b.dataset.v);
    if (k === 'saveNotice') saveFlags({ notice: $('#noticeIn').value.trim().slice(0, 80) }, '공지를 저장했어요');
    if (k === 'clearNotice') { $('#noticeIn').value = ''; saveFlags({ notice: '' }, '공지를 내렸어요'); }
    if (k === 'delErr') { await fs.deleteDoc(fs.doc(db, 'errors', b.dataset.v)); b.closest('.list-row').remove(); toast('지웠어요'); }
    if (k === 'delAllErr') {
      if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '정말 모두 지울까요?'; return; }
      const q = await fs.getDocs(fs.query(fs.collection(db, 'errors'), fs.limit(200)));
      await Promise.all(q.docs.map((d) => fs.deleteDoc(d.ref))); toast('모두 지웠어요'); loadErrors();
    }
    if (k === 'reload') renderDash();
  });
})();

function renderLogin(msg) {
  $('#admin').innerHTML = `
    <div class="empty" style="padding-top:18vh;gap:14px">
      <img src="img/dalryeok.svg" alt="" width="96" height="96">
      <b style="font-size:var(--fs-5);color:var(--ink)">관리자 화면</b>
      <span>수퍼관리자만 들어올 수 있어요.</span>
      ${msg ? `<span style="color:#B3412E">${msg}</span>` : ''}
      <button class="btn big dark pill" data-a="login" style="padding:0 24px">${ms('login')}Google로 로그인</button>
      ${msg ? `<button class="btn small" data-a="logout">다른 계정으로</button>` : ''}
      <a href="./" class="hint">앱으로 돌아가기</a>
    </div>`;
}

async function renderDash() {
  $('#admin').innerHTML = `
  <header class="head">
    <a class="icon-btn" href="./" aria-label="앱으로">${ms('home')}</a>
    <div class="grow"><div class="title">관리자 · 관제탑</div><div class="sub">${esc(user.email)} · ${APP_VERSION}</div></div>
    <button class="icon-btn" data-a="reload" aria-label="새로 고침">${ms('refresh')}</button>
    <button class="icon-btn" data-a="logout" aria-label="로그아웃">${ms('logout')}</button>
  </header>
  <div class="meet-grid" style="padding:0 16px">
    <div class="main stack">
      <div class="kpis" id="kpis"></div>
      <div class="card" style="padding:16px"><div class="label">${ms('bar_chart')}최근 7일 새 모임</div><div class="bars" id="bars"></div></div>
      <div class="card" style="padding:16px"><div class="label">${ms('event')}최근 모임</div><div id="recent" style="margin-top:6px"></div></div>
    </div>
    <aside class="side stack">
      <div class="card" style="padding:16px">
        <div class="label">${ms('cell_tower')}관제탑 · 기능 켜고 끄기</div>
        <div class="hint" style="margin:4px 0 8px">끄면 모든 사용자 화면에서 바로 숨겨져요.</div>
        <div id="flags"></div>
        <div class="field" style="margin-top:12px">
          <label class="label" for="noticeIn">${ms('campaign')}공지 띠 (모든 화면 맨 위)</label>
          <input id="noticeIn" class="input" maxlength="80" placeholder="예: 12/5 밤 10시 잠깐 점검해요">
          <div class="row"><button class="btn small primary" data-a="saveNotice">올리기</button><button class="btn small" data-a="clearNotice">내리기</button></div>
        </div>
      </div>
      <div class="card" style="padding:16px">
        <div class="row"><div class="label grow">${ms('bug_report')}오류 알림판</div><button class="btn small" data-a="delAllErr">모두 지우기</button></div>
        <div class="hint" style="margin-top:4px">사용자 화면에서 난 오류만 모여요. 입력한 자료는 오지 않아요.</div>
        <div id="errors" style="margin-top:6px"></div>
      </div>
    </aside>
  </div>`;
  loadFlags(); loadStats(); loadErrors();
}

async function loadFlags() {
  const s = await fs.getDoc(fs.doc(db, 'config', 'flags'));
  flags = Object.assign({ paste: true, fine: true, share: true, shareApp: true, notice: '' }, s.exists() ? s.data() : {});
  $('#flags').innerHTML = FLAGS.map(([k, ic, t, d]) => `<div class="opt-row" style="padding:8px 0">${ms(ic)}<div class="grow"><div style="font-weight:600;font-size:var(--fs-3)">${t}</div><div class="hint">${d}</div></div><button class="switch" role="switch" aria-checked="${!!flags[k]}" aria-label="${t}" data-a="flag" data-v="${k}"></button></div>`).join('');
  $('#noticeIn').value = flags.notice || '';
}
function toggleFlag(k) { saveFlags({ [k]: !flags[k] }, '바꿨어요'); }
async function saveFlags(patch, msg) {
  flags = { ...flags, ...patch };
  try { await fs.setDoc(fs.doc(db, 'config', 'flags'), flags); toast(msg); loadFlags(); }
  catch (e) { toast('저장하지 못했어요'); console.error(e); }
}

async function loadStats() {
  const now = Date.now(), day = 86400000;
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const weekAgo = start.getTime() - 6 * day;
  try {
    const [total, people, week, recent] = await Promise.all([
      fs.getCountFromServer(fs.collection(db, 'meetings')),
      fs.getCountFromServer(fs.collectionGroup(db, 'people')),
      fs.getDocs(fs.query(fs.collection(db, 'meetings'), fs.where('createdAt', '>=', weekAgo))),
      fs.getDocs(fs.query(fs.collection(db, 'meetings'), fs.orderBy('createdAt', 'desc'), fs.limit(20)))
    ]);
    const weekDocs = week.docs.map((d) => d.data());
    const today = weekDocs.filter((m) => m.createdAt >= start.getTime()).length;
    const confirmed = recent.docs.filter((d) => d.data().confirmed).length;
    $('#kpis').innerHTML = [
      ['event', '전체 모임', total.data().count], ['today', '오늘 새 모임', today],
      ['group', '전체 참여(칠한 사람)', people.data().count], ['event_available', '최근 20개 중 확정', confirmed]
    ].map(([ic, l, v]) => `<div class="kpi"><small>${ms(ic)} ${l}</small><b>${v}</b></div>`).join('');
    const buckets = Array.from({ length: 7 }, (_, i) => ({ t: weekAgo + i * day, n: 0 }));
    weekDocs.forEach((m) => { const i = Math.floor((m.createdAt - weekAgo) / day); if (buckets[i]) buckets[i].n++; });
    const max = Math.max(1, ...buckets.map((b) => b.n));
    $('#bars').innerHTML = buckets.map((b) => { const d = new Date(b.t); return `<div><span>${b.n}</span><i style="height:${b.n / max * 80}%"></i><span>${d.getMonth() + 1}/${d.getDate()}</span></div>`; }).join('');
    $('#recent').innerHTML = recent.docs.map((d) => { const m = d.data(); return `<div class="list-row">${ms(m.confirmed ? 'event_available' : 'event', m.confirmed ? 'fill' : '')}<div class="grow"><div class="t">${esc(m.title)}</div><div class="hint">${fmt(m.createdAt)} · ${m.dates.length}일 중에서${m.confirmed ? ' · 확정됨' : ''}</div></div><a class="btn small" href="./#/m/${d.id}" target="_blank" rel="noopener">열기</a></div>`; }).join('') || '<div class="hint">아직 모임이 없어요</div>';
    void now;
  } catch (e) { console.error(e); $('#kpis').innerHTML = `<div class="hint">불러오지 못했어요: ${esc(e.message)}</div>`; }
}

async function loadErrors() {
  try {
    const q = await fs.getDocs(fs.query(fs.collection(db, 'errors'), fs.orderBy('at', 'desc'), fs.limit(50)));
    $('#errors').innerHTML = q.docs.map((d) => { const x = d.data(); return `<div class="list-row"><div class="grow"><div class="err-msg">${esc(x.msg)}</div><div class="hint">${fmt(x.at)} · ${esc(x.ver || '')} · ${esc((x.ua || '').replace(/^Mozilla\/5.0 /, '').slice(0, 60))}</div></div><button class="icon-btn plain" data-a="delErr" data-v="${d.id}" aria-label="이 오류 지우기">${ms('delete')}</button></div>`; }).join('')
      || `<div class="empty" style="padding:12px"><img src="img/dalryeok.svg" alt="" width="64" height="64">오류가 없어요. 잘 돌아가고 있어요!</div>`;
  } catch (e) { console.error(e); $('#errors').innerHTML = `<div class="hint">불러오지 못했어요: ${esc(e.message)}</div>`; }
}
