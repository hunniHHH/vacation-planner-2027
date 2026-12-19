// Reads the team's Google Sheet ("AIRPORT TEAM ANNUAL CALENDAR") and turns its
// Remarks column into vacations, birthdays, holidays and month notes.
// Pure functions: no network or database access here.

const MP = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
const MFULL = ["january","february","march","april","may","june","july","august","september","october","november","december"];
const pad = n => String(n).padStart(2, "0");
const iso = (y, m, d) => y + "-" + pad(m + 1) + "-" + pad(d);
const dim = (y, m) => new Date(y, m + 1, 0).getDate();

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

// "Ocotber", "Feb", "september" -> month index, else -1
export function monthIdx(word) {
  const w = String(word || "").toLowerCase().replace(/[^a-z]/g, "");
  if (w.length < 3) return -1;
  for (let i = 0; i < 12; i++) if (MFULL[i].startsWith(w) || (w.startsWith(MP[i]) && MFULL[i].startsWith(w.slice(0, Math.min(w.length, MFULL[i].length))))) return i;
  if (w.length >= 5) for (let i = 0; i < 12; i++) if (lev(w, MFULL[i]) <= 2) return i;
  return -1;
}
const normMonths = t => String(t).replace(/[A-Za-z]+/g, w => { const i = monthIdx(w); return i >= 0 ? MP[i] : w; });
const hasMonth = t => /[A-Za-z]+/.test(t) && (String(t).match(/[A-Za-z]+/g) || []).some(w => monthIdx(w) >= 0);

// Flexible date range: "27th Jan-11th feb", "01st - 12th may", "22nd February - 16 March"
export function parseRange(raw, Y) {
  let s = String(raw || "").toLowerCase().trim(); if (!s) return null;
  s = s.replace(/(\d+)(st|nd|rd|th)\b/g, "$1").replace(/(\d)([a-z])/g, "$1 $2").replace(/([a-z])(\d)/g, "$1 $2");
  s = s.replace(/\b(from|of|the|on|to the)\b/g, " ").replace(/[,()]/g, " ");
  let parts = s.split(/\s*(?:\bto\b|\btill\b|\buntil\b|\bthrough\b|–|—|-|~)\s*/).map(x => x.trim()).filter(Boolean);
  if (!parts.length) return null;
  if (parts.length > 2) parts = [parts[0], parts[parts.length - 1]];
  const pp = t => { const r = { d: null, m: null, y: null }; for (const w of t.split(/\s+/)) {
      if (/^\d{4}$/.test(w)) r.y = +w; else if (/^\d{1,2}$/.test(w)) { if (r.d == null) r.d = +w; }
      else { const i = MP.indexOf(w.slice(0, 3)); if (i >= 0 && w.length >= 3) r.m = i; } } return r; };
  const a = pp(parts[0]), b = parts[1] ? pp(parts[1]) : { ...a };
  if (a.m == null) a.m = b.m; if (b.m == null) b.m = a.m;
  if (a.y == null) a.y = b.y; if (b.y == null) b.y = a.y; if (a.y == null) { a.y = Y; b.y = Y; }
  if (a.m == null || a.d == null || b.d == null) return { err: "no clear dates" };
  if (a.d > dim(a.y, a.m) || b.d > dim(b.y, b.m)) return { err: "day doesn't exist" };
  let st = iso(a.y, a.m, a.d), en = iso(b.y, b.m, b.d);
  if (en < st) en = iso(b.y + 1, b.m, b.d);
  return { start: st, end: en };
}

// RFC-4180 CSV (quoted cells may hold commas and line breaks)
export function parseCsv(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

export function sheetIdFromUrl(url) {
  const m = /\/spreadsheets\/d\/([a-zA-Z0-9_-]{20,})/.exec(String(url || "")) || /^([a-zA-Z0-9_-]{30,})$/.exec(String(url || "").trim());
  if (!m) return null;
  const g = /[#?&]gid=(\d+)/.exec(url || "");
  return { id: m[1], gid: g ? g[1] : null };
}

const PREFIX = new Set(["mohamed","mohammed","mohammad","muhammad","ibrahim","abdullah","ahmed","ali","aminath","fathimath"]);
function staffMatcher(staff) {
  const keys = staff.map(st => {
    const k = new Set(); if (st.nick) k.add(st.nick.toLowerCase());
    // the person's own first name (skipping common prefixes like "Mohamed"), never a surname
    const w = String(st.name || "").toLowerCase().split(/\s+/).filter(Boolean);
    const first = w.find(x => !PREFIX.has(x)) || w[0]; if (first && first.length >= 3) k.add(first);
    return { st, keys: [...k] };
  });
  return line => {
    const toks = String(line).toLowerCase().match(/[a-z]+/g) || []; let best = null;
    keys.forEach(({ st, keys }) => keys.forEach(key => toks.forEach((t, i) => {
      if (t === key || (t.length >= 5 && key.length >= 5 && lev(t, key) <= 1)) if (!best || i < best.i) best = { st, i };
    })));
    return best ? best.st : null;
  };
}

/**
 * rows: 2-D array of cell strings from the sheet.
 * opts: { year, staff:[{id,name,nick}], types:[{code}] }
 * returns { year, leaves:[{staff,type,start,end,note}], birthdays:[{staff,mmdd|null,line}], holidays:[{date,name}], notes:{"3":"..."}, warnings:[] }
 */
export function parseSheet(rows, opts) {
  const out = { year: opts.year, leaves: [], birthdays: [], holidays: [], notes: {}, warnings: [] };
  // year from title, e.g. "AIRPORT TEAM ANNUAL CALENDAR 2027"
  for (const r of rows.slice(0, 5)) for (const c of r) { const m = /calendar\s*(20\d\d)/i.exec(c || ""); if (m) out.year = +m[1]; }
  const Y = out.year;
  // find the MONTH / Remarks columns
  let mc = -1, rc = -1, start = 0;
  for (let i = 0; i < Math.min(rows.length, 10) && mc < 0; i++) {
    const r = rows[i].map(c => String(c || "").trim().toLowerCase());
    const a = r.indexOf("month"), b = r.findIndex(c => c.startsWith("remark"));
    if (a >= 0 && b >= 0) { mc = a; rc = b; start = i + 1; }
  }
  if (mc < 0) { // fallback: month names in one column, remarks 8 columns to the right
    for (let i = 0; i < rows.length && mc < 0; i++) rows[i].forEach((c, j) => { if (mc < 0 && monthIdx(c) === 0 && /jan/i.test(c)) { mc = j; rc = j + 8; start = i; } });
  }
  if (mc < 0) { out.warnings.push("Couldn't find the MONTH and Remarks columns."); return out; }

  const who = staffMatcher(opts.staff || []);
  const codes = (opts.types || []).map(t => String(t.code).toLowerCase()).filter(c => c && c !== "al" && c !== "rr");
  let month = -1; const notes = {};
  const handle = (line, month, onlyLeaves) => {
      const st = who(line);
      const isBd = /birth\s*day/i.test(line);
      const hasDay = /(^|[^a-z0-9])\d{1,2}(st|nd|rd|th)?\b/i.test(line);
      if (st && isBd) {
        if (onlyLeaves) return;
        const d = /(^|[^a-z0-9])(\d{1,2})(st|nd|rd|th)?\b/i.exec(line);
        const mw = (line.match(/[A-Za-z]+/g) || []).map(monthIdx).find(x => x >= 0);
        const mm = mw != null && mw >= 0 ? mw : month;
        out.birthdays.push({ staff: st.id, mmdd: d ? pad(mm + 1) + "-" + pad(+d[2]) : null, line });
        return;
      }
      if (st && hasDay) {
        let rangeTxt, note = "";
        const par = /\(([^)]*\d[^)]*)\)/.exec(line);
        if (par && /\d{1,2}\s*(st|nd|rd|th)?\s*([a-z]+)?\s*[-–]/i.test(par[1])) {
          rangeTxt = par[1];
          note = line.slice(par.index + par[0].length).replace(/^[\s+&,\-–—:]+/, "").replace(/[()]/g, "").replace(/[\s\-–—]+$/, "").trim();
        } else {
          const k = line.search(/\d/); rangeTxt = line.slice(k);
        }
        let txt = normMonths(rangeTxt);
        if (!hasMonth(txt)) txt += " " + MP[month];
        const rg = parseRange(txt, Y);
        if (!rg || rg.err) { out.warnings.push(`${cap(MFULL[month])}: couldn't read the dates in “${line}”`); return; }
        const toks = line.toLowerCase().match(/[a-z]+/g) || [];
        const tc = codes.find(c => toks.includes(c));
        const ann = (opts.types || []).find(t => /^(al|rr)$/i.test(t.code) || /annual/i.test(t.label || ""));
        const type = tc ? (opts.types.find(t => String(t.code).toLowerCase() === tc).code) : (ann ? ann.code : "RR");
        out.leaves.push({ staff: st.id, type, start: rg.start, end: rg.end, note });
        return;
      }
      if (onlyLeaves) return;
      if (!st && hasDay && (/\bAL\b/.test(line) || /\bleave\b/i.test(line) || /\(\s*\d{1,2}\s*(st|nd|rd|th)?[^)]*[-–][^)]*\)/i.test(line))) {
        out.warnings.push(`${cap(MFULL[month])}: “${line}” — name not found in the team list (add them in Settings → Team first)`); return;
      }
      if (/outing|week|meeting|training|party|audit|visit/i.test(line) || !hasDay) {
        if (st && !hasDay) { out.warnings.push(`${cap(MFULL[month])}: “${line}” has no dates`); return; }
        (notes[month + 1] = notes[month + 1] || []).push(line);
        return;
      }
      const d = /(^|[^a-z0-9])(\d{1,2})(st|nd|rd|th)?\b/i.exec(line);
      const mw = (line.match(/[A-Za-z]+/g) || []).map(monthIdx).find(x => x >= 0);
      const mm = mw != null && mw >= 0 ? mw : month;
      const day = +d[2];
      if (day < 1 || day > dim(Y, mm)) { out.warnings.push(`${cap(MFULL[month])}: “${line}” has an impossible date`); return; }
      let name = line.replace(/(^|[^a-z0-9])\d{1,2}(st|nd|rd|th)?\b/ig, " ");
      if (mw != null && mw >= 0) name = name.replace(/[A-Za-z]+/g, w => monthIdx(w) === mw ? " " : w);
      name = name.replace(/[()]/g, " ").replace(/[-–—:]+/g, " ").replace(/\s+/g, " ").trim();
      out.holidays.push({ date: iso(Y, mm, day), name: cap(name) });
  };
  for (let i = start; i < rows.length; i++) {
    const r = rows[i]; const mv = String(r[mc] || "").trim();
    if (mv && monthIdx(mv) >= 0 && /^[a-z]+$/i.test(mv)) month = monthIdx(mv);
    if (month < 0) continue;
    const lines = String(r[rc] || "").split(/\r?\n/).map(x => x.replace(/\s+/g, " ").trim()).filter(Boolean);
    for (const line of lines) handle(line, month, false);
  }
  // "PLANNED LEAVE & REQUESTS" lines from the Q1–Q4 tabs: vacations only
  (opts.extraLines || []).forEach(x => handle(String(x.line).replace(/\s+/g, " ").trim(), x.month, true));
  // merge overlapping ranges for the same person (a vacation listed under two months)
  const by = {};
  out.leaves.forEach(l => (by[l.staff] = by[l.staff] || []).push(l));
  out.leaves = [];
  Object.values(by).forEach(arr => {
    arr.sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : (a.end < b.end ? 1 : -1));
    for (const l of arr) {
      const last = out.leaves[out.leaves.length - 1];
      if (last && last.staff === l.staff && last.type === l.type && l.start <= last.end) {
        if (l.end > last.end) last.end = l.end;
        if (l.note && !last.note.includes(l.note)) last.note = (last.note ? last.note + " · " : "") + l.note;
      } else out.leaves.push({ ...l });
    }
  });
  out.leaves.sort((a, b) => a.start < b.start ? -1 : 1);
  // de-duplicate holidays and birthdays
  const seen = new Set(); out.holidays = out.holidays.filter(h => { const k = h.date; if (seen.has(k)) return false; seen.add(k); return true; });
  const bseen = {}; out.birthdays.forEach(b => { if (!bseen[b.staff] || (!bseen[b.staff].mmdd && b.mmdd)) bseen[b.staff] = b; }); out.birthdays = Object.values(bseen);
  Object.entries(notes).forEach(([k, v]) => out.notes[k] = [...new Set(v)].join(" · "));
  return out;
}
function cap(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }

// Words that identify a holiday regardless of spelling ("Eid - ul Fithr" ~ "Eid-ul-Fithr")
const STOP = new Set(["the","day","of","first","al","ul","maldives","s","holiday"]);
export function holidayKeys(name) {
  return new Set((String(name || "").toLowerCase().match(/[a-z]+/g) || []).filter(w => !STOP.has(w) && w.length >= 3)
    .map(w => w.replace(/^muhammad|^mohammad|^mohamed/, "prophet")));
}

/**
 * Reads the quarter tabs (Q1..Q4): per month, each employee's DO, AL and BLNC,
 * the team list (ID, name, position) and the "PLANNED LEAVE & REQUESTS" lines.
 * Robust to header cells that Google's CSV export drops: columns are found from
 * the "BLNC" label (DO = BLNC-2, AL = BLNC-1, balance value = BLNC or BLNC+1).
 */
export function parseQuarterTabs(tabs) {
  const res = { months: {}, staff: [], requests: [] };
  const seenStaff = new Set();
  for (const rows of tabs) {
    let month = -1, bc = -1, rq = -1, inBlock = false;
    for (const raw of rows) {
      const r = raw.map(c => String(c == null ? "" : c).trim());
      const a = r[0] || "";
      const mi = /^[A-Za-z]+$/.test(a) && a.length >= 3 ? monthIdx(a) : -1;
      if (mi >= 0) {
        month = mi; inBlock = true;
        bc = r.findIndex(c => /^blnc|^balance/i.test(c));
        rq = r.findIndex(c => /planned\s+leave|requests/i.test(c));
        res.months[month + 1] = res.months[month + 1] || [];
        continue;
      }
      if (!inBlock || month < 0) continue;
      if (/^id$/i.test(a)) continue;
      if (rq >= 0 && r[rq] && !/employee|requested/i.test(r[rq])) {
        String(r[rq]).split(/\r?\n/).map(x => x.trim()).filter(Boolean).forEach(line => res.requests.push({ month, line }));
      }
      if (!/^[A-Z]{1,4}\d{2,}$/i.test(a)) continue;          // staff rows start with an ID like PA0056
      const name = r[1] || "", pos = r[2] || "";
      const num = v => v === "" || v == null || isNaN(+v) ? null : +v;
      let bal = null, dOff = null, al = null;
      if (bc >= 0) { bal = num(r[bc + 1]); if (bal == null) bal = num(r[bc]); dOff = num(r[bc - 2]); al = num(r[bc - 1]); }
      res.months[month + 1].push({ empId: a, name, position: pos, do: dOff || 0, al: al || 0, bal });
      const key = a + "|" + name.toLowerCase();
      if (month === 0 && !seenStaff.has(key) && name && !/^airport\b/i.test(name)) { seenStaff.add(key); res.staff.push({ empId: a, name, position: pos }); }
    }
  }
  if (!res.staff.length) { // no January block: take the first block found
    const first = Object.keys(res.months).sort((x, y) => x - y)[0];
    (res.months[first] || []).forEach(x => { if (x.name && !/^airport\b/i.test(x.name)) res.staff.push({ empId: x.empId, name: x.name, position: x.position }); });
  }
  return res;
}
export { lev as levenshtein };
