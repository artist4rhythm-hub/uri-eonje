// 우리 언제 만날까? — 카톡 글 읽기 v1
// v1 (2026-11-28): 처음 만듦. "토(11/28): 불가능", "일(11/29): 21:00~", "월욜: 9시~14시 & 17시~", "12/3 목요일 20:00 이전" 같은 글을 시간으로 바꿔요
import { parseYmd, norm } from './time.js';

const DOWS = '일월화수목금토';

function cleanup(t) {
  return t.replace(/[～〜]/g, '~').replace(/[–—−]/g, '-').replace(/：/g, ':').replace(/ /g, ' ');
}

// 줄 안에서 날짜 찾기 → { date, rest }
function findDate(line, dates) {
  let m = line.match(/(\d{1,2})\s*[\/.월]\s*(\d{1,2})\s*일?/);
  if (m) {
    const mo = +m[1], d = +m[2];
    const hit = dates.find((s) => { const x = parseYmd(s); return x.getMonth() + 1 === mo && x.getDate() === d; });
    if (hit) {
      let rest = line.replace(m[0], ' ');
      rest = rest.replace(/(^|[\s(\[])[일월화수목금토](요일|욜)?(?=[\s)\](:]|$)/, ' ');
      return { date: hit, rest };
    }
  }
  m = line.match(/(^|[\s(\[])([일월화수목금토])(요일|욜)?(?=[\s)\]:(]|$)/);
  if (m) {
    const dow = DOWS.indexOf(m[2]);
    const hit = dates.find((s) => parseYmd(s).getDay() === dow);
    if (hit) return { date: hit, rest: line.replace(m[0], ' ') };
  }
  return { date: null, rest: line };
}

// 시간 글자 찾기
const TIME_RE = /(오전|오후|아침|낮|저녁|밤|새벽|am|pm)?\s*(\d{1,2})\s*(?::\s*(\d{2})|시\s*(반|\d{1,2}\s*분)?)/gi;

function toMinutes(tok, win, literal) {
  let h = +tok.h, mm = tok.m;
  const mark = (tok.mark || '').toLowerCase();
  if (h === 24) return 1440;
  if (h > 24 || mm > 59) return null;
  if (/오후|저녁|밤|pm/.test(mark) && h < 12) h += 12;
  else if (/오전|아침|새벽|am/.test(mark) && h === 12) h = 0;
  else if (!literal && !mark && !tok.colon && h < 12 && h > 0) {
    // "9시"처럼 오전·오후 표시가 없으면 모임 시간 범위에 맞는 쪽으로 ("21:00"처럼 쓴 건 그대로)
    const am = h * 60 + mm, pm = (h + 12) * 60 + mm;
    const inside = (x) => x >= win.start && x <= win.end;
    if (!inside(am) && inside(pm)) h += 12;
  }
  return h * 60 + mm;
}

export function parseKakao(text, meeting) {
  const win = { start: meeting.start, end: meeting.end };
  const result = {};   // date -> pairs
  const unknown = [];
  let last = null;
  for (const raw of cleanup(text).split(/\n+/)) {
    const line = raw.trim();
    if (!line) continue;
    const { date, rest } = findDate(line, meeting.dates);
    const d = date || last;
    if (!d) { if (/\d/.test(line)) unknown.push(line); continue; }
    if (date) last = date;
    const body = rest.replace(/^[\s:)\]\-]+/, ' ');
    const toks = [];
    let m; TIME_RE.lastIndex = 0;
    while ((m = TIME_RE.exec(body))) {
      const mm = m[3] ? +m[3] : m[4] === '반' ? 30 : m[4] ? parseInt(m[4], 10) : 0;
      toks.push({ idx: m.index, end: m.index + m[0].length, mark: m[1], h: m[2], m: mm, colon: !!m[3] });
    }
    const pairs = [];
    const unavailable = /불가|안\s*돼|안\s*됨|못\s*가|못\s*해|어려워|없음|^\s*x\s*$/i.test(body) && toks.length === 0;
    const allday = /종일|조율\s*가능|다\s*가능|아무\s*때|상관\s*없|무관|전부\s*가능|^\s*가능\s*$|^\s*o\s*$/i.test(body) && toks.length === 0;
    if (allday) pairs.push([win.start, win.end]);
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      const v = toMinutes(t, win);
      if (v === null) continue;
      const after = body.slice(t.end, toks[i + 1] ? toks[i + 1].idx : body.length);
      const before = body.slice(i ? toks[i - 1].end : 0, t.idx);
      if (toks[i + 1] && /^\s*[-~]\s*$/.test(body.slice(t.end, toks[i + 1].idx).replace(/부터|에서/g, '~'))) {
        // 범위: 적힌 그대로 앞<뒤면 그대로, 아니면 오후로 맞춰 봄 ("9시~14시"는 그대로, "7~9시"는 저녁으로)
        const a0 = toMinutes(t, win, true), b0 = toMinutes(toks[i + 1], win, true);
        let pair = null;
        if (a0 !== null && b0 !== null && b0 > a0 && (+toks[i + 1].h >= 13 || t.colon || toks[i + 1].colon || t.mark || toks[i + 1].mark)) pair = [a0, b0];
        else {
          const a1 = v, b1 = toMinutes(toks[i + 1], win);
          if (a1 !== null && b1 !== null && b1 > a1) pair = [a1, b1];
          else if (a0 !== null && b0 !== null && b0 > a0) pair = [a0, b0];
        }
        if (pair) pairs.push(pair);
        i++; continue;
      }
      if (/^\s*(~|이후|부터|후|after|넘어서|이상)/i.test(after) || /after\s*$/i.test(before)) pairs.push([v, win.end]);
      else if (/^\s*(이전|전|까지|before)/i.test(after) || /before\s*$/i.test(before)) pairs.push([win.start, v]);
      else pairs.push([v, Math.min(v + 60, win.end)]);
    }
    const clipped = norm(pairs.map(([s, e]) => [Math.max(s, win.start), Math.min(e, win.end)]));
    if (unavailable) { result[d] = []; continue; }
    if (!allday && toks.length === 0) { unknown.push(line); continue; }
    if (toks.length && !clipped.length) { unknown.push(line + '  (모임 시간 범위 밖)'); continue; }
    result[d] = norm([...(result[d] || []), ...clipped]);
  }
  return { result, unknown };
}
