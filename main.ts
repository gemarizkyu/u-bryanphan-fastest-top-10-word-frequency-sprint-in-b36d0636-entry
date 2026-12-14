import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// Top-10 word frequency, least CPU: one pass over the raw bytes with an
// open-addressing hash table keyed by (offset, length) into the input
// buffer, so duplicate words never allocate a string. Candidates in a
// slot are always compared byte for byte, so hash collisions between
// different words can never merge their counts.
let inDir = '/input', outDir = '/output', files;
try {
  files = readdirSync(inDir);
} catch {
  inDir = 'input';
  outDir = 'output';
  files = readdirSync(inDir);
}
const name = files.find((f) => f.endsWith('.in'));
const buf = readFileSync(inDir + '/' + name);
const n = buf.length;

let cap = 1024;
while (cap < n / 16 && cap < 1048576) cap <<= 1;
let mask = cap - 1;
let starts = new Uint32Array(cap); // word offset + 1; 0 means empty slot
let lens = new Int32Array(cap);
let counts = new Int32Array(cap);
let occ = new Int32Array(cap); // occupied slot indices, for the top-10 scan
let distinct = 0;

function grow() {
  const os = starts, ol = lens, oc = counts;
  cap <<= 1;
  mask = cap - 1;
  starts = new Uint32Array(cap);
  lens = new Int32Array(cap);
  counts = new Int32Array(cap);
  occ = new Int32Array(cap);
  let m = 0;
  for (let k = 0; k < os.length; k++) {
    const s1 = os[k];
    if (s1 === 0) continue;
    const st = s1 - 1, len = ol[k];
    let h = 5381;
    for (let j = st; j < st + len; j++) h = ((h << 5) + h) ^ buf[j];
    let idx = (h ^ (h >>> 16)) & mask;
    while (starts[idx] !== 0) idx = (idx + 1) & mask;
    starts[idx] = s1;
    lens[idx] = len;
    counts[idx] = oc[k];
    occ[m++] = idx;
  }
}

let i = 0;
while (i < n) {
  let c = buf[i];
  if (c >= 97 && c <= 122) {
    const st = i;
    let h = 5381;
    do {
      h = ((h << 5) + h) ^ c;
      i++;
      c = i < n ? buf[i] : 0;
    } while (c >= 97 && c <= 122);
    const len = i - st;
    let idx = (h ^ (h >>> 16)) & mask;
    for (;;) {
      const s1 = starts[idx];
      if (s1 === 0) {
        starts[idx] = st + 1;
        lens[idx] = len;
        counts[idx] = 1;
        occ[distinct++] = idx;
        break;
      }
      if (lens[idx] === len) {
        const s0 = s1 - 1;
        let eq;
        if (len > 24) {
          eq = buf.compare(buf, st, i, s0, s0 + len) === 0;
        } else {
          eq = true;
          for (let j = 0; j < len; j++) {
            if (buf[s0 + j] !== buf[st + j]) { eq = false; break; }
          }
        }
        if (eq) { counts[idx]++; break; }
      }
      idx = (idx + 1) & mask;
    }
    if (distinct > cap * 0.7) grow();
  } else {
    i++;
  }
}

// Keep the best ten: count descending, then word ascending byte by byte.
const topS = new Int32Array(10);
const topL = new Int32Array(10);
const topC = new Int32Array(10);
let topN = 0;
function wordCmp(aS, aL, bS, bL) {
  const m = aL < bL ? aL : bL;
  for (let j = 0; j < m; j++) {
    const d = buf[aS + j] - buf[bS + j];
    if (d !== 0) return d;
  }
  return aL - bL;
}
for (let o = 0; o < distinct; o++) {
  const k = occ[o];
  const c = counts[k], st = starts[k] - 1, len = lens[k];
  if (topN === 10) {
    if (c < topC[9]) continue;
    if (c === topC[9] && wordCmp(st, len, topS[9], topL[9]) > 0) continue;
  }
  let p = topN < 10 ? topN : 9;
  while (p > 0 && (topC[p - 1] < c ||
      (topC[p - 1] === c && wordCmp(st, len, topS[p - 1], topL[p - 1]) < 0))) {
    if (p < 10) { topS[p] = topS[p - 1]; topL[p] = topL[p - 1]; topC[p] = topC[p - 1]; }
    p--;
  }
  topS[p] = st; topL[p] = len; topC[p] = c;
  if (topN < 10) topN++;
}

let out = '';
for (let t = 0; t < topN; t++) {
  out += buf.toString('latin1', topS[t], topS[t] + topL[t]) + ' ' + topC[t] + '\n';
}
writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', out);
