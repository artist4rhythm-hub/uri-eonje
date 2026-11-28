// 우리 언제 만날까? — 시간 계산 도구 v1
// v1 (2026-11-28): 처음 만듦. 시간 구간 합치기·빼기, 칸 덮임 계산, 추천 시간 찾기

export const DOW = ['일', '월', '화', '수', '목', '금', '토'];

export function pad(n) { return String(n).padStart(2, '0'); }
export function hm(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
export function hmKo(m) {
  if (m === 0) return '밤 12시';
  if (m === 1440) return '밤 12시';
  const h = Math.floor(m / 60), mm = m % 60;
  const part = h < 6 ? '새벽' : h < 12 ? '오전' : h < 18 ? '오후' : '밤';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${part} ${hh}시${mm ? ' ' + mm + '분' : ''}`;
}
export function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
export function parseYmd(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
export function dateLabel(s) { const d = parseYmd(s); return `${d.getMonth() + 1}/${d.getDate()}`; }
export function dateLabelDow(s) { const d = parseYmd(s); return `${d.getMonth() + 1}/${d.getDate()}(${DOW[d.getDay()]})`; }
export function dowOf(s) { return parseYmd(s).getDay(); }

// 구간 목록: 평평한 배열 [s1,e1,s2,e2,...] (Firestore가 배열 속 배열을 못 담아서)
export function toPairs(flat) { const out = []; for (let i = 0; i + 1 < (flat || []).length; i += 2) out.push([flat[i], flat[i + 1]]); return out; }
export function toFlat(pairs) { return pairs.flat(); }
export function norm(pairs) {
  const a = pairs.filter(([s, e]) => e > s).map(p => p.slice()).sort((x, y) => x[0] - y[0]);
  const out = [];
  for (const p of a) { const last = out[out.length - 1]; if (last && p[0] <= last[1]) last[1] = Math.max(last[1], p[1]); else out.push(p); }
  return out;
}
export function addRange(pairs, s, e) { return norm([...pairs, [s, e]]); }
export function subRange(pairs, s, e) {
  const out = [];
  for (const [a, b] of pairs) {
    if (b <= s || a >= e) { out.push([a, b]); continue; }
    if (a < s) out.push([a, s]);
    if (b > e) out.push([e, b]);
  }
  return out;
}
// 칸 [s,e]가 얼마나 덮였나: 'full' | 'part' | 'none' 그리고 덮인 부분의 처음·끝
export function cover(pairs, s, e) {
  let covered = 0, lo = null, hi = null;
  for (const [a, b] of pairs) {
    const x = Math.max(a, s), y = Math.min(b, e);
    if (y > x) { covered += y - x; lo = lo === null ? x : Math.min(lo, x); hi = hi === null ? y : Math.max(hi, y); }
  }
  if (covered >= e - s) return { kind: 'full', lo: s, hi: e };
  if (covered > 0) return { kind: 'part', lo, hi };
  return { kind: 'none' };
}
export function fullyCovers(pairs, s, e) { return cover(pairs, s, e).kind === 'full'; }

// 칸 나누기
export function slots(start, end, unit) {
  const out = [];
  for (let t = start; t < end; t += unit) out.push([t, Math.min(t + unit, end)]);
  return out;
}

// 진하기 단계: 0 없음 · 1 조금 · 2 절반 이상 · 3 모두
export function level(n, total) {
  if (!n || !total) return 0;
  if (n >= total) return 3;
  if (n * 2 >= total) return 2;
  return 1;
}

// 추천 시간 찾기: 5분(세부 1분이면 1분) 단위로 몇 명이 되는지 세고, 같은 인원이 이어지는 구간을 순위 매김
export function findBest(meeting, people, limit = 3) {
  const res = (meeting.fine && meeting.step === 1) ? 1 : 5;
  const minLen = Math.min(meeting.unit || 30, 30);
  const cands = [];
  for (const date of meeting.dates) {
    const ps = people.map(p => ({ id: p.id, name: p.name, pairs: toPairs((p.avail || {})[date]) }));
    let runStart = null, runCount = 0, runIds = '';
    const flush = (endT) => {
      if (runStart !== null && runCount > 0 && endT - runStart >= minLen) {
        cands.push({ date, s: runStart, e: endT, count: runCount, names: runIds ? runIds.split('\u0001') : [] });
      }
    };
    for (let t = meeting.start; t < meeting.end; t += res) {
      const e = Math.min(t + res, meeting.end);
      const who = ps.filter(p => fullyCovers(p.pairs, t, e));
      const key = who.map(w => w.name).join('\u0001');
      if (who.length !== runCount || key !== runIds) { flush(t); runStart = t; runCount = who.length; runIds = key; }
    }
    flush(meeting.end);
  }
  cands.sort((a, b) => b.count - a.count || (b.e - b.s) - (a.e - a.s) || (a.date < b.date ? -1 : a.date > b.date ? 1 : a.s - b.s));
  return cands.slice(0, limit);
}

// 캘린더 파일(.ics)
export function icsFor(title, desc, date, s, e, url) {
  const d = parseYmd(date);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, s);
  const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, e);
  const z = (x) => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc = (t) => String(t || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//uri-eonje//KO', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', 'UID:' + Date.now() + '@uri-eonje', 'DTSTAMP:' + z(new Date()), 'DTSTART:' + z(start), 'DTEND:' + z(end),
    'SUMMARY:' + esc(title), 'DESCRIPTION:' + esc((desc ? desc + '\n' : '') + url), 'URL:' + url,
    'BEGIN:VALARM', 'TRIGGER:-PT30M', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(title), 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
}
