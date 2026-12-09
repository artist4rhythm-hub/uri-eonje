/* v1.12 (2026-12-03): 관제탑 접속 통계를 ⚙ 설정 서랍(앱 설치 아래)으로 옮김(관제탑 주인에게만), 떠 있는 단추 숨김(data-menu) */
// 우리 언제 만날까? — 화면과 동작 v1.13
// v1.13 (2026-12-09): Google 로그인(선택) — 설정 맨 위 '내 계정'. 로그인하면 내 모임 목록·이름이 계정에 저장되고,
//                     다른 기기에서 로그인하면 칠한 시간과 만든 모임 권한(확정·고치기)이 그대로 이어져요. 로그인 없이도 다 쓸 수 있어요.
//                     오류 알림판: 내용 없는 'Script error.'(다른 사이트 코드에서 난 오류)는 기록하지 않아요.
// v1.12b (2026-12-04): 모임 열 때 화면 컨셉 고르기(숲·달력이네·시그널·약속 티켓, 색만 다른 분위기는 서랍 안).
//                     약속 티켓 — 시간이 정해지면 티켓 한 장이 나오고, 그림으로 단톡방에 보낼 수 있어요.
//                     설정에 개인정보 안내·이용 안내 링크, 만든 사람에게만 '자동 총무(준비 중)' 한 줄 안내.
// v1.11 (2026-12-02): 표를 옆으로 끝까지 밀어도 왼쪽 시간 줄이 늘 따라와요(전에는 한 화면 넘게 밀면 사라졌어요).
//                     같은 이름 기록이 여러 개일 때 '빈 기록'이 '칠한 기록'을 가리던 문제 고침(칠한 기록이 우선).
//                     이름표를 눌러 한 사람만 볼 때: 칠한 칸 수를 알려 주고 그 사람의 첫 칸으로 표를 옮겨요.
//                     모임 화면에서 두 손가락 확대(화면이 커져 밖으로 벗어나던 것)를 막았어요.
// v1.9 (2026-12-02): 모임 화면이 기기 화면을 꽉 채워요 — 표만 움직이고 날짜 줄·시간 줄은 늘 보여요(화면 전체는 안 밀림),
//                    칸 높이도 화면에 맞춰 늘어나요. 폰·패드 세로는 '지금 상황' 한 줄 띠(누르면 서랍),
//                    안내·색 읽는 법·보기 설정은 ⓘ 단추 서랍으로, '표 크게 보기'(폰 가로는 자동).
//                    모임 분위기(색 테마) 11가지 — 여는 사람이 고르고, 나중에 '모임 고치기'에서 바꿀 수 있어요.
//                    ※ 저장된 자료는 그대로예요 (모임에 theme 한 칸만 더해짐)
// v1.8 (2026-12-02): 손가락 동작을 명확하게 — 표 안에서 한 손가락 = 칠하기(쓸면 여러 칸), 두 손가락 = 표 옮기기.
//                    칠하다가 두 번째 손가락이 닿으면 방금 칠한 칸은 되돌리고 옮기기로 바뀌어요. 처음 한 번 안내 카드.
//                    (고정 중·'누가 되나 보기'에서는 칠하지 않으니 한 손가락으로 옮겨요)
// v1.7 (2026-12-02): 화면 크기별 배치 정리(패드·컴퓨터에서 폭을 다 쓰게, 폰 가로 화면 대응),
//                    폰·패드 손가락 입력 정리: 어디를 밀어도 표가 움직이고, 톡 누르면 한 칸 칠하기,
//                    '끌어 칠하기'를 켜면 쓸어서 여러 칸, 표 안에서 밀 때 바깥 화면이 같이 밀리지 않게
// v1.6 (2026-12-02): 사람별 고정 색(들어온 순서대로 무지개 10색) — 이름표·칸의 점·날짜별 막대,
//                    이름표를 누르면 그 사람(들)이 칠한 칸만 그 색으로 보기
// v1.5 (2026-12-02): '누가 되나 보기' 탭(칸을 누르면 돼요·일부만·안 돼요 이름이 표 위에 바로),
//                    같은 이름 중복 해결(같은 이름이면 "이어서 할까요?" 묻고, 목록·계산에는 가장 최근 것 하나만),
//                    새 버전이 올라오면 '새로 고침' 알림 띠, 시간 줄 틈으로 칸이 비치던 것 고침  ※ 저장된 자료는 지우지 않아요
// v1.4 (2026-12-02): 표 머리(날짜)·왼쪽 시간 줄 고정, 입력한 사람 목록을 좁은 화면에서도 표 위에 표시,
//                    내 시간 고정/고치기(이미 칠한 사람이 다시 열면 자동 고정 → 실수로 바뀌지 않게)
//                    칸별·날짜별 '누가 되고 누가 안 되나' 보기(고정 중 칸 누르기 / 날짜 머리 누르기)
//                    ※ 저장된 자료 구조는 그대로예요 (기존 입력 유지)
// v1.3 (2026-12-02): 캐릭터 '달력이' 적용(첫 화면·로딩·빈 화면·확정), 홈 화면 설치 안내(기기별),
//                    되돌리기(타임머신: 내 칠하기 최근 15개, 되돌리기도 되돌릴 수 있음),
//                    관제탑 스위치(기능 켜고 끄기·공지 띠)를 관리자 화면에서 조절
// v1.2 (2026-11-28): 첫 화면에 앱 소개(완성 화면 예시·3단계 안내) 추가, 모임 열기를 3단계로 나눔
//                    (무슨 모임 / 언제: 기간·콕콕 / 몇 시: 시간 정하기·하루 종일), 종류 아이콘은 줄바꿈으로 다 보이게,
//                    예시 문구를 일반적인 것으로, 바닥 글은 'artist4rhythm'만
// v1 (2026-11-28): 처음 만듦. 모임 만들기 · 칠하기(끌어서 여러 칸) · 현황(진하기 3단계 + 점) · 추천 TOP3 · 사람별 막대
//                  · 세부 시간(길게 눌러 10/5/1분) · 카톡 글 붙여넣기 · 단톡방 현황 카드 · 확정 · 캘린더 파일 · 설정
import { createStore } from './store.js';
import { parseKakao } from './parse.js';
import { KAKAO_JS_KEY, APP_VERSION } from './config.js';
import { THEMES, themeOf, swatch, applyTheme, loadFont } from './themes.js';
import {
  DOW, hm, hmKo, ymd, parseYmd, dateLabelDow, dowOf, toPairs, toFlat, norm, addRange, subRange,
  cover, fullyCovers, slots, level, findBest, icsFor
} from './time.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ms = (name, extra = '') => `<span class="ms ${extra}" aria-hidden="true">${name}</span>`;
const LS = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

const TAGS = [['music_note', '연습'], ['groups', '회의'], ['restaurant', '식사'], ['menu_book', '스터디'], ['church', '예배'], ['luggage', '여행'], ['celebration', '파티']];
const S = {
  store: null, page: null,
  draft: null,
  m: null, people: [], mine: {}, mineLoaded: false, name: '', unsubs: [],
  view: { unit: null, overlay: null },
  saveTimer: null, saveState: 'idle',
  installEvt: null,
  flags: { paste: true, fine: true, share: true, shareApp: true, notice: '' }
};
const prefs = LS.get('ue.prefs', { theme: 'system', size: 'm' });

// ── 시작 ───────────────────────────────────
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); S.installEvt = e; });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyPrefs);
window.addEventListener('error', (e) => {
  // 'Script error.' = 다른 주소에서 불러온 코드의 오류라 내용이 가려진 것. 고칠 단서가 없어서 기록하지 않아요.
  if (!e.filename && /^Script error\.?$/i.test(e.message || '')) return;
  S.store && S.store.logError(e.message, (e.filename || '') + ':' + (e.lineno || ''));
});
window.addEventListener('unhandledrejection', (e) => S.store && S.store.logError('promise: ' + (e.reason && e.reason.message || e.reason), 'promise'));

(async function boot() {
  applyPrefs();
  try { S.store = await createStore(); } catch (e) { console.error(e); }
  syncProfile();
  try { Object.assign(S.flags, await S.store.getFlags()); } catch (e) {}
  window.addEventListener('hashchange', route);
  route();
  setTimeout(() => { const l = $('#loader'); l.classList.add('hide'); setTimeout(() => l.remove(), 450); }, 350);
  setTimeout(checkUpdate, 20000); setInterval(checkUpdate, 120000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();

function applyPrefs() {
  // 시그널처럼 늘 어두운 컨셉은 기기 설정과 상관없이 어둡게
  const dark = !!themeOf(skinNow()).fixedDark || prefs.theme === 'dark' || (prefs.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.size = prefs.size || 'm';
  const tv = applyTheme(skinNow(), dark);
  const meta = $('meta[name="theme-color"]'); if (meta) meta.content = tv ? tv['theme-bar'] : (dark ? '#0F1E1A' : '#1E3932');
}
// 지금 화면에 입힐 분위기: 모임 화면은 그 모임 것, 모임 여는 중이면 고르는 중인 것, 그 밖은 기본(숲)
function skinNow() {
  if (S._editTheme) return S._editTheme;
  if (S.page === 'meet') return (S.m && S.m.theme) || 'forest';
  if (S.page === 'new') return (S.draft && S.draft.theme) || 'forest';
  return 'forest';
}
function themePicker(cur) {
  const tile = (t) => { const sw = swatch(t); return `<button class="theme-tile ${cur === t.id ? 'on' : ''}" data-act="theme" data-v="${t.id}" aria-pressed="${cur === t.id}"><span class="tw" style="background:${sw[3]}"><i style="background:${sw[0]}"></i><i style="background:${sw[1]}"></i><i style="background:${sw[2]}"></i></span><b>${t.name}</b><small>${t.mood}</small></button>`; };
  // 컨셉 카드: 작은 화면 그림(짙은 판 + 겹침 칸)과 그 컨셉의 글꼴로 쓴 이름
  const big = (t) => { const sw = swatch(t); loadFont(t.font);
    const rad = t.round ? 6 : t.sharp ? 0 : 3, fam = t.font ? `'${t.font}',var(--font)` : 'var(--font)';
    const cells = [3, 0, 1, 2, 3, 1, 0, 2, 3].map((k) => `<i style="background:${k === 3 ? sw[1] : k === 2 ? sw[2] : k === 1 ? sw[2] + '66' : 'transparent'};border-radius:${rad}px;${k === 0 ? `box-shadow:inset 0 0 0 1px ${sw[0]}33` : ''}"></i>`).join('');
    return `<button class="concept-tile ${cur === t.id ? 'on' : ''}" data-act="theme" data-v="${t.id}" aria-pressed="${cur === t.id}">
      <span class="cv" style="background:${sw[3]};border-radius:${t.round ? 14 : t.sharp ? 0 : 10}px;${t.sharp ? `box-shadow:inset 0 0 0 1.5px ${t.fixedDark ? '#FFFFFF' : sw[0]}` : ''}"><span class="cb" style="background:${t.fixedDark ? sw[1] : sw[0]};border-radius:${t.round ? 999 : 0}px"></span><span class="cg">${cells}</span></span>
      <b style="font-family:${fam}">${t.name}</b><small>${t.mood}</small></button>`; };
  const concepts = [THEMES[0], ...THEMES.filter((t) => t.concept)], rest = THEMES.filter((t) => !t.concept && t.id !== 'forest');
  const inRest = rest.some((t) => t.id === cur);
  return `<div class="concept-grid" role="group" aria-label="화면 컨셉 고르기">${concepts.map(big).join('')}</div>
    <details class="drawer" style="margin-top:10px" ${inRest ? 'open' : ''}><summary>${ms('palette')}<span class="grow">색만 다른 분위기 더 보기</span><span class="hint">${rest.length}가지</span>${ms('expand_more', 'chev')}</summary>
      <div class="theme-grid" style="padding:0 10px 10px">${rest.map(tile).join('')}</div></details>`;
}
function savePrefs() { LS.set('ue.prefs', prefs); applyPrefs(); }

function route() {
  S.unsubs.forEach((f) => f && f()); S.unsubs = [];
  closeSheet();
  const h = location.hash.replace(/^#\/?/, '');
  const m = h.match(/^m\/([a-z0-9]{6,20})/);
  const app = $('#app');
  app.hidden = false;
  renderNotice();
  document.body.classList.remove('shell', 'focus');
  if (m) openMeeting(m[1], /[?&]new=1/.test(h));
  else if (/^new/.test(h)) renderWizard();
  else renderIntro();
  applyPrefs();
  window.scrollTo(0, 0);
}

// ── 새 버전 알림: version.json을 가끔 확인해서 지금 버전과 다르면 '새로 고침' 띠를 보여 줘요 ──
async function checkUpdate() {
  if ($('#updateBar')) return;
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return;
    const { v } = await r.json();
    if (!v || v === APP_VERSION) return;
    const bar = document.createElement('div'); bar.id = 'updateBar'; bar.className = 'update-bar'; bar.setAttribute('role', 'status');
    bar.innerHTML = `${ms('system_update', 'fill')}<span class="grow">새 버전(${esc(v)})이 나왔어요</span><button class="btn small" data-act="applyUpdate">${ms('refresh')}새로 고침</button>`;
    document.body.appendChild(bar);
  } catch (e) {}
}
async function applyUpdate() {
  try { if (S.page === 'meet' && S.name && S.saveState !== 'saved' && S.saveState !== 'idle') { clearTimeout(S.saveTimer); await saveMine(); } } catch (e) {}
  try { if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } } catch (e) {}
  try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (reg) await reg.update(); } catch (e) {}
  location.reload();
}
function renderNotice() {
  let n = $('#notice');
  if (!S.flags.notice) { if (n) n.remove(); return; }
  if (!n) { n = document.createElement('div'); n.id = 'notice'; n.className = 'notice'; n.setAttribute('role', 'status'); document.body.prepend(n); }
  n.innerHTML = `${ms('campaign', 'fill')}<span>${esc(S.flags.notice)}</span>`;
}
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const meetUrl = (id) => location.href.split('#')[0] + '#/m/' + id;
const appUrl = () => location.href.split('#')[0];

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

// ════════════════════════════════════════════
// 1-가. 첫 화면 (이 앱이 뭘 하는지 한눈에)
// ════════════════════════════════════════════
const DEMO = [ // 5일 × 4줄 데모 격자: 숫자 = 되는 사람 수(4명 중)
  [1, 0, 2, 1, 0],
  [2, 1, 3, 2, 1],
  [2, 3, 4, 3, 1],
  [1, 2, 3, 2, 0]
];
function renderIntro() {
  S.page = 'intro';
  const recent = LS.get('ue.recent', []);
  const app = $('#app');
  app.className = 'app home-bg intro';
  const cell = (n, r, c) => {
    const lv = n >= 4 ? 3 : n >= 2 ? 2 : n >= 1 ? 1 : 0;
    return `<span class="dc ${n >= 4 ? 'best' : ''}" style="--c:var(--heat${lv});--d:${((r * 5 + c) * 0.12).toFixed(2)}s">${n >= 4 ? ms('star', 'fill') : ''}${'<i></i>'.repeat(n)}</span>`;
  };
  const rowsHtml = DEMO.map((row, r) => `<em>${['오후 6시', '7시', '8시', '9시'][r]}</em>` + row.map((n, c) => cell(n, r, c)).join('')).join('');
  app.innerHTML = `
  <div class="hero">
    <div class="blob b1" aria-hidden="true"></div><div class="blob b2" aria-hidden="true"></div>
    <header class="head" style="position:relative">
      <div class="brand grow"><img class="brand-mark" src="img/icon.svg" alt="">우리 언제 만날까?</div>
      <button class="icon-btn" data-act="settings" aria-label="설정">${ms('settings')}</button>
    </header>
    <section class="intro-top">
      <div class="char-row"><img class="char" src="img/dalryeok.svg" alt="캐릭터 달력이"><span class="bubble">언제 모일지, 제가 찾아 드릴게요!</span></div>
      <h1 class="intro-title">되는 시간만 칠하면,<br><span>모두 되는 시간</span>을 찾아 드려요</h1>
      <p class="intro-sub">단톡방에서 "언제 돼요?" 하나하나 묻지 마세요. 링크 하나 보내면 끝이에요.</p>
    </section>
  </div>
  <section class="section" style="padding:6px 20px 0">
    <div class="demo card" aria-label="완성 화면 예시: 여러 사람이 칠한 칸 중 가장 진한 칸이 모두 되는 시간이에요">
      <div class="demo-head">
        <div class="grow"><div style="font-weight:700;font-size:var(--fs-3)">동아리 정기 모임</div><div class="hint">4명이 칠했어요 · 예시 화면</div></div>
        <div class="faces" aria-hidden="true"><span class="face">민</span><span class="face" style="background:var(--peach)">준</span><span class="face" style="background:var(--heat1)">서</span><span class="face" style="background:#B9DCCB">하</span></div>
      </div>
      <div class="demo-grid" aria-hidden="true">
        <span></span>${['월', '화', '수', '목', '금'].map((d) => `<b>${d}</b>`).join('')}
        ${rowsHtml}
      </div>
      <div class="demo-badge">${ms('auto_awesome', 'fill')}<span><b>수요일 저녁 8시</b> · 4명 모두 가능!</span></div>
    </div>
  </section>
  <section class="section" style="padding:22px 20px 0">
    <ol class="how">
      <li><span class="how-n">1</span><div><b>모임 열기</b><span>이름, 날짜, 시간 범위만 정해요</span></div>${ms('edit_calendar')}</li>
      <li><span class="how-n">2</span><div><b>링크를 단톡방에</b><span>카톡·문자 어디든. 받은 사람은 이름만 적어요</span></div>${ms('forum')}</li>
      <li><span class="how-n">3</span><div><b>칠하면 끝</b><span>진하기와 점으로 현황이 보이고, 가장 좋은 시간을 골라 줘요</span></div>${ms('auto_awesome')}</li>
    </ol>
    <div class="feat">
      <span>${ms('lock_open')}로그인 없이 시작</span><span>${ms('content_paste')}카톡 글 붙여넣기</span><span>${ms('timer')}1분 단위까지</span><span>${ms('calendar_add_on')}내 캘린더에 넣기</span>
    </div>
  </section>
  ${isStandalone() ? '' : `<section class="section" style="padding:22px 20px 0">
    <button class="install-card" data-act="install">
      <img src="img/icon-192.png" alt="" width="48" height="48">
      <span class="grow"><b>홈 화면에 앱으로 설치</b><span>앱처럼 바로 열려요 · 아이폰·안드로이드·컴퓨터</span></span>${ms('chevron_right')}
    </button>
  </section>`}
  ${recent.length ? `<section class="section stack" style="padding:26px 20px 0">
    <div class="label">${ms('history')}최근 모임</div>
    <div class="recent">${recent.slice(0, 5).map((r) => `<a href="#/m/${esc(r.id)}"><div class="recent-item">${ms('event_available')}<div class="grow" style="min-width:0"><div style="font-weight:600;font-size:var(--fs-3)">${esc(r.title)}</div><div class="hint">${new Date(r.at).toLocaleDateString('ko-KR')} 에 열어 봄</div></div>${ms('chevron_right')}</div></a>`).join('')}</div>
  ${!account() && S.store && S.store.mode === 'firebase' ? `<button class="btn line" data-act="login" style="justify-content:flex-start">${ms('devices')}다른 기기에서도 이 목록을 보려면 Google로 로그인</button>` : ''}
  </section>` : ''}
  <p class="foot">무료로 마음껏 쓰세요 <span>· artist4rhythm</span></p>`;
  renderDock(`<a class="btn big dark pill grow" href="#/new" style="text-decoration:none">${ms('add_circle')}모임 열기</a>`);
}

// ════════════════════════════════════════════
// 1-나. 모임 열기 (3단계)
// ════════════════════════════════════════════
function newDraft() {
  return { step: 1, title: '', desc: '', tag: '', dmode: 'range', rs: null, re: null, picks: new Set(), month: 0,
    tmode: 'set', preset: 'eve', start: 18 * 60, end: 24 * 60, unit: 30, fine: true, fstep: 5, names: [], theme: 'forest' };
}
const PRESETS = [['morning', '오전', 9 * 60, 12 * 60], ['day', '낮', 12 * 60, 18 * 60], ['eve', '저녁', 18 * 60, 24 * 60], ['work', '아침~저녁', 9 * 60, 18 * 60], ['custom', '직접 정하기', null, null]];
function draftDates(d) {
  if (d.dmode === 'pick') return [...d.picks].sort();
  if (!d.rs) return [];
  const a = parseYmd(d.rs), b = parseYmd(d.re || d.rs), out = [];
  for (let x = new Date(a); x <= b && out.length < 31; x.setDate(x.getDate() + 1)) out.push(ymd(x));
  return out;
}
function draftWhen(d) {
  const ds = draftDates(d);
  if (!ds.length) return '아직 안 골랐어요';
  if (d.dmode === 'range' || ds.length === 1) return ds.length === 1 ? dateLabelDow(ds[0]) : `${dateLabelDow(ds[0])} ~ ${dateLabelDow(ds[ds.length - 1])} · ${ds.length}일`;
  return `${ds.slice(0, 3).map(dateLabelDow).join(', ')}${ds.length > 3 ? ` 외 ${ds.length - 3}일` : ''} · ${ds.length}일`;
}
const draftTime = (d) => d.tmode === 'all' ? '하루 종일 (시간 제한 없음)' : `${hmKo(d.start)} ~ ${hmKo(d.end)}`;

function renderWizard() {
  S.page = 'new';
  if (!S.draft) S.draft = newDraft();
  const d = S.draft;
  const app = $('#app');
  app.className = 'app home-bg wiz';
  const titles = ['무슨 모임이에요?', '언제쯤 모일까요?', '몇 시 사이로 할까요?'];
  app.innerHTML = `
  <header class="head">
    <button class="icon-btn" data-act="wback" aria-label="${d.step === 1 ? '첫 화면으로' : '이전 단계'}">${ms('arrow_back')}</button>
    <div class="grow">
      <div class="hint" style="font-weight:600">모임 열기 · ${d.step}/3단계</div>
      <div class="progress" aria-hidden="true">${[1, 2, 3].map((i) => `<i class="${i <= d.step ? 'on' : ''}"></i>`).join('')}</div>
    </div>
    <button class="icon-btn" data-act="settings" aria-label="설정">${ms('settings')}</button>
  </header>
  <section class="section" style="padding:14px 20px 0">
    <h1 class="make-title">${titles[d.step - 1]}</h1>
    <div id="wbody" class="stack" style="margin-top:16px"></div>
  </section>`;
  if (d.step === 1) renderStep1(); else if (d.step === 2) renderStep2(); else renderStep3();
  renderDock(d.step < 3
    ? `<button class="btn big white" data-act="wback" style="flex:none;padding:0 18px">${d.step === 1 ? '처음으로' : '이전'}</button><button class="btn big dark grow" data-act="wnext">다음 ${ms('arrow_forward')}</button>`
    : `<button class="btn big white" data-act="wback" style="flex:none;padding:0 18px">이전</button><button class="btn big primary grow" data-act="create">${ms('link')}링크 만들기</button>`);
}

function renderStep1() {
  const d = S.draft;
  $('#wbody').innerHTML = `
    <div class="step-card">
      <label class="step-label" for="fTitle">${ms('edit')}모임 이름</label>
      <input id="fTitle" class="big-input" maxlength="40" placeholder="예: 동아리 정기 모임" value="${esc(d.title)}">
    </div>
    <div class="step-card">
      <div class="step-label">${ms('category')}어떤 모임인가요? <span class="opt">(선택)</span></div>
      <div class="tag-grid" id="tags" role="group" aria-label="모임 종류"></div>
    </div>
    <div class="step-card">
      <label class="step-label" for="fDesc">${ms('notes')}한 줄 설명 <span class="opt">(선택)</span></label>
      <input id="fDesc" class="input" maxlength="60" placeholder="예: 다음 달 활동 계획 세우기" value="${esc(d.desc)}">
    </div>
    <div class="step-card" style="grid-column:1/-1">
      <div class="step-label">${ms('palette')}화면 컨셉 고르기 <span class="opt">(선택 · 나중에 바꿀 수 있어요)</span></div>
      <div id="themes">${themePicker(d.theme || 'forest')}</div>
      <p class="hint" style="margin:10px 0 0">고르면 바로 이 화면에 입혀 보여요. 링크를 받은 사람들에게도 같은 분위기로 열려요.</p>
    </div>`;
  renderTags();
  $('#fTitle').addEventListener('input', (e) => { d.title = e.target.value; });
  $('#fTitle').addEventListener('keydown', (e) => { if (e.key === 'Enter') wizardNext(); });
  $('#fDesc').addEventListener('input', (e) => { d.desc = e.target.value; });
}
function renderTags() {
  const d = S.draft;
  $('#tags').innerHTML = TAGS.map(([ic, lb]) => `<button class="tag-tile ${d.tag === lb ? 'on' : ''}" data-act="tag" data-v="${lb}" aria-pressed="${d.tag === lb}">${ms(ic)}<span>${lb}</span></button>`).join('');
}

function renderStep2() {
  const d = S.draft;
  $('#wbody').innerHTML = `
    <div class="step-card">
      <div class="step-label">${ms('date_range')}어떻게 고를까요?</div>
      <div class="mode-cards" role="group" aria-label="날짜 고르는 방법">
        <button class="mode ${d.dmode === 'range' ? 'on' : ''}" data-act="dmode" data-v="range" aria-pressed="${d.dmode === 'range'}">${ms('date_range')}<b>기간으로</b><span>며칠부터 며칠까지</span></button>
        <button class="mode ${d.dmode === 'pick' ? 'on' : ''}" data-act="dmode" data-v="pick" aria-pressed="${d.dmode === 'pick'}">${ms('touch_app')}<b>날짜 콕콕</b><span>원하는 날만 골라서</span></button>
      </div>
      <div class="quick">
        <button class="chip-btn" data-act="quick" data-v="thisweek">이번 주</button>
        <button class="chip-btn" data-act="quick" data-v="nextweek">다음 주</button>
        <button class="chip-btn" data-act="quick" data-v="7">오늘부터 7일</button>
        <button class="chip-btn" data-act="quick" data-v="weekend">이번 주말</button>
        <button class="chip-btn" data-act="quick" data-v="clear">${ms('backspace')}지우기</button>
      </div>
    </div>
    <div class="step-card">
      <div class="cal-head">
        <span class="step-label grow" style="margin:0">${ms('calendar_month')}달력</span>
        <button class="icon-btn plain" data-act="month" data-v="-1" aria-label="이전 달">${ms('chevron_left')}</button>
        <b id="monthLabel" style="font-size:var(--fs-3);min-width:84px;text-align:center"></b>
        <button class="icon-btn plain" data-act="month" data-v="1" aria-label="다음 달">${ms('chevron_right')}</button>
      </div>
      <div class="hint" id="calHint" style="margin:2px 0 0 26px;font-weight:600;color:var(--primary)"></div>
      <div class="cal" id="cal" style="margin-top:8px"></div>
    </div>
    <div class="sum-pill" id="whenSum"></div>`;
  renderCal();
}
function renderCal() {
  const d = S.draft;
  const now = new Date(); const today = ymd(now);
  const base = new Date(now.getFullYear(), now.getMonth() + d.month, 1);
  $('#monthLabel').textContent = `${base.getFullYear()}년 ${base.getMonth() + 1}월`;
  const sel = new Set(draftDates(d));
  const first = base.getDay();
  const days = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  let html = DOW.map((w, i) => `<div class="dow ${i === 0 ? 'sun' : ''}">${w}</div>`).join('');
  for (let i = 0; i < first; i++) html += '<span class="day blank"></span>';
  for (let i = 1; i <= days; i++) {
    const key = ymd(new Date(base.getFullYear(), base.getMonth(), i));
    const past = key < today;
    const on = sel.has(key);
    let cls = on ? 'on' : '';
    if (d.dmode === 'range' && on && sel.size > 1) cls = key === d.rs ? 'on r-start' : key === (d.re || d.rs) ? 'on r-end' : 'in';
    html += `<button class="day ${cls} ${past ? 'past' : ''} ${key === today ? 'today' : ''}" ${past ? 'disabled' : ''} data-act="day" data-v="${key}" aria-pressed="${on}" aria-label="${base.getMonth() + 1}월 ${i}일">${i}</button>`;
  }
  $('#cal').innerHTML = html;
  $('#calHint').textContent = d.dmode === 'pick' ? '원하는 날을 모두 눌러요' : !d.rs ? '시작 날짜를 눌러요' : !d.re ? '끝 날짜를 눌러요 (하루면 다음으로)' : '다시 누르면 새로 골라요';
  $('#whenSum').innerHTML = `${ms('event')}<span>${draftWhen(d)}</span>`;
}

function renderStep3() {
  const d = S.draft;
  const ds = draftDates(d);
  $('#wbody').innerHTML = `
    <div class="step-card">
      <div class="step-label">${ms('schedule')}시간 범위</div>
      <div class="mode-cards" role="group" aria-label="시간 범위">
        <button class="mode ${d.tmode === 'set' ? 'on' : ''}" data-act="tmode" data-v="set" aria-pressed="${d.tmode === 'set'}">${ms('schedule')}<b>시간 정하기</b><span>이 시간 안에서만 칠해요</span></button>
        <button class="mode ${d.tmode === 'all' ? 'on' : ''}" data-act="tmode" data-v="all" aria-pressed="${d.tmode === 'all'}">${ms('all_inclusive')}<b>하루 종일</b><span>시간 제한 없이</span></button>
      </div>
      <div id="timeBox"></div>
    </div>
    <div class="step-card">
      <div class="step-label">${ms('grid_view')}칠하는 칸</div>
      <div class="opt-box" id="opts" style="padding:0;background:none"></div>
    </div>
    <div class="step-card">
      <label class="step-label" for="fName">${ms('group')}누가 오나요? <span class="opt">(선택 · 아직 안 한 사람을 알려 줘요)</span></label>
      <div class="row"><input id="fName" class="input grow" maxlength="20" placeholder="이름 적고 Enter"><button class="btn small" data-act="addName">${ms('add')}더하기</button></div>
      <div class="name-chips" id="nameChips" style="margin-top:8px"></div>
    </div>
    <div class="summary">
      <div class="label" style="color:inherit">${ms('fact_check')}이렇게 열어요</div>
      <div class="sum-row">${ms('edit')}<b>${esc(d.title || (d.tag ? d.tag + ' 모임' : ''))}</b></div>
      <div class="sum-row">${ms('event')}<span>${draftWhen(d)}</span></div>
      <div class="sum-row" id="sumTime">${ms('schedule')}<span>${draftTime(d)}</span></div>
    </div>`;
  renderTimeBox(); renderOpts(); renderNames();
  void ds;
  const fn = $('#fName');
  fn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addName(); } });
}
function renderTimeBox() {
  const d = S.draft;
  const box = $('#timeBox');
  if (d.tmode === 'all') { box.innerHTML = `<p class="hint" style="margin:12px 2px 0">0시부터 24시까지 모두 칠할 수 있어요. 칸이 많아서 1시간 칸을 추천해요.</p>`; updateSumTime(); return; }
  box.innerHTML = `
    <div class="quick" style="margin-top:12px">${PRESETS.map(([k, l, a, b]) => `<button class="chip-btn ${d.preset === k ? 'on' : ''}" data-act="preset" data-v="${k}" aria-pressed="${d.preset === k}">${l}${a !== null ? ` <small style="opacity:.8;font-weight:500">${a / 60}~${b / 60}시</small>` : ''}</button>`).join('')}</div>
    <div class="time-read" id="timeText"></div>
    <div class="range" id="range">
      <div class="track"></div><div class="fill" id="rangeFill"></div>
      <input type="range" id="rStart" min="0" max="1440" step="30" value="${d.start}" aria-label="시작 시간">
      <input type="range" id="rEnd" min="0" max="1440" step="30" value="${d.end}" aria-label="끝 시간">
    </div>
    <div class="range-scale"><span>0시</span><span>6시</span><span>12시</span><span>18시</span><span>24시</span></div>`;
  renderTime();
  const rs = $('#rStart'), re = $('#rEnd');
  const onRange = (which) => {
    let a = +rs.value, b = +re.value;
    if (b - a < 60) { if (which === 's') { a = Math.min(a, 1380); b = a + 60; } else { b = Math.max(b, 60); a = b - 60; } }
    rs.value = a; re.value = b; d.start = a; d.end = b;
    const p = PRESETS.find((x) => x[2] === a && x[3] === b); d.preset = p ? p[0] : 'custom';
    box.querySelectorAll('[data-act=preset]').forEach((x) => { const on = x.dataset.v === d.preset; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    renderTime();
  };
  rs.addEventListener('input', () => onRange('s'));
  re.addEventListener('input', () => onRange('e'));
}
function renderTime() {
  const d = S.draft;
  const t = $('#timeText'); if (t) t.innerHTML = `<b>${hmKo(d.start)}</b> 부터 <b>${hmKo(d.end)}</b> 까지 <span class="hint">· 양 끝 동그라미를 당겨요</span>`;
  const f = $('#rangeFill'); if (f) { f.style.left = (d.start / 1440 * 100) + '%'; f.style.right = (100 - d.end / 1440 * 100) + '%'; }
  updateSumTime();
}
function updateSumTime() { const s = $('#sumTime'); if (s) s.innerHTML = `${ms('schedule')}<span>${draftTime(S.draft)}</span>`; }

function renderOpts() {
  const d = S.draft;
  $('#opts').innerHTML = `
    <div class="opt-row">${ms('crop_square')}<span class="grow" style="font-weight:600;font-size:var(--fs-3)">칸 크기</span>
      <div class="seg" role="group" aria-label="칸 크기">${[[60, '1시간'], [30, '30분']].map(([v, l]) => `<button class="${d.unit === v ? 'on' : ''}" data-act="unit" data-v="${v}" aria-pressed="${d.unit === v}">${l}</button>`).join('')}</div>
    </div>
    <div class="opt-row">${ms('tune')}<div class="grow"><div style="font-weight:600;font-size:var(--fs-3)">세부 시간까지 고르기</div><div class="hint">칸을 길게 누르면 분 단위로 골라요</div></div>
      <button class="switch" role="switch" aria-checked="${d.fine}" aria-label="세부 시간까지 고르기" data-act="fine"></button>
    </div>
    ${d.fine ? `<div class="row" style="padding-left:30px;flex-wrap:wrap">${[10, 5, 1].map((v) => `<button class="chip-btn ${d.fstep === v ? 'on' : ''}" data-act="step" data-v="${v}" aria-pressed="${d.fstep === v}">${v}분 단위</button>`).join('')}</div>` : ''}`;
}
function renderNames() {
  const d = S.draft;
  $('#nameChips').innerHTML = d.names.map((n, i) => `<button class="chip-btn" data-act="delName" data-v="${i}" aria-label="${esc(n)} 빼기">${esc(n)}${ms('close')}</button>`).join('');
}
function addName() {
  const fn = $('#fName'); const v = fn.value.trim().replace(/,$/, '');
  if (!v) return;
  v.split(/[,\s]+/).filter(Boolean).forEach((n) => { if (!S.draft.names.includes(n) && S.draft.names.length < 50) S.draft.names.push(n.slice(0, 20)); });
  fn.value = ''; renderNames(); fn.focus();
}

function wizardNext() {
  const d = S.draft;
  if (d.step === 1) {
    if (!(d.title.trim() || d.tag)) { toast('모임 이름을 적어 주세요'); $('#fTitle').focus(); return; }
  }
  if (d.step === 2) {
    const n = draftDates(d).length;
    if (!n) { toast('날짜를 하루 이상 골라 주세요'); return; }
    if (d.dmode === 'pick' && d.picks.size > 31) { toast('날짜는 31일까지 고를 수 있어요'); return; }
  }
  d.step = Math.min(3, d.step + 1); renderWizard(); window.scrollTo(0, 0);
}
function wizardBack() {
  const d = S.draft;
  if (!d || d.step === 1) { location.hash = '#/'; return; }
  d.step -= 1; renderWizard(); window.scrollTo(0, 0);
}
function quickDates(v) {
  const d = S.draft, now = new Date();
  const at = (k) => ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + k));
  const dow = now.getDay();
  let list = [];
  if (v === 'clear') { d.rs = d.re = null; d.picks.clear(); d.month = 0; renderCal(); return; }
  if (v === '7') for (let i = 0; i < 7; i++) list.push(at(i));
  if (v === 'thisweek') for (let i = 0; i <= 6 - dow; i++) list.push(at(i));
  if (v === 'nextweek') for (let i = 7 - dow; i < 14 - dow; i++) list.push(at(i));
  if (v === 'weekend') { const sat = dow === 0 ? -1 : 6 - dow; if (sat >= 0) list.push(at(sat)); list.push(at(sat + 1)); list = list.filter((x) => x >= ymd(now)); }
  if (d.dmode === 'range') { d.rs = list[0]; d.re = list[list.length - 1]; }
  else list.forEach((x) => d.picks.add(x));
  d.month = 0; renderCal();
}
function tapDay(v) {
  const d = S.draft;
  if (d.dmode === 'pick') { d.picks.has(v) ? d.picks.delete(v) : d.picks.add(v); }
  else if (!d.rs || d.re) { d.rs = v; d.re = null; }
  else if (v < d.rs) { d.rs = v; }
  else if (v === d.rs) { d.re = v; }
  else {
    const days = Math.round((parseYmd(v) - parseYmd(d.rs)) / 86400000) + 1;
    if (days > 31) { toast('기간은 31일까지 고를 수 있어요'); return; }
    d.re = v;
  }
  renderCal();
}

async function createMeeting(btn) {
  const d = S.draft;
  const title = (d.title.trim() || (d.tag ? d.tag + ' 모임' : '')).slice(0, 40);
  const dates = draftDates(d);
  if (!title) { d.step = 1; renderWizard(); toast('모임 이름을 적어 주세요'); return; }
  if (!dates.length) { d.step = 2; renderWizard(); toast('날짜를 골라 주세요'); return; }
  const start = d.tmode === 'all' ? 0 : d.start, end = d.tmode === 'all' ? 1440 : d.end;
  btn.disabled = true;
  try {
    const data = {
      title, desc: d.desc.trim().slice(0, 60), tag: d.tag, dates,
      start, end, unit: d.unit, fine: d.fine, step: d.fine ? d.fstep : 0,
      expected: d.names, confirmed: null, v: 1
    };
    const theme = themeOf(d.theme).id;
    let id;
    if (theme === 'forest') id = await S.store.createMeeting(data);
    else {
      // 분위기 저장이 막히면(규칙이 아직 옛것일 때) 분위기 없이라도 모임은 열리게
      try { id = await S.store.createMeeting({ ...data, theme }); }
      catch (e1) { S.store.logError('create-theme: ' + e1.message, 'create'); id = await S.store.createMeeting(data); }
    }
    S.draft = null;
    location.hash = '#/m/' + id + '?new=1';
  } catch (e) {
    console.error(e); toast('만들지 못했어요. 인터넷 연결을 확인해 주세요'); btn.disabled = false;
    S.store.logError('create: ' + e.message, 'create');
  }
}

function renderDock(html, wide) {
  let dock = $('#dock');
  if (!dock) { dock = document.createElement('div'); dock.id = 'dock'; dock.className = 'dock'; document.body.appendChild(dock); }
  dock.classList.toggle('wide', !!wide);
  dock.hidden = !html.trim();
  dock.innerHTML = `<div class="dock-inner" style="flex-direction:column;gap:0"><div class="row">${html}</div></div>`;
}

// ════════════════════════════════════════════
// 2. 모임 화면
// ════════════════════════════════════════════
function openMeeting(id, isNew) {
  S.page = 'meet';
  S.m = null; S.people = []; S.mine = {}; S.mineLoaded = false; S.lastSaved = null; S.locked = false; S.pick = new Set(); S._joinedAt = null; S.view = { unit: null, overlay: null }; S.askedName = !!isNew;
  S.name = LS.get('ue.name.' + id, '');
  const app = $('#app');
  app.className = 'app wide';
  app.innerHTML = `<div class="empty" style="padding-top:30vh">${ms('hourglass_top')}불러오는 중…</div>`;
  renderDock('');
  let first = true;
  S.unsubs.push(S.store.watchMeeting(id, (m, err) => {
    if (!m) {
      app.innerHTML = `<div class="empty" style="padding-top:22vh">${emptyArt()}<b style="font-size:var(--fs-4);color:var(--ink)">모임을 찾을 수 없어요</b>링크가 바르게 복사됐는지 확인해 주세요.<a class="btn primary" href="#/" style="text-decoration:none;margin-top:8px">${ms('add')}새 모임 만들기</a></div>`;
      renderDock(''); return;
    }
    const skinChanged = !S.m || S.m.theme !== m.theme;
    S.m = m;
    if (!S.view.unit) S.view.unit = m.unit || 30;
    remember(m);
    if (skinChanged) applyPrefs();
    renderMeeting();
    if (first) {
      first = false;
      if (isNew) { history.replaceState(null, '', '#/m/' + id); openShare('new'); }
    }
  }));
  S.unsubs.push(S.store.watchPeople(id, (list) => {
    S.people = list;
    const me = list.find((p) => p.id === S.store.uid);
    if (me && !S.mineLoaded) {
      // 같은 이름으로 다른 기기에서 더 최근에 칠했으면 그쪽 것을 이어받아요
      const tw = list.filter((p) => p.id !== me.id && p.name === me.name && (p.updatedAt || 0) > (me.updatedAt || 0)).sort((a, b) => b.updatedAt - a.updatedAt)[0];
      const src = tw || me;
      S.mine = {}; for (const [k, v] of Object.entries(src.avail || {})) S.mine[k] = toPairs(v);
      S.lastSaved = me.avail || {};
      S.locked = Object.keys(src.avail || {}).length > 0;
      if (!S.name) { S.name = me.name; LS.set('ue.name.' + id, me.name); }
      S.mineLoaded = true;
    }
    if (!me) S.mineLoaded = true;
    if (S.m) renderMeeting(true);
  }));
}

function remember(m) {
  const r = LS.get('ue.recent', []).filter((x) => x.id !== m.id);
  r.unshift({ id: m.id, title: m.title, at: Date.now() });
  LS.set('ue.recent', r.slice(0, 30));
  pushProfile();
}
// ── 계정(로그인) ──
const account = () => (S.store && S.store.account ? S.store.account() : null);
let _profT = null;
function pushProfile(extra) {
  if (!account()) return;
  clearTimeout(_profT);
  _profT = setTimeout(() => S.store.saveProfile({ meetings: LS.get('ue.recent', []).slice(0, 30), ...(extra || {}) }).catch((e) => S.store.logError('profile: ' + e.message, 'profile')), extra ? 0 : 1500);
}
// 로그인돼 있으면 계정의 모임 목록·이름을 이 기기와 합쳐요
async function syncProfile() {
  if (!account()) return;
  try {
    const pf = (await S.store.getProfile()) || {};
    const map = new Map();
    [...(pf.meetings || []), ...LS.get('ue.recent', [])].forEach((x) => { if (x && x.id) { const o = map.get(x.id); if (!o || (x.at || 0) > (o.at || 0)) map.set(x.id, x); } });
    const merged = [...map.values()].sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 30);
    LS.set('ue.recent', merged);
    S.profileName = pf.name || '';
    if (S.profileName && !LS.get('ue.lastName', '')) LS.set('ue.lastName', S.profileName);
    await S.store.saveProfile({ meetings: merged, ...(pf.name ? {} : { name: LS.get('ue.lastName', '') || account().name.slice(0, 20) }) });
    if (S.page === 'intro') renderIntro();
  } catch (e) { S.store.logError('sync: ' + e.message, 'profile'); }
}
async function doLogin() {
  if (!S.store || S.store.mode !== 'firebase') { toast('체험 모드에서는 로그인할 수 없어요'); return; }
  try {
    const r = await S.store.signIn(LS.get('ue.recent', []).map((x) => x.id));
    await syncProfile();
    if (r.changed) { toast('로그인했어요. 이 기기 기록을 계정으로 옮겼어요'); setTimeout(() => location.reload(), 900); return; }
    toast('로그인했어요. 이제 다른 기기에서도 이어져요');
    if ($('#acctBox')) openSettings();
  } catch (e) {
    const c = e && e.code;
    const msg = c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request' ? '로그인을 취소했어요'
      : c === 'auth/popup-blocked' ? '로그인 창이 막혔어요. 브라우저에서 팝업을 허용해 주세요'
      : c === 'auth/network-request-failed' ? '인터넷 연결을 확인해 주세요'
      : c === 'auth/operation-not-supported-in-this-environment' || c === 'auth/web-storage-unsupported' ? '이 브라우저에서는 로그인이 안 돼요. Safari나 Chrome으로 열어 주세요'
      : '로그인하지 못했어요';
    toast(msg);
    if (!/closed|cancelled/.test(c || '')) S.store.logError('login: ' + (c || e.message), 'login');
  }
}
async function doLogout() {
  try { await S.store.signOut(); toast('로그아웃했어요'); setTimeout(() => location.reload(), 700); }
  catch (e) { toast('로그아웃하지 못했어요'); }
}
function accountBox() {
  if (!S.store || S.store.mode !== 'firebase') return '';
  const ac = account();
  if (ac) return `<div class="set-group" id="acctBox">
      <div class="label">${ms('account_circle')}내 계정</div>
      <div class="acct">${ac.photo ? `<img src="${esc(ac.photo)}" alt="" referrerpolicy="no-referrer">` : `<span class="acct-i">${ms('person')}</span>`}<div class="grow" style="min-width:0"><b>${esc(ac.name || '이름 없음')}</b><div class="hint">${esc(ac.email)}</div></div>
        <button class="btn small" data-act="logout">로그아웃</button></div>
      <p class="hint" style="margin:0">${ms('sync', '')} 내 모임 목록·이름·칠한 시간이 이 계정으로 이어져요. 만든 모임은 다른 기기에서도 확정하고 고칠 수 있어요.</p>
    </div>`;
  return `<div class="set-group" id="acctBox">
      <div class="label">${ms('account_circle')}내 계정 <span class="hint" style="font-weight:400">선택</span></div>
      <button class="btn big google" data-act="login"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 38.2 44 33 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Google로 로그인하고 이어 쓰기</button>
      <p class="hint" style="margin:0">로그인하면 폰·패드·컴퓨터 어디서 열어도 내 이름·칠한 시간·내 모임 목록이 그대로예요. 지금 이 기기에서 한 것도 계정으로 옮겨 가요. 로그인하지 않아도 모든 기능을 쓸 수 있어요.</p>
    </div>`;
}

const isOwner = () => !!(S.m && S.store && (S.m.owner === S.store.uid || (S.m.admins || []).includes(S.store.uid)));
// ── 사람별 색: 처음 들어온 순서대로 고정 ──
const PALETTE = ['#E5484D', '#3B82F6', '#2F9E44', '#F76B15', '#9B4DCA', '#0C9CA6', '#E24A8D', '#5B5BD6', '#8D5A3B', '#5F6B7A'];
let _cm = { ref: null, name: null, map: new Map() };
function col(name) {
  if (_cm.ref !== S.people || _cm.name !== S.name) {
    const first = new Map();
    for (const p of S.people) { const t = p.joinedAt || p.updatedAt || 0; if (!first.has(p.name) || t < first.get(p.name)) first.set(p.name, t); }
    if (S.name && !first.has(S.name)) first.set(S.name, Infinity);
    const names = [...first.entries()].sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)).map((x) => x[0]);
    const map = new Map(); names.forEach((n, i) => map.set(n, PALETTE[i % PALETTE.length]));
    _cm = { ref: S.people, name: S.name, map };
  }
  return _cm.map.get(name) || '#5F6B7A';
}
const picked = () => (S.pick && S.pick.size ? S.pick : null);
// 같은 이름은 한 사람으로 봐요: 내 이름과 같은 다른 기기 기록은 숨기고, 나머지는 이름별로 가장 최근 것만
function others() {
  const map = new Map();
  for (const p of S.people) {
    if (p.id === S.store.uid) continue;
    if (S.name && p.name === S.name) continue;
    const cur = map.get(p.name);
    if (!cur || newerRecord(p, cur)) map.set(p.name, p);
  }
  return [...map.values()];
}
// 칠한 칸이 하나라도 있는 기록인지
const painted = (p) => Object.values((p && p.avail) || {}).some((f) => f && f.length);
// 같은 이름 기록 둘 중 어느 것을 쓸지: 칠한 기록이 빈 기록보다 먼저, 둘 다 같으면 더 최근 것
// (다른 기기에서 이름만 적고 나간 빈 기록이, 먼저 칠해 둔 기록을 가리지 않게)
function newerRecord(a, b) {
  const pa = painted(a), pb = painted(b);
  if (pa !== pb) return pa;
  return (a.updatedAt || 0) > (b.updatedAt || 0);
}
function twinOf(name) {
  return S.people.filter((p) => p.id !== S.store.uid && p.name === name).sort((a, b) => (newerRecord(a, b) ? -1 : 1))[0] || null;
}
// 계산용 참여자 목록 (나는 아직 저장 안 된 칠하기까지 반영)
function everyone() {
  const list = others().map((p) => ({ id: p.id, name: p.name, pairsOf: (d) => toPairs((p.avail || {})[d]) , avail: p.avail }));
  if (S.name) list.push({ id: S.store.uid, name: S.name, me: true, pairsOf: (d) => S.mine[d] || [], avail: Object.fromEntries(Object.entries(S.mine).map(([k, v]) => [k, toFlat(v)])) });
  return list;
}

function renderMeeting(soft) {
  const m = S.m; if (!m) return;
  if (soft && $('#grid')) { renderTops(); renderGrid(); renderPeopleMini(); renderBanner(); return; }
  const app = $('#app');
  const ev = everyone();
  const tagIcon = (TAGS.find((t) => t[1] === m.tag) || ['event_available'])[0];
  app.className = 'app wide';
  document.body.classList.add('shell');
  app.innerHTML = `
  <header class="head">
    <a class="icon-btn" href="#/" aria-label="처음 화면">${ms('home')}</a>
    <div class="grow">
      <div class="title">${esc(m.title)}</div>
      <div class="sub">${ms(tagIcon, 'fill')} ${m.desc ? esc(m.desc) + ' · ' : ''}${esc(m.dates.length)}일 중에서 · ${hmKo(m.start)}~${hmKo(m.end)}</div>
    </div>
    <button class="icon-btn" data-act="share" data-v="status" aria-label="링크 공유">${ms('ios_share')}</button>
    <button class="icon-btn" data-act="settings" aria-label="설정">${ms('settings')}</button>
  </header>
  <div id="banner"></div>
  <div class="meet-grid">
    <div class="main">
      <div class="strip only-narrow" id="strip"></div>
      <div class="paint card">
        <div class="seg light mode-tabs" id="modeSeg" role="group" aria-label="보기 바꾸기"></div>
        <div class="paint-top">
          <div class="paint-head">
            <button class="name-btn" data-act="name" aria-label="내 이름">${ms('person')}<span id="myName">${S.name ? esc(S.name) : '이름 적기'}</span></button>
            <div class="seg" role="group" aria-label="칸 크기" id="unitSeg"></div>
            <button class="icon-btn" id="ovBtn" data-act="overlay" aria-label="다른 사람 겹쳐 보기">${ms('group')}</button>
            <button class="icon-btn" data-act="help" aria-label="칠하는 법 · 색 읽는 법 · 보기 설정">${ms('help')}</button>
            <button class="icon-btn" id="focusBtn" data-act="focus" aria-label="표 크게 보기"></button>
          </div>
          <div id="lockBar"></div>
        </div>
        <div class="grid-scroll"><div class="g" id="grid"></div></div>
        <div class="legend" id="legend"></div>
      </div>
    </div>
    <aside class="side stack only-wide">
      <div class="card" style="padding:16px">
        <div class="label">${ms('auto_awesome', 'fill')}지금 가장 좋은 시간</div>
        <div class="tops" id="topsW"></div>
      </div>
      <div class="card" style="padding:16px" id="peopleMini"></div>
    </aside>
  </div>`;
  renderDock(`
    ${S.flags.paste ? `<button class="btn big white" data-act="paste" style="flex:none;padding:0 14px">${ms('content_paste')}<span>카톡 글로 채우기</span></button>` : ''}
    <button class="btn big primary grow" data-act="share" data-v="status">${ms('forum')}단톡방에 알리기</button>`, true);
  const dock = $('#dock .dock-inner'); dock.insertAdjacentHTML('afterbegin', `<div class="save-state" id="saveState"></div>`);
  applyFocus();
  renderBanner(); renderTops(); renderGrid(); renderPeopleMini(); renderSaveState();
  bindGrid();
  // 하루 종일 모임은 처음에 아침 8시쯤부터 보이게 (위로 밀면 새벽도 보여요)
  if (m.start < 480 && m.end > 600) requestAnimationFrame(() => { const t = $('#grid .cell[data-s="480"]'), box = $('.grid-scroll'), dh = $('#grid .dh'); if (t && box) box.scrollTop = t.offsetTop - (dh ? dh.offsetHeight + 6 : 46); });
  if (!S.name && !S.askedName) {
    S.askedName = true;
    setTimeout(() => { if (!S.name && $('#sheetWrap').hidden && S.page === 'meet') openName(); }, 900);
  }
  void ev;
}

function renderBanner() {
  const el = $('#banner'); if (!el) return;
  const c = S.m.confirmed;
  if (!c) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="banner one">
    <img src="img/dalryeok.svg" alt="" width="34" height="34">
    <div class="grow"><span class="bk">시간이 정해졌어요!</span> <b>${dateLabelDow(c.date)} ${hm(c.s)}~${hm(c.e)}</b></div>
    <button class="btn gold" data-act="ticket" aria-label="약속 티켓 보기">${ms('confirmation_number')}<span class="bl">티켓</span></button>
    <button class="btn on-dark" data-act="ics" aria-label="내 캘린더에 넣기">${ms('calendar_add_on')}<span class="bl">캘린더</span></button>
    ${isOwner() ? `<button class="btn on-dark" data-act="unconfirm" aria-label="확정 풀기">${ms('undo')}<span class="bl">풀기</span></button>` : ''}
  </div>`;
  // 처음 확정을 본 기기에는 티켓을 한 번 보여 줘요 (다시 보려면 '티켓' 단추)
  const key = `ue.tk.${S.m.id}`, sig = `${c.date}.${c.s}.${c.e}`;
  if (LS.get(key) !== sig && $('#sheetWrap').hidden) { LS.set(key, sig); setTimeout(() => { if (S.page === 'meet' && S.m && S.m.confirmed && $('#sheetWrap').hidden) openTicket(); }, 500); }
}
// ── 약속 티켓 ──
function ticketInfo() {
  const m = S.m, c = m.confirmed, ev = everyone();
  const can = ev.filter((p) => cover(p.pairsOf(c.date), c.s, c.e).kind === 'full');
  const [y, mo, d] = c.date.split('-').map(Number), dow = '일월화수목금토'[new Date(y, mo - 1, d).getDay()];
  const no = String(parseInt(m.id.replace(/[^0-9a-z]/g, '').slice(0, 5), 36) % 10000).padStart(4, '0');
  return { m, c, ev, can, dateBig: `${mo}월 ${d}일`, dow: dow + '요일', time: `${hmKo(c.s)}`, until: `${hmKo(c.e)}까지`, no };
}
function openTicket() {
  if (!S.m || !S.m.confirmed) return;
  const t = ticketInfo();
  openSheet(`${sheetHead('약속 티켓', '시간이 정해졌어요')}
    <div class="ticket" id="ticket">
      <div class="tk-main">
        <div class="tk-top"><span>약속 티켓</span><span>제 ${t.no} 호</span></div>
        <div class="tk-title">${esc(t.m.title)}</div>
        <div class="tk-two">
          <div><small>날짜</small><b>${t.dateBig}</b><span>${t.dow}</span></div>
          <div><small>시간</small><b>${t.time}</b><span>${t.until}</span></div>
        </div>
        <div class="tk-who">${t.can.slice(0, 8).map((p) => `<i class="pdot" style="--pc:${col(p.name)}"></i>`).join('')}<span>${t.ev.length}명 가운데 ${t.can.length}명 참석</span></div>
      </div>
      <div class="tk-stub"><span class="tk-seal">확정</span><span class="tk-app">우리<br>언제<br>만날까?</span></div>
    </div>
    <div class="stack" style="margin-top:16px">
      <button class="btn big primary" data-act="ticketShare">${ms('image')}티켓 그림으로 보내기</button>
      <div class="row"><button class="btn grow" data-act="ics">${ms('calendar_add_on')}캘린더에 넣기</button><button class="btn grow" data-act="share" data-v="confirm">${ms('forum')}글로 알리기</button></div>
    </div>`);
}
// 티켓을 그림(PNG)으로: 지금 컨셉의 색·글꼴 그대로 그려요
async function ticketImage() {
  const t = ticketInfo(), cs = getComputedStyle(document.documentElement), v = (k) => cs.getPropertyValue(k).trim();
  const skin = themeOf(skinNow()), fam = (skin.font ? `"${skin.font}", ` : '') + '"IBM Plex Sans KR", sans-serif', base = '"IBM Plex Sans KR", sans-serif';
  try { await Promise.all([document.fonts.load(`700 60px ${fam}`), document.fonts.load(`600 30px ${base}`)]); } catch (e) {}
  const W = 1080, H = 1080, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'), ink = v('--ink'), muted = v('--muted'), card = v('--card'), pri = v('--primary');
  const rad = skin.round ? 56 : skin.sharp ? 0 : 28;
  const rr = (X, Y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); };
  x.fillStyle = v('--bg'); x.fillRect(0, 0, W, H);
  const X0 = 90, Y0 = 190, CW = 900, CH = 640, stub = 190;
  if (skin.sharp) { x.fillStyle = ink; x.fillRect(X0 + 14, Y0 + 14, CW, CH); }
  rr(X0, Y0, CW, CH, rad); x.fillStyle = card; x.fill(); x.lineWidth = 3; x.strokeStyle = skin.sharp ? ink : v('--line'); x.stroke();
  // 절취선
  x.setLineDash([14, 12]); x.beginPath(); x.moveTo(X0 + CW - stub, Y0 + 24); x.lineTo(X0 + CW - stub, Y0 + CH - 24); x.strokeStyle = ink; x.lineWidth = 3; x.stroke(); x.setLineDash([]);
  const L = X0 + 56, MW = CW - stub - 100;
  x.textBaseline = 'alphabetic'; x.fillStyle = muted; x.font = `600 26px ${base}`; x.fillText('약속 티켓', L, Y0 + 78);
  x.textAlign = 'right'; x.fillText(`제 ${t.no} 호`, X0 + CW - stub - 44, Y0 + 78); x.textAlign = 'left';
  // 제목 (길면 줄여요)
  x.fillStyle = ink; x.font = `800 52px ${fam}`; let title = t.m.title; while (x.measureText(title).width > MW && title.length > 2) title = title.slice(0, -2) + '…';
  x.fillText(title, L, Y0 + 160);
  x.fillStyle = ink; x.fillRect(L, Y0 + 192, MW, 2);
  const colW = MW / 2;
  [[0, '날짜', t.dateBig, t.dow], [1, '시간', t.time, t.until]].forEach(([i, k, big, small]) => {
    const cx = L + i * colW;
    x.fillStyle = muted; x.font = `500 26px ${base}`; x.fillText(k, cx, Y0 + 256);
    x.fillStyle = i ? ink : pri; x.font = `800 ${big.length > 7 ? 54 : 64}px ${fam}`; x.fillText(big, cx, Y0 + 336);
    x.fillStyle = ink; x.font = `500 32px ${base}`; x.fillText(small, cx, Y0 + 390);
  });
  // 오는 사람 점
  let dx = L + 22; const dy = Y0 + 500;
  t.can.slice(0, 8).forEach((p) => { x.beginPath(); x.arc(dx, dy, 22, 0, Math.PI * 2); x.fillStyle = col(p.name); x.fill(); x.lineWidth = 5; x.strokeStyle = card; x.stroke(); dx += 36; });
  x.fillStyle = ink; x.font = `600 32px ${base}`; x.fillText(`${t.ev.length}명 가운데 ${t.can.length}명 참석`, dx + 12, dy + 11);
  // 도장
  const sx = X0 + CW - stub / 2, sy = Y0 + 230;
  x.save(); x.translate(sx, sy); x.rotate(-0.2); x.beginPath(); x.arc(0, 0, 62, 0, Math.PI * 2); x.lineWidth = 6; x.strokeStyle = pri; x.stroke();
  x.fillStyle = pri; x.font = `800 40px ${fam}`; x.textAlign = 'center'; x.fillText('확정', 0, 14); x.restore();
  x.textAlign = 'center'; x.fillStyle = muted; x.font = `600 24px ${base}`; ['우리', '언제', '만날까?'].forEach((w, i) => x.fillText(w, sx, Y0 + 400 + i * 36));
  x.fillStyle = muted; x.font = `500 28px ${base}`; x.fillText('우리 언제 만날까? · 링크 하나로 약속 잡기', W / 2, Y0 + CH + 110);
  return new Promise((res) => cv.toBlob(res, 'image/png'));
}
async function shareTicket() {
  let blob; try { blob = await ticketImage(); } catch (e) { blob = null; }
  if (!blob) { toast('그림을 만들지 못했어요. 글로 알리기를 써 주세요'); return; }
  const m = S.m, name = `약속티켓-${m.title.replace(/[\\/:*?"<>|\s]/g, '')}.png`, file = new File([blob], name, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: m.title, text: shareText('confirm') + meetUrl(m.id) }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('티켓 그림을 받았어요. 단톡방에 올려 주세요');
}

function topCards() {
  const ev = everyone();
  if (!ev.length) return null;
  return findBest(S.m, ev.map((p) => ({ id: p.id, name: p.name, avail: p.avail })), 3);
}
function renderTops() {
  const best = topCards();
  const total = everyone().length;
  const html = (!best || !best.length)
    ? `<div class="empty" style="flex:1;padding:12px">${emptyArt()}<span>${total ? '아직 겹치는 시간이 없어요' : '아직 아무도 칠하지 않았어요.<br>첫 번째로 칠해 보세요!'}</span></div>`
    : best.map((c, i) => {
        const all = c.count >= total;
        const pct = Math.round(c.count / total * 100);
        const color = all ? 'var(--gold-bright)' : 'var(--primary)';
        return `<button class="top-card ${i === 0 ? 'best' : ''}" data-act="top" data-v="${i}">
          <span class="ring" style="background:conic-gradient(${color} 0 ${pct}%, var(--chip) ${pct}% 100%)"><b>${c.count}/${total}</b></span>
          <span class="txt" style="display:flex;flex-direction:column;gap:1px">
            <span class="k">${ms(all ? 'star' : 'group', 'fill')}${all ? '모두 가능' : c.count + '명 가능'}</span>
            <span class="d">${dateLabelDow(c.date)}</span>
            <span class="t">${hm(c.s)}~${hm(c.e)}</span>
          </span></button>`;
      }).join('');
  S._best = best;
  const n = $('#topsN'), w = $('#topsW');
  if (n) n.innerHTML = html; if (w) w.innerHTML = html;
  renderStrip();
}
// 좁은 화면: '지금 상황' 한 줄 띠 (누르면 서랍으로 자세히)
function renderStrip() {
  const el = $('#strip'); if (!el) return;
  const best = (S._best || [])[0], ev = everyone(), total = ev.length;
  const all = best && best.count >= total;
  const txt = best
    ? `${ms(all ? 'star' : 'group', 'fill')}<span class="t"><b>${all ? '모두 가능' : best.count + '/' + total + '명'}</b> · ${dateLabelDow(best.date)} ${hm(best.s)}~${hm(best.e)}</span>`
    : `${ms('auto_awesome')}<span class="t">${total ? '아직 겹치는 시간이 없어요' : '첫 번째로 칠해 보세요'}</span>`;
  el.innerHTML = `<button class="strip-btn ${best ? 'best' : ''}" data-act="overview" aria-label="가장 좋은 시간 자세히 보기">${txt}${ms('expand_more')}</button>
    <button class="strip-btn ppl" data-act="overview" aria-label="칠한 사람 ${total}명 보기">${ev.slice(0, 4).map((p) => `<i class="pdot" style="--pc:${col(p.name)}"></i>`).join('')}<b>${total}명</b></button>`;
}
function openOverview() {
  openSheet(`${sheetHead('지금 상황', '가장 좋은 시간과 칠한 사람')}
    <div class="side sheet-side">
      <div class="label">${ms('auto_awesome', 'fill')}지금 가장 좋은 시간</div>
      <div class="tops" id="topsN"></div>
      <div id="peopleN" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)"></div>
    </div>
    <button class="btn big primary" data-close style="margin-top:16px;width:100%">${ms('grid_on')}표에서 보기</button>`);
  renderTops(); renderPeopleMini();
}
// 표 크게 보기: 화면 머리·상황 띠·아래 단추 줄을 숨기고 표만 꽉 차게 (폰 가로처럼 낮은 화면은 자동)
const focusOn = () => (S.view.focus === undefined || S.view.focus === null ? window.innerHeight <= 520 : !!S.view.focus);
function applyFocus() {
  if (S.page !== 'meet') return;
  const on = focusOn();
  document.body.classList.toggle('focus', on);
  const b = $('#focusBtn'); if (b) { b.innerHTML = ms(on ? 'fullscreen_exit' : 'fullscreen'); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? '표 크게 보기 끝내기' : '표 크게 보기'); }
  fitRows();
}
window.addEventListener('resize', () => { if (S.page === 'meet') applyFocus(); });
// 모임 화면에서는 두 손가락 확대를 막아요 (표를 두 손가락으로 옮기다 화면이 커져 밖으로 벗어나는 일 방지).
// 글자를 키우려면 설정의 '큰 글자 보기'를 쓰면 돼요.
['gesturestart', 'gesturechange'].forEach((t) => document.addEventListener(t, (e) => { if (document.body.classList.contains('shell')) e.preventDefault(); }, { passive: false }));
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1 && document.body.classList.contains('shell') && e.cancelable) e.preventDefault(); }, { passive: false });
// 칸 높이를 화면에 맞추기: 줄 수가 적으면 남는 높이만큼 칸을 키워요 (너무 크지는 않게)
function fitRows() {
  const g = $('#grid'); if (!g || !S.m) return;
  const box = g.closest('.grid-scroll'); if (!box) return;
  const unit = unitNow(), base = unit >= 60 ? 46 : 34;
  const n = slots(S.m.start, S.m.end, unit).length || 1;
  const dh = g.querySelector('.dh');
  const avail = box.clientHeight - (dh ? dh.offsetHeight : 40) - 8;
  const rh = Math.max(base, Math.min(78, Math.floor(avail / n) - 4));
  if (g.style.getPropertyValue('--rh') !== rh + 'px') g.style.setProperty('--rh', rh + 'px');
}
function legendHtml(ov) {
  return ov
    ? `<span><i style="background:var(--heat1)"></i>조금</span><span><i style="background:var(--heat2)"></i>절반 이상</span><span><i style="background:var(--heat3)"></i>모두</span>
       <span><span class="ld" style="display:inline-block"></span>점 하나 = 한 명</span><span><span class="ld hollow" style="display:inline-block"></span>일부만</span>
       <span><i style="box-shadow:inset 0 0 0 2px var(--primary)"></i>나</span>`
    : `<span><i style="background:var(--primary)"></i>내가 되는 시간</span><span>${ms('group', '')} 단추로 다른 사람 겹쳐 보기</span>`;
}
// ⓘ 서랍: 보기 설정 · 칠하는 법 · 색 읽는 법
function openHelp() {
  const touch = coarse(), unit = unitNow(), ov = overlayOn(), fine = S.m.fine && S.flags.fine;
  const li = (ic, t) => `<li>${ms(ic)}<span>${t}</span></li>`;
  openSheet(`${sheetHead('표 쓰는 법 · 보기 설정')}
    <div id="helpSheet" class="stack" style="gap:10px">
    <div class="drawer-box">
      <div class="opt-row">${ms('crop_square')}<span class="grow">칸 크기</span>
        <div class="seg" role="group" aria-label="칸 크기">${[[60, '1시간'], [30, '30분']].map(([v, l]) => `<button class="${unit === v ? 'on' : ''}" data-act="vunit" data-v="${v}" aria-pressed="${unit === v}">${l}</button>`).join('')}</div></div>
      <div class="opt-row">${ms('group')}<div class="grow">다른 사람 겹쳐 보기<div class="hint">겹칠수록 칸이 진해져요</div></div>
        <button class="switch" role="switch" aria-checked="${ov}" aria-label="다른 사람 겹쳐 보기" data-act="overlay"></button></div>
      <div class="opt-row">${ms('fullscreen')}<div class="grow">표 크게 보기<div class="hint">위아래 단추를 숨기고 표만 꽉 차게</div></div>
        <button class="switch" role="switch" aria-checked="${focusOn()}" aria-label="표 크게 보기" data-act="focus"></button></div>
    </div>
    <details class="drawer" open><summary>${ms('touch_app')}<span class="grow">칠하는 법</span><span class="hint">${touch ? '한 손가락 · 두 손가락' : '누른 채 끌기'}</span>${ms('expand_more', 'chev')}</summary>
      <ul class="help-list">${touch
        ? li('touch_app', '<b>한 손가락</b>으로 톡 누르면 한 칸, 쓸면 여러 칸이 칠해져요') + li('pan_tool', '<b>두 손가락</b>으로 밀면 표가 움직여요 (날짜 줄·시간 줄은 늘 보여요)')
        : li('mouse', '칸을 누르면 한 칸, <b>누른 채 끌면</b> 여러 칸이 칠해져요') + li('swipe_vertical', '표는 마우스 휠로 움직여요 (날짜 줄·시간 줄은 늘 보여요)')}
        ${li('ink_eraser', '칠한 칸을 다시 누르면 지워져요')}
        ${fine ? li('timer', `칸을 <b>길게 누르면 ${S.m.step || 5}분 단위</b>로 고를 수 있어요`) : ''}
        ${li('lock', '다 칠했으면 <b>"다 했어요 (고정)"</b> — 실수로 눌러도 안 바뀌어요. 자동으로 저장돼요')}</ul>
    </details>
    <details class="drawer"><summary>${ms('palette')}<span class="grow">색과 점 읽는 법</span>${ms('expand_more', 'chev')}</summary>
      <div class="legend in-help">${legendHtml(true)}</div>
      <ul class="help-list">${li('circle', '칸 안의 색 점은 사람마다 정해진 색이에요 (들어온 순서대로)')}</ul>
    </details>
    <details class="drawer"><summary>${ms('groups')}<span class="grow">누가 되는지 보기</span>${ms('expand_more', 'chev')}</summary>
      <ul class="help-list">${li('tab', '<b>"누가 되나 보기"</b> 탭에서 칸을 누르면 되는 사람·안 되는 사람이 나와요')}
        ${li('calendar_today', '날짜(표 머리)를 누르면 그날 사람별 막대가 보여요')}
        ${li('person_search', '이름표를 누르면 그 사람이 칠한 칸만 색으로 보여요')}</ul>
    </details>
    </div>`);
}

function renderPeopleMini() {
  const ev = everyone();
  const missing = (S.m.expected || []).filter((n) => !ev.some((p) => p.name === n));
  const html = `<div class="row"><div class="label grow">${ms('group')}칠한 사람 ${ev.length}명</div><button class="btn small" data-act="people">자세히</button></div>
    <div class="name-chips" style="margin-top:8px">${ev.map((p) => `<button class="chip-btn who ${p.me ? 'me' : ''} ${S.pick && S.pick.has(p.name) ? 'picked' : ''}" data-act="pick" data-v="${esc(p.name)}" aria-pressed="${!!(S.pick && S.pick.has(p.name))}" style="--pc:${col(p.name)}"><i class="pdot"></i>${esc(p.name)}${p.me ? ' (나)' : ''}</button>`).join('') || '<span class="hint">아직 아무도 없어요</span>'}</div>
    <div class="hint" style="margin-top:8px">${picked() ? `<button class="btn small" data-act="pickClear" style="height:26px">${ms('close')}모두 보기로</button>` : '이름을 누르면 그 사람이 칠한 칸만 색으로 보여요'}</div>
    ${missing.length ? `<div class="hint" style="margin-top:8px">${ms('hourglass_empty')} 아직: ${missing.map(esc).join(', ')}</div>` : ''}`;
  const a = $('#peopleMini'), b = $('#peopleN');
  if (a) a.innerHTML = html; if (b) b.innerHTML = html;
}
function hasMine() { return Object.values(S.mine).some((v) => v && v.length); }
const whoMode = () => S.view.mode === 'who' || !!picked();
function renderLock() {
  setTimeout(renderDragBtn, 0);
  const el = $('#lockBar'), g = $('#grid'); if (!el || !g) return;
  g.classList.toggle('locked', !!S.locked || whoMode());
  const seg = $('#modeSeg');
  if (seg) seg.innerHTML = [['paint', 'format_paint', '내 시간 칠하기'], ['who', 'groups', '누가 되나 보기']].map(([k, ic, l]) => `<button class="${(whoMode() ? 'who' : 'paint') === k ? 'on' : ''}" data-act="mode" data-v="${k}" aria-pressed="${(S.view.mode || 'paint') === k}">${ms(ic)} ${l}</button>`).join('');
  const lb = $('#modeLabel'); if (lb) lb.textContent = whoMode() ? '누가 되나 보기' : '내 시간 칠하기';
  if (whoMode()) {
    const c = S.sel;
    const pk = picked();
    el.innerHTML = (pk ? `<div class="lockbar locked">${[...pk].map((n) => `<i class="pdot" style="--pc:${col(n)}"></i>`).join('')}<span class="grow">${[...pk].map(esc).join(', ')} 님이 칠한 칸만 보는 중 · <b>${pickInfo(pk)}</b></span><button class="btn small" data-act="pickClear">${ms('close')}모두 보기</button></div>` : '') + `<div class="slot-panel">${c ? `<div class="label" style="margin-bottom:8px">${ms('schedule')}${dateLabelDow(c.d)} ${hm(c.s)}~${hm(c.e)}</div><div class="stack" style="gap:8px">${slotGroups(c.d, c.s, c.e, true)}</div>` : `<div class="hint" style="display:flex;align-items:center;gap:6px">${ms('touch_app')}칸을 누르면 그 시간에 누가 되고 누가 안 되는지 여기에 보여요</div>`}</div>`;
    g.querySelectorAll('.cell.sel').forEach((x) => x.classList.remove('sel'));
    if (c) { const b = g.querySelector(`.cell[data-d="${c.d}"][data-s="${c.s}"]`); if (b) b.classList.add('sel'); }
    return;
  }
  el.innerHTML = S.locked
    ? `<div class="lockbar locked">${ms('lock', 'fill')}<span class="grow">내 시간 고정됨</span><button class="btn small primary" data-act="unlock">${ms('edit')}고치기</button></div>`
    : S.name ? `<div class="lockbar">${ms('edit')}<span class="grow">칠하는 중 · 자동 저장돼요</span><button class="btn small dark" data-act="lock" ${hasMine() ? '' : 'disabled'}>${ms('lock')}다 했어요 (고정)</button></div>` : '';
}
// 고른 사람(들)이 칠한 시간이 얼마나 되는지 한마디로
function pickInfo(pk) {
  const ev = everyone().filter((p) => pk.has(p.name));
  let min = 0, days = 0;
  for (const d of S.m.dates) { let dm = 0; ev.forEach((p) => p.pairsOf(d).forEach(([a, b]) => { dm += Math.max(0, Math.min(b, S.m.end) - Math.max(a, S.m.start)); })); if (dm) days++; min += dm; }
  if (!min) return '아직 칠한 칸이 없어요 (이름만 적었어요)';
  const h = Math.floor(min / 60), mm = min % 60;
  return `${days}일 · ${h ? h + '시간' : ''}${mm ? ' ' + mm + '분' : ''}`;
}
// 고른 사람의 첫 칠한 칸이 보이게 표 옮기기
function scrollToPick() {
  const pk = picked(), g = $('#grid'); if (!pk || !g) return;
  const box = g.closest('.grid-scroll'), ev = everyone().filter((p) => pk.has(p.name));
  let best = null;
  for (const d of S.m.dates) for (const p of ev) for (const [a] of p.pairsOf(d)) { if (!best || a < best.s) best = { d, s: a }; }
  if (!best) return;
  // 가장 이른 시각의 줄, 그 사람이 칠한 첫 날짜의 칸
  let first = null;
  for (const d of S.m.dates) { if (ev.some((p) => p.pairsOf(d).length)) { first = d; break; } }
  const unit = unitNow(), s0 = Math.max(S.m.start, Math.floor(best.s / unit) * unit);
  const cell = g.querySelector(`.cell[data-d="${first}"][data-s="${s0}"]`) || g.querySelector(`.cell[data-s="${s0}"]`); if (!cell || !box) return;
  const dh = g.querySelector('.dh'), tl = g.querySelector('.tl');
  const top = cell.offsetTop - (dh ? dh.offsetHeight : 40) - 8, left = cell.offsetLeft - (tl ? tl.offsetWidth : 44) - 8;
  if (cell.offsetTop < box.scrollTop + 40 || cell.offsetTop + cell.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = Math.max(0, top);
  if (cell.offsetLeft < box.scrollLeft + 44 || cell.offsetLeft + cell.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollLeft = Math.max(0, left);
}
// ── 격자 그리기 ──
function unitNow() { return S.view.unit || S.m.unit || 30; }
function overlayOn() {
  if (whoMode()) return true;
  if (S.view.overlay === null) return others().length > 0;
  return S.view.overlay;
}
function cellState(date, s, e, ev, total, ov) {
  const mine = cover(S.mine[date] || [], s, e);
  let cls = 'cell', inner = '', style = '';
  const pk = picked();
  if (pk) { // 고른 사람(들)이 칠한 칸만 그 사람 색으로
    const hit = ev.filter((p) => pk.has(p.name)).map((p) => ({ p, k: cover(p.pairsOf(date), s, e).kind })).filter((x) => x.k !== 'none');
    if (!hit.length) return { cls: cls + ' h0', inner, style, label: '고른 사람 중 되는 사람 없음' };
    const n = hit.length;
    const stops = hit.map((x, i) => { const c = x.k === 'full' ? col(x.p.name) : `color-mix(in srgb, ${col(x.p.name)} 45%, transparent)`; return `${c} ${i / n * 100}%, ${c} ${(i + 1) / n * 100}%`; }).join(', ');
    return { cls, inner, style: `background:linear-gradient(90deg, ${stops})`, label: hit.map((x) => x.p.name + (x.k === 'part' ? '(일부)' : '')).join(', ') + ' 가능' };
  }
  if (ov) {
    let full = 0, part = 0, dots = '';
    for (const p of ev) { const k = cover(p.pairsOf(date), s, e).kind; if (k === 'full') { full++; dots += `<span class="dt" style="background:${col(p.name)}"></span>`; } else if (k === 'part') { part++; dots += `<span class="dt hollow" style="box-shadow:inset 0 0 0 1.5px ${col(p.name)}"></span>`; } }
    const lv = level(full, total);
    cls += ' h' + lv;
    if (mine.kind === 'full') { cls += ' ring-full'; inner += `<span class="ms chk" aria-hidden="true">check_circle</span>`; }
    else if (mine.kind === 'part') { cls += ' ring-part'; inner += `<span class="pl">${mine.lo > s ? hm(mine.lo).slice(-2) + '~' : '~' + hm(mine.hi).slice(-2)}</span>`; }
    if (full + part <= 8) inner += dots;
    else inner += `<span class="num">${full}${part ? '+' + part : ''}</span>`;
    return { cls, inner, style, label: `${full}명 가능${part ? ', ' + part + '명 일부' : ''}${mine.kind === 'full' ? ', 나 가능' : mine.kind === 'part' ? ', 나 일부' : ''}` };
  }
  if (mine.kind === 'full') { cls += ' mine-solid'; inner = `<span class="ms chk" aria-hidden="true">check_circle</span>`; }
  else if (mine.kind === 'part') {
    const a = (mine.lo - s) / (e - s) * 100, b = (mine.hi - s) / (e - s) * 100;
    style = `background:linear-gradient(180deg, var(--cell-empty) ${a}%, var(--primary) ${a}%, var(--primary) ${b}%, var(--cell-empty) ${b}%)`;
    inner = `<span class="pl" style="color:var(--ink)">${mine.lo > s ? hm(mine.lo) + '~' : '~' + hm(mine.hi)}</span>`;
  }
  return { cls, inner, style, label: mine.kind === 'full' ? '나 가능' : mine.kind === 'part' ? '나 일부 가능' : '비어 있음' };
}

function renderGrid() {
  const m = S.m, g = $('#grid'); if (!g) return;
  const unit = unitNow(), ov = overlayOn();
  const ev = everyone(), total = ev.length;
  const rows = slots(m.start, m.end, unit);
  const rowH = 'var(--rh)';
  g.style.gridTemplateColumns = `44px repeat(${m.dates.length}, minmax(52px, 1fr))`;
  let html = '<div class="corner"></div>';
  for (const d of m.dates) { const dt = parseYmd(d); html += `<button class="dh ${dt.getDay() === 0 ? 'sun' : ''}" data-act="dayWho" data-v="${d}" aria-label="${dateLabelDow(d)} 누가 되나 보기"><b>${DOW[dt.getDay()]}</b><span>${dt.getMonth() + 1}/${dt.getDate()}</span></button>`; }
  for (const [s, e] of rows) {
    html += `<div class="tl" style="height:${rowH}"><span>${s % 60 === 0 ? hm(s) : ''}</span></div>`;
    for (const d of m.dates) {
      const c = cellState(d, s, e, ev, total, ov);
      html += `<button class="${c.cls}" style="height:${rowH};${c.style}" data-d="${d}" data-s="${s}" data-e="${e}" aria-label="${dateLabelDow(d)} ${hm(s)}~${hm(e)}, ${c.label}">${c.inner}</button>`;
    }
  }
  g.innerHTML = html;
  fitRows();
  renderLock();
  renderDragBtn();
  $('#unitSeg').innerHTML = [[60, '1시간'], [30, '30분']].map(([v, l]) => `<button class="${unit === v ? 'on' : ''}" data-act="vunit" data-v="${v}" aria-pressed="${unit === v}">${l}</button>`).join('');
  const ob = $('#ovBtn'); ob.style.background = ov ? 'var(--mint)' : ''; ob.setAttribute('aria-pressed', ov);
  $('#legend').innerHTML = legendHtml(ov);
  fitRows();
}
function refreshCell(btn) {
  const d = btn.dataset.d, s = +btn.dataset.s, e = +btn.dataset.e;
  const ev = everyone();
  const c = cellState(d, s, e, ev, ev.length, overlayOn());
  btn.className = c.cls; btn.innerHTML = c.inner;
  btn.style.cssText = `height:${btn.style.height};${c.style}`;
  btn.setAttribute('aria-label', `${dateLabelDow(d)} ${hm(s)}~${hm(e)}, ${c.label}`);
}

// ── 칠하기 (끌기 · 길게 누르기) ──
const coarse = () => matchMedia('(pointer: coarse)').matches;
// 길게 눌러 창을 연 뒤 손가락을 떼면 생기는 '클릭'이 창 바깥(닫기)으로 가지 않게 한 번 막아요
document.addEventListener('pointerup', () => { if (S.swallowUntil === Infinity) S.swallowUntil = Date.now() + 500; }, true);
document.addEventListener('click', (e) => { if (S.swallowUntil && Date.now() < S.swallowUntil) { e.stopPropagation(); e.preventDefault(); S.swallowUntil = 0; } }, true);
function bindGrid() {
  const g = $('#grid'); if (!g) return;
  const box = g.closest('.grid-scroll');
  // 마우스: 누른 채 끌면 여러 칸 칠하기
  // 손가락·펜(표 안): 한 손가락 = 칠하기, 두 손가락 = 표 옮기기
  let p = null;          // 칠하기 중
  let pan = null;        // 두 손가락 옮기기 중
  const fingers = new Map();
  const editing = () => !S.locked && !whoMode();
  const cellAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest ? el.closest('#grid .cell') : null; };
  const apply = (btn) => {
    const d = btn.dataset.d, s = +btn.dataset.s, e = +btn.dataset.e;
    S.mine[d] = p.mode === 'add' ? addRange(S.mine[d] || [], s, e) : subRange(S.mine[d] || [], s, e);
    p.touched = true; refreshCell(btn);
  };
  const center = () => { let x = 0, y = 0; fingers.forEach((f) => { x += f.x; y += f.y; }); return { x: x / fingers.size, y: y / fingers.size }; };
  const stopPaint = (undo) => {
    if (!p) return;
    clearTimeout(p.timer); if (p.pending) p.pending.classList.remove('pressing');
    if (undo && p.touched) { S.mine = p.snap; renderGrid(); }
    p = null;
  };
  const finishPaint = () => {
    if (!p) return;
    clearTimeout(p.timer);
    if (p.pending) { p.pending.classList.remove('pressing'); apply(p.pending); }
    const changed = p.touched; p = null; if (changed) afterPaint();
  };
  box.addEventListener('pointerdown', (ev) => {
    if (ev.button > 0) return;
    const touch = ev.pointerType === 'touch' || ev.pointerType === 'pen';
    if (touch) {
      if (!editing()) return; // 칠하지 않는 상태: 브라우저가 한 손가락으로 표를 옮겨요
      fingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      try { box.setPointerCapture(ev.pointerId); } catch (e2) {}
      if (fingers.size >= 2) { // 두 번째 손가락 → 칠하기 취소하고 옮기기
        stopPaint(true);
        const c = center(); pan = { x: c.x, y: c.y };
        return;
      }
    }
    const btn = ev.target.closest('.cell'); if (!btn || !editing()) return;
    ev.preventDefault();
    if (!S.name) { fingers.clear(); openName(); return; }
    const d = btn.dataset.d, s = +btn.dataset.s, e = +btn.dataset.e;
    const full = cover(S.mine[d] || [], s, e).kind === 'full';
    const snap = {}; for (const [k, v] of Object.entries(S.mine)) snap[k] = v.map((x) => x.slice());
    p = { mode: full ? 'sub' : 'add', last: btn, pending: btn, snap, touched: false, timer: null };
    btn.classList.add('pressing');
    if (!touch) { try { box.setPointerCapture(ev.pointerId); } catch (e2) {} }
    if (S.m.fine && S.flags.fine) p.timer = setTimeout(() => {
      if (p && p.pending && fingers.size <= 1) { const pd = p.pending; stopPaint(false); if (navigator.vibrate) navigator.vibrate(15); S.swallowUntil = Infinity; fingers.clear(); openFine(pd.dataset.d, +pd.dataset.s, +pd.dataset.e); }
    }, 480);
  });
  box.addEventListener('pointermove', (ev) => {
    if (fingers.has(ev.pointerId)) fingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pan) {
      if (fingers.size < 2) return;
      const c = center(); const dx = c.x - pan.x, dy = c.y - pan.y; pan.x = c.x; pan.y = c.y;
      box.scrollLeft -= dx;
      const want = box.scrollTop - dy, max = box.scrollHeight - box.clientHeight;
      box.scrollTop = Math.max(0, Math.min(max, want));
      const rest = want < 0 ? want : want > max ? want - max : 0; // 표 끝에 닿으면 남은 만큼 화면을 옮겨요
      if (rest) window.scrollBy(0, rest);
      return;
    }
    if (!p) return;
    const btn = cellAt(ev.clientX, ev.clientY);
    if (!btn || btn === p.last) return;
    if (p.pending) { clearTimeout(p.timer); p.pending.classList.remove('pressing'); apply(p.pending); p.pending = null; }
    p.last = btn; apply(btn);
  });
  const up = (ev, cancelled) => {
    const wasFinger = fingers.delete(ev.pointerId);
    if (pan) { if (fingers.size === 0) pan = null; return; } // 옮기기 뒤에는 남은 손가락으로 칠하지 않아요
    if (!p) return;
    if (wasFinger && fingers.size > 0) return;
    if (cancelled && ev.pointerType !== 'mouse') { stopPaint(true); return; }
    finishPaint();
  };
  box.addEventListener('pointerup', (ev) => up(ev, false));
  box.addEventListener('pointercancel', (ev) => up(ev, true));
  box.addEventListener('contextmenu', (ev) => ev.preventDefault());
  g.addEventListener('click', (ev) => { const c = ev.target.closest('.cell'); if (!c) return;
    if (whoMode()) { S.sel = { d: c.dataset.d, s: +c.dataset.s, e: +c.dataset.e }; renderLock(); }
    else if (S.locked) toast('고정돼 있어요. 바꾸려면 "고치기", 누가 되는지는 "누가 되나 보기" 탭이에요'); });
  if ('ResizeObserver' in window) new ResizeObserver(() => fitRows()).observe(box);
  g.addEventListener('keydown', (ev) => {
    const btn = ev.target.closest('.cell');
    if (!btn || (ev.key !== 'Enter' && ev.key !== ' ')) return;
    ev.preventDefault(); if (!editing()) return; if (!S.name) { openName(); return; }
    const full = cover(S.mine[btn.dataset.d] || [], +btn.dataset.s, +btn.dataset.e).kind === 'full';
    p = { mode: full ? 'sub' : 'add', touched: false }; apply(btn); p = null; afterPaint();
  });
}
function renderDragBtn() {
  const g = $('#grid'), tip = $('#tipText'); if (!g) return;
  const edit = !S.locked && !whoMode();
  const box = g.closest('.grid-scroll'); if (box) box.classList.toggle('touchpaint', edit);
  const fine = S.m.fine && S.flags.fine ? ` · 칸을 <b>길게 누르면 ${S.m.step || 5}분 단위</b>` : '';
  if (tip) tip.innerHTML = !coarse()
    ? `누른 채 끌면 여러 칸을 한 번에${fine} · 누가 되는지는 <b>"누가 되나 보기"</b> 탭이나 날짜를 눌러요`
    : edit ? `표 안에서 <b>한 손가락 = 칠하기</b>(쓸면 여러 칸) · <b>두 손가락 = 표 옮기기</b>${fine}`
      : `한 손가락으로 표를 옮겨요 · 칸을 누르면 누가 되는지 보여요`;
  const coach = $('#coach');
  if (coarse() && edit && S.name && !LS.get('ue.coach2', false) && !coach && box) {
    const c = document.createElement('button'); c.id = 'coach'; c.className = 'coach'; c.type = 'button';
    c.innerHTML = `<span class="coach-row">${ms('touch_app', 'fill')}<span><b>한 손가락</b>으로 쓸면 칠해지고</span></span><span class="coach-row">${ms('pan_tool', 'fill')}<span><b>두 손가락</b>으로 밀면 표가 움직여요</span></span><span class="coach-ok">알겠어요</span>`;
    c.addEventListener('click', () => { LS.set('ue.coach2', true); c.remove(); });
    box.parentElement.appendChild(c);
  }
}
function afterPaint() { renderTops(); renderPeopleMini(); renderLock(); scheduleSave(); }

function scheduleSave() {
  S.saveState = 'dirty'; renderSaveState();
  clearTimeout(S.saveTimer);
  S.saveTimer = setTimeout(saveMine, 700);
}
async function saveMine() {
  if (!S.m || !S.name) return;
  S.saveState = 'saving'; renderSaveState();
  const avail = {};
  for (const d of S.m.dates) { const pr = norm(S.mine[d] || []); if (pr.length) avail[d] = toFlat(pr); }
  tmPush(S.m.id, S.lastSaved);
  const meDoc = S.people.find((p) => p.id === S.store.uid);
  if (!S._joinedAt) S._joinedAt = (meDoc && (meDoc.joinedAt || meDoc.updatedAt)) || Date.now();
  try { await S.store.savePerson(S.m.id, { name: S.name, avail, joinedAt: S._joinedAt }); S.saveState = 'saved'; S.lastSaved = avail; }
  catch (e) { console.error(e); S.saveState = 'error'; S.store.logError('save: ' + e.message, 'save'); }
  renderSaveState();
}
// ── 타임머신: 저장하기 직전 내 칠하기를 이 기기에 15개까지 보관 ──
function tmKey(id) { return 'ue.tm.' + id; }
function tmPush(id, avail) {
  if (!avail) return;
  const list = LS.get(tmKey(id), []);
  const j = JSON.stringify(avail);
  if (list[0] && JSON.stringify(list[0].avail) === j) return;
  list.unshift({ at: Date.now(), avail });
  LS.set(tmKey(id), list.slice(0, 15));
}
function availSummary(avail) {
  const days = Object.keys(avail || {}).length;
  const mins = Object.values(avail || {}).reduce((t, f) => t + toPairs(f).reduce((a, [x, y]) => a + y - x, 0), 0);
  return days ? `${days}일 · ${Math.round(mins / 60 * 10) / 10}시간 칠함` : '아무것도 안 칠함';
}
function openTimeMachine() {
  const id = S.m.id; const list = LS.get(tmKey(id), []);
  openSheet(`${sheetHead('되돌리기 (타임머신)', '저장하기 직전 모습을 이 기기에 15개까지 보관해요')}
    <div class="stack">
      ${list.length ? list.map((v, i) => `<div class="parse-item">${ms('history')}<div class="grow"><b style="min-width:0">${new Date(v.at).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</b><div class="hint">${availSummary(v.avail)}</div></div><button class="btn small" data-act="tmRestore" data-v="${i}">${ms('restore')}이걸로</button></div>`).join('')
        : `<div class="empty">${emptyArt()}아직 보관된 기록이 없어요.<br>칠하고 저장하면 그 전 모습이 여기 쌓여요.</div>`}
      ${list.length ? '<p class="hint" style="margin:0">되돌려도 지금 모습이 다시 맨 위에 보관돼서, 되돌린 것도 다시 되돌릴 수 있어요.</p>' : ''}
    </div>`);
}
function tmRestore(i) {
  const id = S.m.id; const list = LS.get(tmKey(id), []); const v = list[i]; if (!v) return;
  const cur = {}; for (const d of S.m.dates) { const pr = norm(S.mine[d] || []); if (pr.length) cur[d] = toFlat(pr); }
  list.splice(i, 1); LS.set(tmKey(id), list);
  tmPush(id, cur);
  S.mine = {}; for (const [k, f] of Object.entries(v.avail)) S.mine[k] = toPairs(f);
  closeSheet(); renderGrid(); afterPaint(); toast('되돌렸어요');
}

// ── 홈 화면 설치 안내 ──
function openInstall() {
  const ua = navigator.userAgent;
  const dev = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && 'ontouchend' in document) ? 'ios' : /android/i.test(ua) ? 'android' : 'pc';
  const steps = {
    ios: ['사파리(Safari)로 이 화면을 열어요', '아래쪽 가운데 <b>공유 단추</b>(네모에서 화살표가 위로)를 눌러요', '<b>"홈 화면에 추가"</b>를 누르고 오른쪽 위 <b>추가</b>'],
    android: ['크롬(Chrome)으로 이 화면을 열어요', '오른쪽 위 <b>점 세 개(⋮)</b>를 눌러요', '<b>"앱 설치"</b> 또는 <b>"홈 화면에 추가"</b>를 눌러요'],
    pc: ['크롬·엣지로 이 화면을 열어요', '주소창 오른쪽의 <b>설치 아이콘</b>(모니터에 화살표)을 눌러요', '<b>설치</b>를 누르면 바탕화면·시작 메뉴에 생겨요']
  };
  const tab = (k, l, ic) => `<button class="${dev === k ? 'on' : ''}" data-inst="${k}" style="flex:1">${ms(ic)} ${l}</button>`;
  const body = (k) => `<ol class="how">${steps[k].map((t, i) => `<li><span class="how-n">${i + 1}</span><div><span style="font-size:var(--fs-3);color:var(--ink)">${t}</span></div></li>`).join('')}</ol>`;
  openSheet(`${sheetHead('홈 화면에 앱으로 설치', '한 번만 해 두면 앱처럼 바로 열려요')}
    <div class="stack">
      <div class="maker"><img src="img/icon-192.png" alt=""><div class="grow"><div style="font-weight:700">우리 언제 만날까</div><div class="hint">홈 화면에 이렇게 생겨요</div></div></div>
      ${S.installEvt ? `<button class="btn big primary" data-act="installNow">${ms('install_mobile')}지금 바로 설치</button>` : ''}
      <div class="seg light" style="display:flex" role="group" aria-label="기기 고르기">${tab('ios', '아이폰', 'phone_iphone')}${tab('android', '안드로이드', 'android')}${tab('pc', '컴퓨터', 'computer')}</div>
      <div id="instBody">${body(dev)}</div>
    </div>`, (sh) => {
      sh.addEventListener('click', (e) => {
        const b = e.target.closest('[data-inst]'); if (!b) return;
        sh.querySelectorAll('[data-inst]').forEach((x) => x.classList.toggle('on', x === b));
        $('#instBody').innerHTML = body(b.dataset.inst);
      });
    });
}

function renderSaveState() {
  const el = $('#saveState'); if (!el) return;
  const map = { idle: '', dirty: `${ms('edit')}고치는 중…`, saving: `${ms('sync')}저장 중…`, saved: `${ms('cloud_done')}자동 저장됨`, error: `${ms('error')}저장 못 함 · 인터넷을 확인해 주세요` };
  el.innerHTML = map[S.saveState] || '';
}

// ════════════════════════════════════════════
// 3. 서랍들
// ════════════════════════════════════════════
function openSheet(html, onMount) {
  const w = $('#sheetWrap'), sh = $('#sheet');
  sh.innerHTML = `<div class="grab" aria-hidden="true"></div>${html}`;
  w.hidden = false;
  document.body.style.overflow = 'hidden';
  onMount && onMount(sh);
  const f = sh.querySelector('[autofocus]'); if (f) setTimeout(() => f.focus(), 60);
}
function closeSheet() {
  const w = $('#sheetWrap'); if (!w || w.hidden) return;
  w.hidden = true; $('#sheet').innerHTML = ''; document.body.style.overflow = '';
  if (S._editTheme) { S._editTheme = null; applyPrefs(); } // 고치다 만 분위기는 되돌려요
}
const sheetHead = (title, sub) => `<div class="sheet-head"><div class="grow"><h2 class="sheet-title" id="sheetTitle">${title}</h2>${sub ? `<div class="hint">${sub}</div>` : ''}</div><button class="icon-btn" data-close aria-label="닫기" style="background:var(--chip);box-shadow:none">${ms('close')}</button></div>`;

// 이름
function openName() {
  const ac = account();
  openSheet(`${sheetHead('이름만 적어 주세요', ac ? `${esc(ac.email)} 계정으로 저장돼요` : '로그인은 필요 없어요. 이 기기에 기억해 둘게요.')}
    <div class="stack">
      <input id="nameIn" class="input" maxlength="20" placeholder="예: 현우" value="${esc(S.name || S.profileName || LS.get('ue.lastName', ''))}" autofocus aria-label="내 이름">
      <button class="btn big primary" data-act="saveName">${ms('check')}시작하기</button>
      ${ac ? '<p class="hint" style="margin:0">다른 기기에서도 같은 계정으로 로그인하면 이어서 칠할 수 있어요.</p>'
        : S.store && S.store.mode === 'firebase' ? `<button class="btn line" data-act="login" style="justify-content:flex-start">${ms('devices')}Google로 로그인하면 기기를 바꿔도 이어져요</button>` : ''}
    </div>`, (sh) => {
      $('#nameIn', sh).addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) saveName(); });
    });
}
function saveName(force) {
  const v = ($('#nameIn') ? $('#nameIn').value : S._pendingName || '').trim().slice(0, 20);
  if (!v) { toast('이름을 적어 주세요'); return; }
  const tw = twinOf(v);
  if (tw && !hasMine() && force !== 'new' && force !== 'same') {
    S._pendingName = v;
    const days = Object.keys(tw.avail || {}).length;
    openSheet(`${sheetHead(`이미 칠한 "${esc(v)}" 님이 있어요`, '다른 기기에서 칠하신 적이 있나요?')}
      <div class="stack">
        <div class="parse-item">${ms('history')}<span class="grow">${days ? days + '일 칠한 기록이 있어요' : '이름만 적은 기록이 있어요'}</span></div>
        <button class="btn big primary" data-act="sameYes">${ms('check')}네, 저예요. 이어서 할게요</button>
        <button class="btn big line" data-act="sameNo">${ms('person_add')}아니요, 다른 사람이에요</button>
      </div>`);
    return;
  }
  if (tw && force === 'same') { S._joinedAt = tw.joinedAt || tw.updatedAt || null; S.mine = {}; for (const [k, f] of Object.entries(tw.avail || {})) S.mine[k] = toPairs(f); S.locked = hasMine(); }
  S.name = v; S._pendingName = null; LS.set('ue.name.' + S.m.id, v); LS.set('ue.lastName', v);
  if (account() && v !== S.profileName) { S.profileName = v; pushProfile({ name: v }); }
  closeSheet(); const mn = $('#myName'); if (mn) mn.textContent = v;
  saveMine(); renderTops(); renderGrid(); renderPeopleMini();
  toast(force === 'same' ? `${v} 님, 칠한 내용을 이어 왔어요` : `${v} 님, 되는 칸을 눌러 칠해 주세요`);
}

// 세부 시간
function openFine(date, cs, ce) {
  const m = S.m;
  const ws = Math.max(m.start, Math.floor((cs - 60) / 60) * 60 >= m.start ? cs - 60 : m.start);
  const we = Math.min(m.end, ce + 60);
  const mine = S.mine[date] || [];
  const hit = mine.find(([a, b]) => b > cs && a < ce);
  const F = { date, cs, ce, ws, we, step: m.step || 5, s: hit ? Math.max(ws, hit[0]) : cs, e: hit ? Math.min(we, hit[1]) : ce };
  const draw = () => {
    const sh = $('#sheet'); if (!sh) return;
    const len = F.e - F.s, W = F.we - F.ws;
    const pos = (t) => ((t - F.ws) / W * 100) + '%';
    const tickCount = Math.min(W / F.step, 120);
    const tickEvery = W / tickCount;
    let ticks = '';
    for (let i = 0; i < tickCount; i++) { const t = F.ws + i * tickEvery; ticks += `<span class="${t % 30 === 0 ? 'major' : ''}"></span>`; }
    const bucket = Math.max(5, Math.ceil(W / 24 / 5) * 5);
    const ev = others();
    let strip = '';
    for (let t = F.ws; t < F.we; t += bucket) {
      const e2 = Math.min(t + bucket, F.we);
      const n = ev.filter((p) => fullyCovers(toPairs((p.avail || {})[date]), t, e2)).length;
      const lv = level(n, Math.max(ev.length, 1));
      strip += `<div class="h${lv}" style="background:var(--heat${lv})" title="${hm(t)} ${n}명">${'<span class="dt"></span>'.repeat(Math.min(n, 6))}</div>`;
    }
    $('#fineBody').innerHTML = `
      <div class="seg light" style="display:flex">${[10, 5, 1].map((v) => `<button style="flex:1" class="${F.step === v ? 'on' : ''}" data-fs="${v}" aria-pressed="${F.step === v}">${v}분</button>`).join('')}</div>
      <div><div class="fine-read">${hm(F.s)} <small>~</small> ${hm(F.e)}</div><div class="hint" style="text-align:center;color:var(--primary);font-weight:600">${len}분 동안 돼요</div></div>
      <div>
        <div class="fine-bar" id="fineBar" aria-label="세부 시간 막대 · 눌러서 끝을 옮겨요">
          <div class="ticks">${ticks}</div>
          <div class="sel" style="left:${pos(F.s)};width:${(len / W * 100)}%"></div>
          <div class="hd" style="left:${pos(F.s)}"></div><div class="hd" style="left:${pos(F.e)}"></div>
        </div>
        <div class="fine-scale"><span>${hm(F.ws)}</span><span>${hm(Math.round((F.ws + F.we) / 2 / 5) * 5)}</span><span>${hm(F.we)}</span></div>
      </div>
      <div class="row">
        <div class="stepper"><button data-fn="s-" aria-label="시작 당기기">${ms('remove')}</button><div class="v"><small>시작</small><b>${hm(F.s)}</b></div><button data-fn="s+" aria-label="시작 미루기">${ms('add')}</button></div>
        <div class="stepper"><button data-fn="e-" aria-label="끝 당기기">${ms('remove')}</button><div class="v"><small>끝</small><b>${hm(F.e)}</b></div><button data-fn="e+" aria-label="끝 미루기">${ms('add')}</button></div>
      </div>
      ${ev.length ? `<div><div class="label" style="margin-bottom:6px">이 시간대 다른 사람</div><div class="heat-strip">${strip}</div></div>` : ''}`;
  };
  openSheet(`${sheetHead('세부 시간 고르기', `${dateLabelDow(date)} · ${hm(cs)}~${hm(ce)} 칸`)}
    <div class="stack" id="fineBody"></div>
    <div class="row" style="margin-top:16px">
      <button class="btn line" data-fine="clear">${ms('delete')}비우기</button>
      <button class="btn big primary grow" data-fine="ok">${ms('check')}이 시간 넣기</button>
    </div>`, (sh) => {
      draw();
      const snap = (t) => Math.round(t / F.step) * F.step;
      sh.addEventListener('click', (e) => {
        const fs = e.target.closest('[data-fs]'); if (fs) { F.step = +fs.dataset.fs; F.s = Math.max(F.ws, snap(F.s)); F.e = Math.min(F.we, Math.max(F.s + F.step, snap(F.e))); draw(); return; }
        const fn = e.target.closest('[data-fn]');
        if (fn) {
          const k = fn.dataset.fn;
          if (k === 's-') F.s = Math.max(F.ws, snap(F.s) - F.step);
          if (k === 's+') F.s = Math.min(F.e - F.step, snap(F.s) + F.step);
          if (k === 'e-') F.e = Math.max(F.s + F.step, snap(F.e) - F.step);
          if (k === 'e+') F.e = Math.min(F.we, snap(F.e) + F.step);
          draw(); return;
        }
        const ok = e.target.closest('[data-fine]');
        if (ok) {
          const lo = Math.min(F.cs, F.s), hi = Math.max(F.ce, F.e);
          let pr = subRange(S.mine[date] || [], ok.dataset.fine === 'clear' ? F.cs : lo, ok.dataset.fine === 'clear' ? F.ce : hi);
          if (ok.dataset.fine === 'ok') pr = addRange(pr, F.s, F.e);
          S.mine[date] = pr; closeSheet(); renderGrid(); afterPaint();
          toast(ok.dataset.fine === 'ok' ? `${hm(F.s)}~${hm(F.e)} 넣었어요` : '비웠어요');
        }
      });
      let drag = null;
      const tAt = (x) => { const r = $('#fineBar').getBoundingClientRect(); return Math.max(F.ws, Math.min(F.we, snap(F.ws + (x - r.left) / r.width * (F.we - F.ws)))); };
      sh.addEventListener('pointerdown', (e) => {
        if (!e.target.closest('#fineBar')) return;
        const t = tAt(e.clientX); drag = Math.abs(t - F.s) <= Math.abs(t - F.e) ? 's' : 'e';
        sh.setPointerCapture(e.pointerId); move(e);
      });
      const move = (e) => {
        if (!drag) return; const t = tAt(e.clientX);
        if (drag === 's') F.s = Math.min(t, F.e - F.step); else F.e = Math.max(t, F.s + F.step);
        draw();
      };
      sh.addEventListener('pointermove', move);
      sh.addEventListener('pointerup', () => { drag = null; });
    });
}

// 추천 시간 자세히
function openTop(i) {
  const c = (S._best || [])[i]; if (!c) return;
  const m = S.m, ev = everyone(), W = m.end - m.start;
  const pos = (t) => ((t - m.start) / W * 100);
  const marks = []; for (let t = Math.ceil(m.start / 120) * 120; t <= m.end; t += 120) marks.push(t);
  const rows = ev.map((p) => {
    const pr = p.pairsOf(c.date);
    const ok = fullyCovers(pr, c.s, c.e);
    return `<div class="tl-name ${ok ? '' : 'no'}">${ok ? ms('check', '') : ''}${esc(p.name)}</div>
      <div class="tl-bar">${pr.map(([a, b]) => `<i style="background:${col(p.name)};left:${pos(Math.max(a, m.start))}%;width:${pos(Math.min(b, m.end)) - pos(Math.max(a, m.start))}%"></i>`).join('')}<span class="hl" style="left:${pos(c.s)}%;width:${pos(c.e) - pos(c.s)}%"></span></div>`;
  }).join('');
  const missing = (m.expected || []).filter((n) => !ev.some((p) => p.name === n));
  openSheet(`${sheetHead(`${dateLabelDow(c.date)} ${hm(c.s)}~${hm(c.e)}`, `${ev.length}명 중 ${c.count}명 가능${missing.length ? ' · 아직 안 한 사람 ' + missing.length + '명' : ''}`)}
    <div class="tl-grid"><div></div><div class="tl-scale">${marks.map((t) => `<span>${t / 60}</span>`).join('')}</div>${rows}</div>
    <div class="stack" style="margin-top:16px">
      ${isOwner() ? `<button class="btn big dark" data-act="confirm" data-v="${i}">${ms('campaign')}이 시간으로 확정하기</button>` : ''}
      <button class="btn big primary" data-act="share" data-v="top:${i}">${ms('forum')}단톡방에 이 시간 알리기</button>
      ${!isOwner() ? '<p class="hint" style="margin:0;text-align:center">확정은 모임을 만든 사람이 할 수 있어요</p>' : ''}
    </div>`);
}

// 칸별: 누가 되고 누가 안 되나
function slotGroups(date, s, e, compact) {
  const ev = everyone(), m = S.m;
  const yes = [], part = [], no = [];
  for (const p of ev) {
    const c = cover(p.pairsOf(date), s, e);
    if (c.kind === 'full') yes.push(p); else if (c.kind === 'part') part.push({ p, c }); else no.push(p);
  }
  const missing = (m.expected || []).filter((n) => !ev.some((p) => p.name === n));
  const chip = (p, extra = '', cls = '') => `<span class="chip-btn who ${cls}" style="--pc:${col(p.name)}"><i class="pdot"></i>${esc(p.name)}${p.me ? ' (나)' : ''}${extra}</span>`;
  const group = (ic, title, n, body) => `<div class="${compact ? 'slot-row' : ''}"><div class="label" style="${compact ? '' : 'margin-bottom:6px'}">${ms(ic, 'fill')}<span>${title} ${n}</span></div><div class="name-chips">${body || '<span class="hint">없어요</span>'}</div></div>`;
  return group('check_circle', '돼요', yes.length, yes.map((p) => chip(p)).join(''))
    + (part.length ? group('timelapse', '일부만', part.length, part.map(({ p, c }) => chip(p, ` <small style="font-weight:500;opacity:.8">${hm(c.lo)}~${hm(c.hi)}</small>`, 'part')).join('')) : '')
    + group('cancel', '안 돼요', no.length, no.map((p) => chip(p, '', 'no')).join(''))
    + (missing.length ? group('hourglass_empty', '아직', missing.length, missing.map((n) => `<span class="chip-btn who no">${esc(n)}</span>`).join('')) : '');
}
function openSlot(date, s, e) {
  openSheet(`${sheetHead(`${dateLabelDow(date)} ${hm(s)}~${hm(e)}`, '이 시간에 누가 되나')}
    <div class="stack">${slotGroups(date, s, e)}
      <button class="btn" data-act="dayWho" data-v="${date}">${ms('view_timeline')}이날 하루 전체 보기</button>
    </div>`);
}
// 날짜별: 하루 동안 사람마다 언제 되나
function openDay(date) {
  const m = S.m, ev = everyone(), W = m.end - m.start;
  const pos = (t) => ((t - m.start) / W * 100);
  const step = W > 720 ? 240 : 120;
  const marks = []; for (let t = Math.ceil(m.start / step) * step; t <= m.end; t += step) marks.push(t);
  const rows = ev.map((p) => {
    const pr = p.pairsOf(date);
    return `<div class="tl-name ${pr.length ? '' : 'no'}">${esc(p.name)}</div>
      <div class="tl-bar">${pr.map(([a, b]) => `<i style="background:${col(p.name)};left:${pos(Math.max(a, m.start))}%;width:${pos(Math.min(b, m.end)) - pos(Math.max(a, m.start))}%"></i>`).join('')}</div>
      <div></div><div class="hint" style="margin-top:-4px">${pr.length ? pr.map(([a, b]) => hm(a) + '~' + hm(b)).join(', ') : '안 돼요'}</div>`;
  }).join('');
  const missing = (m.expected || []).filter((n) => !ev.some((p) => p.name === n));
  const okN = ev.filter((p) => p.pairsOf(date).length).length;
  openSheet(`${sheetHead(`${dateLabelDow(date)} 누가 되나`, `칠한 ${ev.length}명 중 ${okN}명이 이날 돼요`)}
    ${ev.length ? `<div class="tl-grid"><div></div><div class="tl-scale">${marks.map((t) => `<span>${t / 60}시</span>`).join('')}</div>${rows}</div>` : `<div class="empty">${emptyArt()}아직 아무도 칠하지 않았어요</div>`}
    ${missing.length ? `<p class="hint" style="margin:12px 0 0">${ms('hourglass_empty')} 아직 안 칠함: ${missing.map(esc).join(', ')}</p>` : ''}`);
}

// 참여자
function openPeople() {
  const ev = everyone(), m = S.m;
  const missing = (m.expected || []).filter((n) => !ev.some((p) => p.name === n));
  openSheet(`${sheetHead(`참여 ${ev.length}명`, missing.length ? `아직 ${missing.length}명이 안 했어요` : '')}
    <div class="stack">
      ${ev.map((p) => {
        const days = Object.values(p.avail || {}).filter((v) => v && v.length).length;
        return `<div class="parse-item">${ms('check_circle', 'fill')}<b class="grow">${esc(p.name)}${p.me ? ' (나)' : ''}</b><span class="hint">${days}일 칠함</span>
          ${isOwner() && !p.me ? `<button class="icon-btn plain" data-act="kick" data-v="${esc(p.id)}" aria-label="${esc(p.name)} 빼기">${ms('person_remove')}</button>` : ''}</div>`;
      }).join('') || `<div class="empty">${emptyArt()}아직 아무도 없어요</div>`}
      ${missing.length ? `<div class="label" style="margin-top:6px">아직 안 한 사람</div>
        <div class="name-chips">${missing.map((n) => `<span class="chip-btn">${ms('hourglass_empty')}${esc(n)}</span>`).join('')}</div>
        <button class="btn big primary" data-act="share" data-v="nudge">${ms('notifications_active')}콕 찌르기 (단톡방에 보내기)</button>` : ''}
    </div>`);
}

// 카톡 글 붙여넣기
function openPaste() {
  if (!S.name) { openName(); return; }
  if (S.locked) { toast('고정돼 있어요. 먼저 "고치기"를 눌러 주세요'); return; }
  let parsed = null;
  openSheet(`${sheetHead('카톡 글로 채우기', '단톡방에 쓴 가능 시간을 그대로 붙여 넣어요')}
    <div class="stack">
      <textarea id="pasteIn" class="input" placeholder="예)&#10;토(11/28): 불가능&#10;일(11/29): 21:00~&#10;월요일 9시~14시 & 17시~&#10;12/3 목요일 20:00 이전" aria-label="붙여 넣을 글"></textarea>
      <div class="row"><button class="btn line" data-p="clip">${ms('content_paste_go')}붙여넣기</button><button class="btn primary grow" data-p="read">${ms('auto_fix_high')}읽어 오기</button></div>
      <div id="pasteOut" class="stack"></div>
    </div>`, (sh) => {
      sh.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-p]'); if (!b) return;
        if (b.dataset.p === 'clip') { try { $('#pasteIn').value = await navigator.clipboard.readText(); } catch (err) { toast('길게 눌러 직접 붙여 넣어 주세요'); } return; }
        if (b.dataset.p === 'read') {
          parsed = parseKakao($('#pasteIn').value, S.m);
          const keys = Object.keys(parsed.result).sort();
          $('#pasteOut').innerHTML = keys.length || parsed.unknown.length ? `
            <div class="label">이렇게 읽었어요</div>
            <div class="parse-list">${keys.map((d) => `<div class="parse-item"><b>${dateLabelDow(d)}</b><span class="grow">${parsed.result[d].length ? parsed.result[d].map(([a, c]) => hm(a) + '~' + hm(c)).join(', ') : '안 돼요'}</span></div>`).join('')}
            ${parsed.unknown.map((u) => `<div class="parse-item warn">${ms('help')}<span class="grow">못 읽었어요: ${esc(u)}</span></div>`).join('')}</div>
            ${keys.length ? `<button class="btn big primary" data-p="apply">${ms('format_paint')}이대로 칠하기</button><p class="hint" style="margin:0">적힌 날짜만 바뀌어요. 칠한 뒤에도 칸을 눌러 고칠 수 있어요.</p>` : ''}`
            : `<div class="parse-item warn">${ms('help')}날짜나 시간을 찾지 못했어요. "11/29 21:00~" 처럼 적어 보세요.</div>`;
          return;
        }
        if (b.dataset.p === 'apply' && parsed) {
          for (const [d, pr] of Object.entries(parsed.result)) S.mine[d] = pr;
          closeSheet(); renderGrid(); afterPaint(); toast('칠했어요! 맞는지 한번 봐 주세요');
        }
      });
    });
}

// 공유
function statusText() {
  const m = S.m, ev = everyone(), best = topCards() || [];
  const missing = (m.expected || []).filter((n) => !ev.some((p) => p.name === n));
  let t = `[우리 언제 만날까?] ${m.title}\n`;
  t += `${ev.length}명 칠함${missing.length ? ` · 아직: ${missing.slice(0, 6).join(', ')}${missing.length > 6 ? ' 외' : ''}` : ''}\n`;
  if (best[0]) t += `지금 1순위: ${dateLabelDow(best[0].date)} ${hm(best[0].s)}~${hm(best[0].e)} (${best[0].count}명)\n`;
  return t;
}
function shareText(kind) {
  const m = S.m;
  if (kind === 'new') return `[우리 언제 만날까?] ${m.title}\n되는 시간만 칠해 주세요! (로그인 없음, 1분)\n`;
  if (kind === 'confirm' && m.confirmed) return `[우리 언제 만날까?] ${m.title}\n시간이 정해졌어요: ${dateLabelDow(m.confirmed.date)} ${hm(m.confirmed.s)}~${hm(m.confirmed.e)}\n캘린더에 넣기는 링크에서!\n`;
  if (kind === 'nudge') {
    const ev = everyone(); const missing = (m.expected || []).filter((n) => !ev.some((p) => p.name === n));
    return `[우리 언제 만날까?] ${m.title}\n${missing.join(', ')} 님, 시간 칠하기 아직이에요! 1분이면 돼요\n`;
  }
  if (kind && kind.startsWith('top:')) {
    const c = (S._best || [])[+kind.slice(4)];
    if (c) return `[우리 언제 만날까?] ${m.title}\n이 시간 어때요? ${dateLabelDow(c.date)} ${hm(c.s)}~${hm(c.e)} (${c.count}명 가능)\n`;
  }
  return statusText();
}
function openShare(kind) {
  const m = S.m; const url = meetUrl(m.id); const text = shareText(kind);
  const title = kind === 'new' ? '링크가 만들어졌어요!' : kind === 'nudge' ? '콕 찌르기' : kind === 'confirm' ? '정해진 시간 알리기' : '단톡방에 알리기';
  openSheet(`${sheetHead(title, kind === 'new' ? '단톡방에 보내면 모두가 이름만 적고 칠할 수 있어요' : '누를 때마다 지금 현황으로 새로 만들어져요')}
    <div class="stack">
      <div class="parse-item" style="white-space:pre-wrap;align-items:flex-start;line-height:1.6">${esc(text)}${esc(url)}</div>
      ${KAKAO_JS_KEY ? `<button class="btn big" data-sh="kakao" style="background:#FEE500;color:#191600">${ms('chat', 'fill')}카카오톡으로 보내기</button>` : ''}
      ${navigator.share && S.flags.share ? `<button class="btn big primary" data-sh="native">${ms('share')}${KAKAO_JS_KEY ? '다른 앱으로 보내기' : '카톡·문자·다른 앱으로 보내기'}</button>` : ''}
      <div class="row"><button class="btn grow" data-sh="copytext">${ms('content_copy')}글 복사</button><button class="btn grow" data-sh="copylink">${ms('link')}링크만 복사</button></div>
      ${kind === 'new' ? `<button class="btn big line" data-close>${ms('format_paint')}내 시간 먼저 칠하기</button>` : ''}
    </div>`, (sh) => {
      sh.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-sh]'); if (!b) return;
        const k = b.dataset.sh;
        if (k === 'kakao') { const ok = await kakaoShare(text, url, kind === 'new' || kind === 'nudge' ? '시간 칠하러 가기' : '현황 보기'); if (!ok) toast('카카오톡을 열지 못했어요. 글 복사를 써 주세요'); return; }
        if (k === 'native') { try { await navigator.share({ title: m.title, text, url }); } catch (err) {} return; }
        if (k === 'copytext') { await copy(text + url); toast('복사했어요. 단톡방에 붙여 넣어 주세요'); return; }
        if (k === 'copylink') { await copy(url); toast('링크를 복사했어요'); }
      });
    });
}
async function kakaoShare(text, url, btn) {
  try {
    if (!window.Kakao) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.8.2/kakao.min.js'; s.crossOrigin = 'anonymous'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    if (!Kakao.isInitialized()) Kakao.init(KAKAO_JS_KEY);
    Kakao.Share.sendDefault({ objectType: 'text', text: text.slice(0, 190), link: { mobileWebUrl: url, webUrl: url }, buttonTitle: btn });
    return true;
  } catch (e) { console.error(e); S.store.logError('kakao: ' + (e.message || e), 'kakao'); return false; }
}
async function copy(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e2) {} ta.remove(); return true;
  }
}

// 설정
function openSettings() {
  const inMeet = S.page === 'meet' && S.m;
  openSheet(`${sheetHead('설정')}
    ${accountBox()}
    <div class="set-group">
      <div class="label">${ms('contrast')}화면 밝기</div>
      <div class="seg light" style="display:flex">${[['light', '밝게'], ['dark', '어둡게'], ['system', '기기 따라']].map(([v, l]) => `<button style="flex:1" class="${prefs.theme === v ? 'on' : ''}" data-set="theme" data-v="${v}" aria-pressed="${prefs.theme === v}">${l}</button>`).join('')}</div>
    </div>
    <div class="set-group">
      <div class="label">${ms('format_size')}글자 크기</div>
      <div class="seg light" style="display:flex">${[['m', '보통'], ['l', '크게'], ['xl', '아주 크게']].map(([v, l]) => `<button style="flex:1" class="${prefs.size === v ? 'on' : ''}" data-set="size" data-v="${v}" aria-pressed="${prefs.size === v}">${l}</button>`).join('')}</div>
    </div>
    ${inMeet ? `<div class="set-group">
      <div class="label">${ms('event')}이 모임</div>
      <button class="btn" data-act="name" style="justify-content:flex-start">${ms('badge')}내 이름 바꾸기 <span class="hint" style="margin-left:auto">${esc(S.name || '없음')}</span></button>
      ${isOwner() ? `<button class="btn" data-act="editMeet" style="justify-content:flex-start">${ms('edit')}모임 이름·설명·참여자 고치기</button>` : ''}
      <button class="btn" data-act="timeMachine" style="justify-content:flex-start">${ms('history')}되돌리기 (타임머신)</button>
      <button class="btn" data-act="copyLink" style="justify-content:flex-start">${ms('link')}모임 링크 복사</button>
      ${isOwner() ? `<p class="hint" style="margin:0">${account() ? '내가 만든 모임이라' : '이 기기에서 만든 모임이라'} 고치기와 확정을 할 수 있어요.</p>` : ''}
      ${isOwner() ? `<div class="soon-row">${ms('autorenew')}<div class="grow"><b>자동 총무</b> <span class="soon-tag">준비 중</span><div class="hint">매주·매달 모임을 알아서 열고 챙겨 주는 기능이에요. 지금 쓰는 기능은 계속 무료예요.</div></div></div>` : ''}
    </div>` : ''}
    <div class="set-group">
      <button class="btn" data-act="install" style="justify-content:flex-start">${ms('install_mobile')}홈 화면에 앱으로 설치</button>
      <button class="btn" type="button" data-hc-menu style="justify-content:flex-start">${ms('bar_chart')}접속 통계 (관제탑)</button>
      <div class="maker"><img src="img/icon-192.png" alt=""><div class="grow"><div style="font-weight:700">우리 언제 만날까?</div><div class="hint">무료로 마음껏 쓰세요 · artist4rhythm</div><div class="hint"><a href="privacy.html" target="_blank" rel="noopener">개인정보 안내</a> · <a href="terms.html" target="_blank" rel="noopener">이용 안내</a></div></div></div>
      ${S.flags.shareApp ? '' : '<!--'}<button class="btn primary" data-act="shareApp">${ms('favorite', 'fill')}이 앱을 지인에게 알리기</button>${S.flags.shareApp ? '' : '-->'}
      <p class="hint" style="margin:0;text-align:center">${APP_VERSION}${S.store && S.store.mode === 'local' ? ' · 체험 모드 (이 기기 안에서만 저장돼요)' : ''} · <a href="admin.html" style="color:var(--faint)">관리자</a></p>
    </div>`);
}
function openEditMeet() {
  const m = S.m;
  openSheet(`${sheetHead('모임 고치기')}
    <div class="stack">
      <label class="field"><span class="label">모임 이름</span><input id="eTitle" class="input" maxlength="40" value="${esc(m.title)}"></label>
      <label class="field"><span class="label">한 줄 설명</span><input id="eDesc" class="input" maxlength="60" value="${esc(m.desc || '')}"></label>
      <label class="field"><span class="label">누가 오나요? <span class="hint" style="font-weight:400">쉼표로 나눠 적기</span></span><input id="eNames" class="input" value="${esc((m.expected || []).join(', '))}"></label>
      <div class="field"><span class="label">${ms('palette')}화면 컨셉</span><div id="themes">${themePicker(m.theme || 'forest')}</div></div>
      <button class="btn big primary" data-act="saveMeet">${ms('check')}저장</button>
    </div>`);
}

// 확정 · 캘린더
async function confirmTop(i) {
  const c = (S._best || [])[i]; if (!c) return;
  try { await S.store.updateMeeting(S.m.id, { confirmed: { date: c.date, s: c.s, e: c.e } }); closeSheet(); toast('확정했어요! 단톡방에 알려 주세요'); setTimeout(() => openShare('confirm'), 400); }
  catch (e) { toast('확정하지 못했어요'); S.store.logError('confirm: ' + e.message, 'confirm'); }
}
function downloadIcs() {
  const m = S.m, c = m.confirmed; if (!c) return;
  const blob = new Blob([icsFor(m.title, m.desc, c.date, c.s, c.e, meetUrl(m.id))], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${m.title.replace(/[\\/:*?"<>|]/g, '')}.ics`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('캘린더 파일을 받았어요. 열면 일정이 들어가요');
}

// ════════════════════════════════════════════
// 4. 누르기 처리 (한곳에서)
// ════════════════════════════════════════════
document.addEventListener('click', async (e) => {
  if (e.target.closest('[data-close]')) { closeSheet(); return; }
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, v = el.dataset.v;
  const d = S.draft;
  switch (act) {
    case 'settings': openSettings(); break;
    case 'tag': d.tag = d.tag === v ? '' : v; renderTags(); if (!d.title.trim() && d.tag) $('#fTitle').placeholder = `예: ${d.tag} 모임`; break;
    case 'month': d.month = Math.max(0, Math.min(12, d.month + (+v))); renderCal(); break;
    case 'day': tapDay(v); break;
    case 'quick': quickDates(v); break;
    case 'dmode': if (d.dmode !== v) { const cur = draftDates(d); d.dmode = v; if (v === 'pick') d.picks = new Set(cur); else if (cur.length) { d.rs = cur[0]; d.re = cur[cur.length - 1]; } renderStep2(); } break;
    case 'tmode': d.tmode = v; if (v === 'all' && d.unit === 30) d.unit = 60; renderStep3(); break;
    case 'preset': { const p = PRESETS.find((x) => x[0] === v); d.preset = v; if (p && p[2] !== null) { d.start = p[2]; d.end = p[3]; } renderTimeBox(); break; }
    case 'wnext': wizardNext(); break;
    case 'wback': wizardBack(); break;
    case 'unit': d.unit = +v; renderOpts(); break;
    case 'fine': d.fine = !d.fine; renderOpts(); break;
    case 'step': d.fstep = +v; renderOpts(); break;
    case 'addName': addName(); break;
    case 'delName': d.names.splice(+v, 1); renderNames(); break;
    case 'create': createMeeting(el); break;
    case 'vunit': S.view.unit = +v; renderGrid(); if ($('#helpSheet')) openHelp(); break;
    case 'overlay': S.view.overlay = !overlayOn(); renderGrid(); if ($('#helpSheet')) openHelp(); break;
    case 'focus': S.view.focus = !focusOn(); applyFocus(); if ($('#helpSheet')) openHelp(); break;
    case 'help': openHelp(); break;
    case 'overview': openOverview(); break;
    case 'theme': {
      if (S.page === 'new' && d) d.theme = v; else S._editTheme = v;
      applyPrefs();
      const box = $('#themes'); if (box) box.innerHTML = themePicker(v);
      break;
    }
    case 'name': openName(); break;
    case 'saveName': saveName(); break;
    case 'applyUpdate': el.disabled = true; applyUpdate(); break;
    case 'sameYes': saveName('same'); break;
    case 'sameNo': { const n = S._pendingName || ''; openName(); const inp = $('#nameIn'); if (inp) { inp.value = n + '2'; inp.select(); } toast('구분되게 다른 이름으로 적어 주세요 (예: ' + n + '2)'); break; }
    case 'mode': S.view.mode = v; if (v !== 'who') { S.sel = null; S.pick = new Set(); renderPeopleMini(); } renderGrid(); break;
    case 'pick': { const add = !S.pick.has(v); add ? S.pick.add(v) : S.pick.delete(v); S.view.mode = 'who'; renderPeopleMini(); renderGrid(); if (add) requestAnimationFrame(scrollToPick); break; }
    case 'pickClear': S.pick = new Set(); renderPeopleMini(); renderGrid(); break;
    case 'top': openTop(+v); break;
    case 'people': openPeople(); break;
    case 'paste': openPaste(); break;
    case 'share': openShare(v); break;
    case 'confirm': confirmTop(+v); break;
    case 'unconfirm': try { await S.store.updateMeeting(S.m.id, { confirmed: null }); toast('확정을 풀었어요'); } catch (err) { toast('풀지 못했어요'); } break;
    case 'ics': downloadIcs(); break;
    case 'ticket': openTicket(); break;
    case 'login': doLogin(); break;
    case 'logout': doLogout(); break;
    case 'ticketShare': shareTicket(); break;
    case 'copyLink': await copy(meetUrl(S.m.id)); toast('링크를 복사했어요'); break;
    case 'editMeet': openEditMeet(); break;
    case 'saveMeet': {
      const title = $('#eTitle').value.trim().slice(0, 40); if (!title) { toast('이름을 적어 주세요'); return; }
      const expected = $('#eNames').value.split(/[,\n]+/).map((x) => x.trim().slice(0, 20)).filter(Boolean).slice(0, 50);
      const patch = { title, desc: $('#eDesc').value.trim().slice(0, 60), expected };
      const th = S._editTheme && S._editTheme !== (S.m.theme || 'forest') ? themeOf(S._editTheme).id : null;
      try {
        try { await S.store.updateMeeting(S.m.id, th ? { ...patch, theme: th } : patch); }
        catch (e1) { if (!th) throw e1; await S.store.updateMeeting(S.m.id, patch); toast('분위기는 아직 바꿀 수 없어요'); S._editTheme = null; closeSheet(); return; }
        S._editTheme = null; closeSheet(); toast('고쳤어요');
      } catch (err) { toast('고치지 못했어요'); }
      break;
    }
    case 'kick': {
      if (el.dataset.sure !== '1') { el.dataset.sure = '1'; el.innerHTML = `<span style="font-size:var(--fs-1);font-weight:700;color:#B3412E">정말 뺄까요?</span>`; el.style.width = 'auto'; return; }
      try { const tgt = S.people.find((p) => p.id === v); const ids = tgt ? S.people.filter((p) => p.name === tgt.name && p.id !== S.store.uid).map((p) => p.id) : [v]; await Promise.all(ids.map((id) => S.store.removePerson(S.m.id, id))); closeSheet(); toast('뺐어요'); } catch (err) { toast('빼지 못했어요'); }
      break;
    }
    case 'install': openInstall(); break;
    case 'installNow': if (S.installEvt) { S.installEvt.prompt(); S.installEvt = null; closeSheet(); } break;
    case 'timeMachine': openTimeMachine(); break;
    case 'dayWho': openDay(v); break;
    case 'unlock': S.locked = false; renderLock(); toast('이제 고칠 수 있어요. 다 하면 "다 했어요"를 눌러 주세요'); break;
    case 'lock': clearTimeout(S.saveTimer); await saveMine(); S.locked = true; renderLock(); toast('고정했어요. 실수로 눌러도 바뀌지 않아요'); break;
    case 'tmRestore': tmRestore(+v); break;
    case 'shareApp': {
      const t = '모임 시간 맞출 때 써 봐요! 로그인 없이 링크 하나로, 되는 시간만 칠하면 모두 되는 시간을 찾아 줘요.';
      if (navigator.share) { try { await navigator.share({ title: '우리 언제 만날까?', text: t, url: appUrl() }); } catch (err) {} }
      else { await copy(t + ' ' + appUrl()); toast('복사했어요'); }
      break;
    }
  }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-set]'); if (!b) return;
  prefs[b.dataset.set] = b.dataset.v; savePrefs();
  b.parentElement.querySelectorAll('button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

function emptyArt() {
  return `<img src="img/dalryeok.svg" alt="" width="84" height="84" style="display:block">`;
}
