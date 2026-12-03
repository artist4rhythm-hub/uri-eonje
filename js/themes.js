// 우리 언제 만날까? — 모임 분위기(컨셉·색 테마) v1.12
// v1.12 (2026-12-04): 컨셉 3가지(달력이네·시그널·약속 티켓)를 더함 — 색뿐 아니라 글꼴·모서리·테두리까지 한 묶음.
//                     시그널은 늘 어두운 화면(fixedDark). 내 칸 테두리 색(mine)을 컨셉마다 따로 줄 수 있어요.
// v1.9 (2026-12-02): 처음 만듦. 모임을 여는 사람이 분위기를 고르면, 그 모임을 여는 모든 사람에게 같은 분위기로 보여요.
//   · 테마마다 '씨앗 색' 몇 개만 정하고, 나머지 색(바탕·줄·칸·글자)은 여기서 계산해요.
//   · 글자와 바탕의 명암 대비가 4.5 이상이 되도록 자동으로 맞춰요 (밝게·어둡게 모두).
//   · '숲'은 앱의 기본 색 그대로라서 아무것도 덮어쓰지 않아요.

// ── 색 계산 도구 ──
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) => '#' + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
export const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
// 바탕(들)과 대비가 want 이상이 될 때까지 toward 쪽으로 조금씩 옮겨요
const ensure = (c, bgs, toward, want = 4.6) => { let out = c; for (let i = 0; i < 40 && bgs.some((b) => contrast(out, b) < want); i++) out = mix(out, toward, 0.06); return out; };
const best = (bg, a = '#FFFFFF', b = '#16130C') => (contrast(a, bg) >= contrast(b, bg) ? a : b);

// ── 테마 목록 ──
// p: 대표 색 · panel: 짙은 판 · accent: 강조(별·금색 자리) · heat: 겹침 3단계 · d*: 어둡게 볼 때
export const THEMES = [
  { id: 'forest', name: '숲', mood: '차분하게', icon: 'forest', sw: ['#1E3932', '#00704A', '#E9C766', '#F2F0EB'] },
  // ── 컨셉 (v1.12): 화면 뼈대의 느낌까지 바뀌는 큰 선택 ──
  { id: 'dalryeok', name: '달력이네', mood: '포근하고 귀엽게', icon: 'sentiment_satisfied', font: 'Jua', round: 1, concept: 1,
    bg: '#FFF6EC', card: '#FFFFFF', ink: '#3A2A22', p: '#00704A', panel: '#00704A', accent: '#FF9F87', heat: ['#D4E9E2', '#7CC4A6', '#00704A'], mine: '#E2553A',
    dbg: '#1F1712', dp: '#5FCB9E', dheat: '#5FCB9E', dmine: '#FF9F87' },
  { id: 'signal', name: '시그널', mood: '아방가르드하게', icon: 'bolt', font: 'Black Han Sans', font2: 'Space Mono', sharp: 1, concept: 1, fixedDark: 1,
    bg: '#FFFFFF', card: '#FFFFFF', ink: '#000000', p: '#000000', panel: '#000000', accent: '#D6FF3D', heat: ['#D9D9D9', '#D6FF3D', '#000000'], line: '#000000',
    dbg: '#0B0B0B', dp: '#D6FF3D', dheat: '#D6FF3D', dline: '#FFFFFF', dmine: '#FFFFFF', sw: ['#0B0B0B', '#D6FF3D', '#8FAA29', '#0B0B0B'] },
  { id: 'ticket', name: '약속 티켓', mood: '단아한 종이 티켓', icon: 'confirmation_number', font: 'Nanum Myeongjo', sharp: 1, concept: 1,
    bg: '#EEE8DA', card: '#FAF6EC', ink: '#1C1B19', p: '#A82C26', panel: '#1C1B19', accent: '#E0BC6A', heat: ['#DDD5C2', '#9B9484', '#2B2A27'],
    dbg: '#141311', dp: '#F0857C', dheat: '#E8E2D2' },
  { id: 'peach', name: '복숭아', mood: '귀엽게', icon: 'favorite', font: 'Jua', round: 1,
    bg: '#FFF3EE', card: '#FFFFFF', ink: '#57272F', p: '#C8385F', panel: '#8C2C4A', accent: '#FFC857', heat: ['#FFE1E8', '#FFA6BC', '#C8385F'],
    dbg: '#24141A', dp: '#FF8FAB', dheat: '#FF8FAB' },
  { id: 'cotton', name: '솜사탕', mood: '몽글몽글', icon: 'cloud', font: 'Gowun Dodum', round: 1,
    bg: '#F3F0FF', card: '#FFFFFF', ink: '#2F2A5C', p: '#5E45CC', panel: '#463598', accent: '#9BE7F2', heat: ['#E7E1FF', '#B5A6F7', '#5E45CC'],
    dbg: '#17152B', dp: '#A99BFF', dheat: '#9BE7F2' },
  { id: 'dawn', name: '새벽', mood: '센치하게', icon: 'nights_stay', font: 'Gowun Batang',
    bg: '#EDF0F4', card: '#FBFCFD', ink: '#253040', p: '#45608A', panel: '#2B3A52', accent: '#F2CB8B', heat: ['#DCE4EF', '#9BB1D0', '#45608A'],
    dbg: '#121823', dp: '#8FB0E3', dheat: '#F2CB8B' },
  { id: 'sunset', name: '노을', mood: '아련하게', icon: 'wb_twilight', font: 'Gowun Batang',
    bg: '#FBEFE6', card: '#FFFBF7', ink: '#47272B', p: '#B8431F', panel: '#5B2B45', accent: '#FFB870', heat: ['#FCDFCB', '#F3A06C', '#B8431F'],
    dbg: '#22131A', dp: '#FF9A6B', dheat: '#FFB870' },
  { id: 'ocean', name: '바다', mood: '시원하게', icon: 'sailing',
    bg: '#E9F5F7', card: '#FFFFFF', ink: '#0E3140', p: '#0A6C7E', panel: '#0B3C5D', accent: '#FFD166', heat: ['#D2EDF1', '#7AC9D4', '#0A6C7E'],
    dbg: '#0B1B24', dp: '#4FC3D4', dheat: '#FFD166' },
  { id: 'night', name: '밤하늘', mood: '반짝반짝', icon: 'star',
    bg: '#EEF0FA', card: '#FFFFFF', ink: '#1B1F4B', p: '#3A45B0', panel: '#1B1F4B', accent: '#FFD84D', heat: ['#FFF4BF', '#FFD84D', '#B98A00'],
    dbg: '#0C0E22', dp: '#8F9BFF', dheat: '#FFD84D' },
  { id: 'pop', name: '팝', mood: '톡톡 튀게', icon: 'celebration', font: 'Do Hyeon',
    bg: '#FFFBE8', card: '#FFFFFF', ink: '#1A1A2E', p: '#2450F0', panel: '#D11C58', accent: '#FFD60A', heat: ['#FFF2A6', '#FFD60A', '#2450F0'],
    dbg: '#14142B', dp: '#7C9BFF', dheat: '#FFD60A' },
  { id: 'avant', name: '아방가르드', mood: '과감하게', icon: 'category', font: 'Black Han Sans', sharp: 1,
    bg: '#FFFFFF', card: '#FFFFFF', ink: '#000000', p: '#000000', panel: '#000000', accent: '#D6FF3D', heat: ['#D9D9D9', '#D6FF3D', '#000000'], line: '#000000',
    dbg: '#000000', dp: '#D6FF3D', dheat: '#D6FF3D', dline: '#FFFFFF' },
  { id: 'holy', name: '성소', mood: '거룩하게', icon: 'church', font: 'Nanum Myeongjo',
    bg: '#F5F0E4', card: '#FFFCF5', ink: '#2A1B4A', p: '#62399A', panel: '#2A1B4A', accent: '#D9B45A', heat: ['#F3E7C2', '#DDB94F', '#8A6410'],
    dbg: '#140E24', dp: '#B897EE', dheat: '#D9B45A' },
  { id: 'ink', name: '먹과 한지', mood: '단아하게', icon: 'brush', font: 'Nanum Myeongjo',
    bg: '#EEE8DA', card: '#FAF6EC', ink: '#1C1B19', p: '#A82C26', panel: '#1C1B19', accent: '#E0BC6A', heat: ['#E2DBC9', '#A8A190', '#3A3834'],
    dbg: '#141311', dp: '#F0857C', dheat: '#E8E2D2' }
];
export const themeOf = (id) => THEMES.find((t) => t.id === id) || THEMES[0];

// 목록의 작은 미리보기 색 4개 (짙은 판 · 대표 색 · 겹침 · 바탕)
export const swatch = (t) => t.sw || [t.panel, t.p, t.heat[1], t.bg];

// ── 씨앗 색 → 화면에 쓰는 모든 색 ──
export function themeVars(id, dark) {
  const t = themeOf(id);
  if (t.id === 'forest') return null;
  const v = {};
  if (!dark) {
    const { bg, card, ink } = t;
    v.bg = bg; v.card = card; v.ink = ink; v.input = card;
    v['bg-soft'] = mix(bg, card, 0.5);
    v.muted = ensure(mix(ink, card, 0.2), [card, bg], ink);
    v.faint = ensure(mix(ink, card, 0.36), [card, bg], ink);
    v.line = t.line || mix(bg, ink, 0.13);
    v.chip = mix(bg, ink, 0.03);
    v['cell-empty'] = mix(card, ink, 0.07);
    v.mint = mix(card, t.p, 0.11);
    v.primary = ensure(t.p, [card, bg, v.mint, v['bg-soft']], ink);
    v['primary-ink'] = best(v.primary);
    v.peach = mix(card, t.accent, 0.3);
    v.heat0 = mix(card, ink, 0.03); v.heat1 = t.heat[0]; v.heat2 = t.heat[1]; v.heat3 = t.heat[2];
    v.dot = ensure(ink, [t.heat[0], t.heat[1]], '#000000');
    v['dot-on3'] = best(t.heat[2], '#FFFFFF', ink);
    v.house = ink; v.panel = t.panel; v['panel-ink'] = best(t.panel);
    v['dark-btn'] = t.panel; v['dark-btn-ink'] = best(t.panel);
    v['gold-bright'] = t.accent; v['accent-ink'] = best(t.accent, '#FFFFFF', '#1A1508');
    v.gold = ensure(mix(t.accent, ink, 0.45), [card, bg], ink);
    v.shadow = t.sharp ? 'none' : `0 6px 20px ${t.panel}17`; v['shadow-s'] = t.sharp ? `0 0 0 1.5px ${ink}` : `0 1px 4px ${t.panel}22`;
    v['theme-bar'] = t.panel; v.mine = t.mine || v.primary;
  } else {
    const bg = t.dbg, card = mix(bg, '#FFFFFF', t.sharp ? 0.04 : 0.075);
    const ink = mix('#FFFFFF', t.dp, 0.08);
    v.bg = bg; v.card = card; v.ink = ink; v.input = mix(bg, '#FFFFFF', 0.03);
    v['bg-soft'] = mix(bg, card, 0.5);
    v.muted = ensure(mix(ink, card, 0.25), [card, bg], '#FFFFFF');
    v.faint = ensure(mix(ink, card, 0.4), [card, bg], '#FFFFFF');
    v.line = t.dline || mix(card, '#FFFFFF', 0.16);
    v.chip = mix(card, '#FFFFFF', 0.06);
    v['cell-empty'] = mix(card, '#FFFFFF', 0.09);
    v.mint = mix(card, t.dp, 0.15);
    v.primary = ensure(t.dp, [card, bg, v.mint], '#FFFFFF');
    v['primary-ink'] = best(v.primary, '#FFFFFF', '#0B0B12');
    v.peach = mix(card, t.accent, 0.2);
    v.heat0 = mix(card, '#FFFFFF', 0.05); v.heat1 = mix(card, t.dheat, 0.22); v.heat2 = mix(card, t.dheat, 0.4); v.heat3 = t.dheat;
    v.dot = ensure(mix('#FFFFFF', t.dheat, 0.1), [v.heat1, v.heat2], '#FFFFFF');
    v['dot-on3'] = best(t.dheat, '#FFFFFF', '#0B0B12');
    v.house = ink;
    v.panel = ensure(mix(card, t.sharp ? '#FFFFFF' : t.panel, t.sharp ? 0.1 : 0.45), ['#FFFFFF'], '#000000', 7); v['panel-ink'] = '#FFFFFF';
    v['dark-btn'] = t.accent; v['dark-btn-ink'] = best(t.accent, '#FFFFFF', '#1A1508');
    v['gold-bright'] = t.accent; v['accent-ink'] = best(t.accent, '#FFFFFF', '#1A1508');
    v.gold = ensure(t.accent, [card, bg], '#FFFFFF');
    v.shadow = t.sharp ? 'none' : '0 6px 20px rgba(0,0,0,.35)'; v['shadow-s'] = t.sharp ? `0 0 0 1.5px ${ink}` : '0 1px 4px rgba(0,0,0,.4)';
    v['theme-bar'] = bg; v.mine = t.dmine || v.primary;
  }
  return v;
}

// ── 화면에 입히기 ──
const FONT_URL = {
  'Jua': 'Jua', 'Gowun Dodum': 'Gowun+Dodum', 'Gowun Batang': 'Gowun+Batang:wght@400;700', 'Do Hyeon': 'Do+Hyeon',
  'Black Han Sans': 'Black+Han+Sans', 'Nanum Myeongjo': 'Nanum+Myeongjo:wght@400;700;800', 'Space Mono': 'Space+Mono:wght@400;700'
};
// 글꼴 파일 불러오기 (한 번만)
export function loadFont(name) {
  if (!name || !FONT_URL[name]) return;
  const key = 'skinFont-' + name.replace(/\s/g, '');
  if (document.getElementById(key)) return;
  const l = document.createElement('link'); l.id = key; l.rel = 'stylesheet';
  l.href = `https://fonts.googleapis.com/css2?family=${FONT_URL[name]}&display=swap`;
  document.head.appendChild(l);
}
export function applyTheme(id, dark) {
  const t = themeOf(id), root = document.documentElement;
  if (t.fixedDark) dark = true;
  root.dataset.skin = t.id;
  root.toggleAttribute('data-round', !!t.round);
  root.toggleAttribute('data-sharp', !!t.sharp);
  let st = document.getElementById('skinStyle');
  if (!st) { st = document.createElement('style'); st.id = 'skinStyle'; document.head.appendChild(st); }
  const v = themeVars(t.id, dark);
  let css = '';
  if (v) css += `html:root{${Object.entries(v).map(([k, x]) => `--${k}:${x}`).join(';')}}`;
  if (t.font) { css += `html:root{--font-title:'${t.font}',var(--font)}`; loadFont(t.font); }
  if (t.font2) { css += `html:root{--font-num:'${t.font2}',var(--font)}`; loadFont(t.font2); }
  st.textContent = css;
  return v;
}
