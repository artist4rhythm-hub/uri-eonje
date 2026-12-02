// 우리 언제 만날까? — 관리자 화면 v1.10
// v1.10 (2026-12-02): 사용량 현황 보강 — 7일·30일 흐름(새 모임 / 새로 칠한 사람 따로), 모임당 평균 인원·확정률 링,
//                     모임 크기 나눔, 많이 쓰는 분위기·모임 종류 순위, 관제탑 '접속 수' 바로 가기
// v1.3 (2026-12-02): 처음 만듦. Google 로그인(수퍼관리자만), 현황·관제탑·오류 알림판
import { firebaseConfig, APP_VERSION } from './config.js';
import { THEMES } from './themes.js';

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
let range = 7, cache = null;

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
    if (k === 'reload') { cache = null; renderDash(); }
    if (k === 'range') { range = +b.dataset.v; drawUsage(); }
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
      <div class="card" style="padding:16px">
        <div class="row"><div class="label grow">${ms('monitoring')}사용량 흐름</div><div class="seg" role="group" aria-label="기간" id="rangeSeg"></div></div>
        <div class="u-two">
          <div><div class="hint u-cap">새로 연 모임 <b id="sumM"></b></div><div class="bars u-bars" id="barsM"></div></div>
          <div><div class="hint u-cap">새로 칠한 사람 <b id="sumP"></b></div><div class="bars u-bars" id="barsP"></div></div>
        </div>
      </div>
      <div class="u-grid">
        <div class="card" style="padding:16px"><div class="label">${ms('event_available')}확정률</div><div id="confirmRing"></div></div>
        <div class="card" style="padding:16px"><div class="label">${ms('groups')}모임 크기 (칠한 사람 수)</div><div id="sizes"></div></div>
        <div class="card" style="padding:16px"><div class="label">${ms('palette')}많이 고른 분위기</div><div id="themesRank"></div></div>
        <div class="card" style="padding:16px"><div class="label">${ms('category')}모임 종류</div><div id="tagsRank"></div></div>
      </div>
      <a class="card u-link" href="https://artist4rhythm-hub.github.io/hyunwoo-control/" target="_blank" rel="noopener">${ms('insights')}<div class="grow"><b>접속 수는 관제탑에서</b><div class="hint">하루 접속·화면별 숫자·시간대별 표 (관제탑 › 접속 수)</div></div>${ms('open_in_new')}</a>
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

const DAY = 86400000;
const dayStart = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
async function loadStats() {
  try {
    if (!cache) {
      const since = dayStart(Date.now()) - 29 * DAY;
      // 모임: 최근 30일 + 최근 20개 / 참여자: 전체(모임별 인원·날짜별 흐름 계산용, 자료 내용은 쓰지 않아요)
      const [total, recent, month, people] = await Promise.all([
        fs.getCountFromServer(fs.collection(db, 'meetings')),
        fs.getDocs(fs.query(fs.collection(db, 'meetings'), fs.orderBy('createdAt', 'desc'), fs.limit(20))),
        fs.getDocs(fs.query(fs.collection(db, 'meetings'), fs.where('createdAt', '>=', since))),
        fs.getDocs(fs.query(fs.collectionGroup(db, 'people'), fs.limit(5000)))
      ]);
      // 같은 모임 안 같은 이름(다른 기기로 다시 들어온 것)은 한 명으로 셈
      const per = new Map();
      people.docs.forEach((d) => {
        const mid = d.ref.parent.parent.id, x = d.data(), key = mid + '\u0000' + (x.name || d.id);
        const t = x.joinedAt || x.updatedAt || 0;
        const old = per.get(key); if (!old || t < old.t) per.set(key, { mid, t });
      });
      const ppl = [...per.values()];
      const count = new Map(); ppl.forEach((p) => count.set(p.mid, (count.get(p.mid) || 0) + 1));
      cache = { total: total.data().count, recent: recent.docs.map((d) => ({ id: d.id, ...d.data() })), month: month.docs.map((d) => ({ id: d.id, ...d.data() })), ppl, count };
    }
    const c = cache, today = dayStart(Date.now());
    const todayM = c.month.filter((m) => m.createdAt >= today).length;
    const withPeople = c.month.filter((m) => (c.count.get(m.id) || 0) > 0);
    const avg = withPeople.length ? (withPeople.reduce((n, m) => n + c.count.get(m.id), 0) / withPeople.length) : 0;
    $('#kpis').innerHTML = [
      ['event', '전체 모임', c.total, ''], ['today', '오늘 새 모임', todayM, ''],
      ['group', '전체 칠한 사람', c.ppl.length, '같은 모임 같은 이름은 한 명'], ['diversity_3', '모임당 평균 인원', avg ? avg.toFixed(1) : '-', '최근 30일, 한 명 이상 칠한 모임']
    ].map(([ic, l, v, t]) => `<div class="kpi" ${t ? `title="${t}"` : ''}><small>${ms(ic)} ${l}</small><b>${v}</b></div>`).join('');
    drawUsage();
    // 확정률 (최근 30일)
    const conf = c.month.filter((m) => m.confirmed).length, n = c.month.length, pct = n ? Math.round(conf / n * 100) : 0;
    $('#confirmRing').innerHTML = `<div class="u-ring-wrap"><span class="u-ring" style="background:conic-gradient(var(--primary) 0 ${pct}%, var(--chip) ${pct}% 100%)" role="img" aria-label="확정률 ${pct}%"><b>${pct}%</b></span>
      <div class="hint">최근 30일 모임 ${n}개 중<br><b style="color:var(--ink);font-size:var(--fs-3)">${conf}개</b> 시간 확정</div></div>`;
    // 모임 크기
    const B = [['아직 0명', (k) => k === 0], ['1명', (k) => k === 1], ['2~3명', (k) => k >= 2 && k <= 3], ['4~6명', (k) => k >= 4 && k <= 6], ['7~10명', (k) => k >= 7 && k <= 10], ['11명 이상', (k) => k > 10]];
    $('#sizes').innerHTML = hbars(B.map(([l, f]) => [l, c.month.filter((m) => f(c.count.get(m.id) || 0)).length]), '모임', false);
    // 분위기 · 종류
    const tally = (fn) => { const t = new Map(); c.month.forEach((m) => { const k = fn(m); t.set(k, (t.get(k) || 0) + 1); }); return [...t.entries()].sort((a, b) => b[1] - a[1]); };
    const tname = (id) => (THEMES.find((x) => x.id === id) || THEMES[0]).name;
    $('#themesRank').innerHTML = hbars(tally((m) => m.theme || 'forest').map(([k, v]) => [tname(k), v]), '모임', true);
    $('#tagsRank').innerHTML = hbars(tally((m) => m.tag || '고르지 않음').map(([k, v]) => [k, v]), '모임', true);
    $('#recent').innerHTML = c.recent.map((m) => `<div class="list-row">${ms(m.confirmed ? 'event_available' : 'event', m.confirmed ? 'fill' : '')}<div class="grow"><div class="t">${esc(m.title)}</div><div class="hint">${fmt(m.createdAt)} · ${(m.dates || []).length}일 · ${c.count.get(m.id) || 0}명 칠함${m.confirmed ? ' · 확정' : ''}</div></div><a class="btn small" href="./#/m/${m.id}" target="_blank" rel="noopener">열기</a></div>`).join('') || '<div class="hint">아직 모임이 없어요</div>';
  } catch (e) { console.error(e); $('#kpis').innerHTML = `<div class="hint">불러오지 못했어요: ${esc(e.message)}</div>`; }
}
// 7일·30일 흐름: 두 숫자는 크기가 달라서 그래프를 따로 그려요 (축 하나씩)
function drawUsage() {
  const c = cache; if (!c || !$('#barsM')) return;
  $('#rangeSeg').innerHTML = [[7, '7일'], [30, '30일']].map(([v, l]) => `<button class="${range === v ? 'on' : ''}" data-a="range" data-v="${v}" aria-pressed="${range === v}">${l}</button>`).join('');
  const start = dayStart(Date.now()) - (range - 1) * DAY;
  const days = Array.from({ length: range }, (_, i) => start + i * DAY);
  const bucket = (times) => { const a = days.map(() => 0); times.forEach((t) => { const i = Math.floor((dayStart(t) - start) / DAY); if (i >= 0 && i < range) a[i]++; }); return a; };
  const m = bucket(c.month.map((x) => x.createdAt)), p = bucket(c.ppl.map((x) => x.t));
  $('#sumM').textContent = m.reduce((a, b) => a + b, 0) + '개'; $('#sumP').textContent = p.reduce((a, b) => a + b, 0) + '명';
  $('#barsM').innerHTML = vbars(days, m, '개'); $('#barsP').innerHTML = vbars(days, p, '명');
}
function vbars(days, vals, unit) {
  const max = Math.max(1, ...vals), every = days.length > 10 ? 5 : 1;
  return vals.map((v, i) => { const d = new Date(days[i]), lab = `${d.getMonth() + 1}/${d.getDate()}`, last = i === vals.length - 1;
    return `<div class="${last ? 'now' : ''}" title="${lab} · ${v}${unit}"><span class="v">${v && (days.length <= 10 || v === max || last) ? v : ''}</span><i style="height:${v / max * 78}%"></i><span>${i % every === 0 || last ? lab : ''}</span></div>`; }).join('');
}
function hbars(rows, unit, hideZero) {
  rows = rows.filter(([, v]) => !hideZero || v > 0);
  if (!rows.length) return '<div class="hint" style="padding:10px 0">아직 자료가 없어요</div>';
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return `<div class="hbars">${rows.slice(0, 8).map(([l, v]) => `<div class="hb" title="${esc(l)} · ${v}${unit}"><span class="l">${esc(l)}</span><span class="tr"><i style="width:${Math.max(2, v / max * 100)}%"></i></span><b>${v}</b></div>`).join('')}</div>`;
}

async function loadErrors() {
  try {
    const q = await fs.getDocs(fs.query(fs.collection(db, 'errors'), fs.orderBy('at', 'desc'), fs.limit(50)));
    $('#errors').innerHTML = q.docs.map((d) => { const x = d.data(); return `<div class="list-row"><div class="grow"><div class="err-msg">${esc(x.msg)}</div><div class="hint">${fmt(x.at)} · ${esc(x.ver || '')} · ${esc((x.ua || '').replace(/^Mozilla\/5.0 /, '').slice(0, 60))}</div></div><button class="icon-btn plain" data-a="delErr" data-v="${d.id}" aria-label="이 오류 지우기">${ms('delete')}</button></div>`; }).join('')
      || `<div class="empty" style="padding:12px"><img src="img/dalryeok.svg" alt="" width="64" height="64">오류가 없어요. 잘 돌아가고 있어요!</div>`;
  } catch (e) { console.error(e); $('#errors').innerHTML = `<div class="hint">불러오지 못했어요: ${esc(e.message)}</div>`; }
}
