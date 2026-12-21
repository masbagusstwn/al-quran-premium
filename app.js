{
// ---------- util ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS = {
  get(k, d) { try { const v = localStorage.getItem('qp-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('qp-' + k, JSON.stringify(v)); } catch (e) {} }
};
const pad = n => String(n).padStart(2, '0');
const pad3 = n => String(n).padStart(3, '0');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const toast = t => { const e = $('toast'); e.textContent = t; e.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => e.style.display = 'none', 2200); };

// ---------- SVG icons ----------
const IC = {
  play: '<svg viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" fill="currentColor" stroke="none"/></svg>',
  tafsir: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  note: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  star: '<svg class="fill-on" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  sepia: '<svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0z"/><path d="M12 5.5V19"/></svg>'
};

// ---------- state ----------
const S = Object.assign({
  wbw: false, lat: false, tr: false, fs: 30,
  city: 'Jakarta', man: null, dlat: true,
  theme: 'auto', qari: 'Husary_128kbps', notif: false,
  tbTarget: 33, tbDzikir: 0, tbVib: true, idClean: false
}, LS.get('set', {}));
if (!S.idClean) { S.wbw = false; S.tr = false; S.idClean = true; LS.set('set', S); }
const saveS = () => { LS.set('set', S); applyS(); };

function applyS() {
  document.body.classList.toggle('wbw', !!S.wbw);
  document.body.classList.toggle('lat', S.lat);
  document.body.classList.toggle('notr', !S.tr);
  document.body.classList.toggle('dlat', S.dlat);
  document.body.classList.toggle('arab', !!S.arab); $('cAr').classList.toggle('on', !!S.arab);
  document.body.classList.toggle('tj', !!S.tj); $('cTj').classList.toggle('on', !!S.tj); $('cTj2').classList.toggle('on', !!S.tj);
  document.documentElement.style.setProperty('--fs', S.fs + 'px');
  if (S.theme && S.theme !== 'auto') document.documentElement.dataset.theme = S.theme;
  else document.documentElement.removeAttribute('data-theme');
  $('themeBtn').innerHTML = S.theme === 'dark' ? IC.moon : S.theme === 'sepia' ? IC.sepia : IC.sun;
  document.querySelectorAll('#themePills button').forEach(b => b.classList.toggle('on', b.dataset.th === (S.theme || 'auto')));
  $('cWbw').classList.toggle('on', !!S.wbw); $('cLat').classList.toggle('on', S.lat); $('cTr').classList.toggle('on', S.tr);
  document.querySelectorAll('.sw[data-k]').forEach(b => b.classList.toggle('on', !!S[b.dataset.k]));
  if ($('notifSw')) $('notifSw').classList.toggle('on', !!S.notif);
  if ($('setQari')) $('setQari').value = S.qari;
  if ($('apQari')) $('apQari').value = S.qari;
}

let HF = LS.get('hafal', {});          // "s:a" -> 1
let BM = LS.get('bm', {});             // "s:a" -> 1
let NOTES = LS.get('notes', {});       // "s:a" -> string
let HLOG = LS.get('hlog', {});         // date -> count
let TGT = LS.get('tgt', null);
let LAST = LS.get('last', null);
let REV = LS.get('rev', {});           // "s:a" -> {l: level, d: 'YYYY-MM-DD'}
let KH = LS.get('khatam', null);       // {start, days, done:{}, count}

// Theme controls
const THEME_CYCLE = ['auto', 'light', 'sepia', 'dark'];
const THEME_NAMES = { auto: 'Tema otomatis', light: 'Tema terang', sepia: 'Tema Sepia Mushaf', dark: 'Tema gelap' };
$('themeBtn').onclick = () => {
  const idx = THEME_CYCLE.indexOf(S.theme || 'auto');
  S.theme = THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
  saveS();
  toast(THEME_NAMES[S.theme]);
};
document.querySelectorAll('#themePills button').forEach(b => b.onclick = () => {
  S.theme = b.dataset.th; saveS(); toast(THEME_NAMES[S.theme]);
});

// ---------- data ----------
let META = null, IDX = null; const CACHE = {};
const getJSON = u => {
  const clean = u.split('?')[0];
  if (window.__QP_DATA && clean in window.__QP_DATA) return Promise.resolve(window.__QP_DATA[clean]);
  return fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
};
const surah = n => CACHE[n] || (CACHE[n] = getJSON('data/s/' + n + '.json?v=hafs2'));
let DOA = null; const doa = () => DOA || (DOA = getJSON('data/doa.json'));
let SINFO = null; const surahInfo = () => SINFO || (SINFO = getJSON('data/surah_info.json?v=id1'));
let ROOTS = null; const rootsData = () => ROOTS || (ROOTS = getJSON('data/roots.json?v=id1'));
let CUM = [];
function gIndex() { CUM = [0]; META.surah.forEach(s => CUM.push(CUM[CUM.length - 1] + s.c)); }
const g2k = g => { let s = 1; while (CUM[s] <= g) s++; return [s, g - CUM[s - 1] + 1]; };
const k2g = (s, a) => CUM[s - 1] + a - 1;
const juzRange = j => [k2g(...META.juz[j - 1]), j < 30 ? k2g(...META.juz[j]) : 6236];

// ---------- routing ----------
const VIEWS = { home: "Muslim App by Masbagusstwn", quran: "Al-Qur'an", hafalan: 'Hafalan', sholat: 'Jadwal sholat', dzikir: 'Dzikir & doa' };
let curSurah = 0;
function route() {
  stopAutoScroll();
  const h = location.hash.slice(1) || 'home';
  const m = h.match(/^surah-(\d+)(?:-(\d+))?$/);
  const pm = h.match(/^hal-(\d+)$/);
  const v = m ? 'read' : pm ? 'page' : (VIEWS[h] ? h : 'home');
  if (v !== 'page') document.body.classList.remove('mfocus');
  $('ttl').classList.toggle('ttl-jump', v === 'page');
  document.querySelectorAll('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v));
  document.querySelectorAll('.bn button').forEach(b => b.classList.toggle('on', b.dataset.go === v || ((v === 'read' || v === 'page') && b.dataset.go === 'quran')));
  $('back').hidden = v !== 'read' && v !== 'page';
  if (v === 'read') openSurah(+m[1], m[2] ? +m[2] : 0);
  else if (v === 'page') renderPage(Math.min(604, Math.max(1, +pm[1])));
  else { $('ttl').textContent = VIEWS[v]; window.scrollTo(0, 0); }
  if (v === 'home') renderHome();
  if (v === 'quran') renderList();
  if (v === 'hafalan') renderHafalan();
  if (v === 'sholat') renderSholat();
  if (v === 'dzikir') renderDzikir();
}
document.querySelectorAll('.bn button').forEach(b => b.onclick = () => location.hash = b.dataset.go);
$('back').onclick = () => { if ($('v-page').classList.contains('on')) qTab = 'hal'; location.hash = 'quran'; };

// ---------- daftar surah ----------
let qTab = 'surah';
document.querySelectorAll('[data-qt]').forEach(b => b.onclick = () => {
  qTab = b.dataset.qt; document.querySelectorAll('[data-qt]').forEach(x => x.classList.toggle('on', x === b));
  renderList();
});
$('qSearch').oninput = () => { if (qTab === 'cari') { clearTimeout(renderList.t); renderList.t = setTimeout(renderSearch, 250); } else renderList(); };
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
function renderList() {
  if (!META) return;
  document.querySelectorAll('[data-qt]').forEach(x => x.classList.toggle('on', x.dataset.qt === qTab));
  $('qSearch').style.display = qTab === 'surah' || qTab === 'cari' ? '' : 'none';
  $('qSearch').placeholder = qTab === 'cari' ? 'Cari kata dalam terjemah atau teks Arab, mis. sabar, riba, رحمة, 2:255' : 'Cari surah, mis. Yasin, Al-Mulk, 36';
  const L = $('qList'); $('qPanel').innerHTML = ''; L.innerHTML = '';
  if (qTab === 'hal') return renderHalList();
  if (qTab === 'cari') return renderSearch();
  if (qTab === 'khatam') return renderKhatam();
  if (qTab === 'notes') return renderNotesList();
  if (qTab === 'surah') {
    const q = norm($('qSearch').value);
    L.innerHTML = META.surah.filter(s => !q || norm(s.la).includes(q) || norm(s.id).includes(q) || String(s.n) === q)
      .map(s => `<a class="si" href="#surah-${s.n}" style="color:inherit;text-decoration:none"><div class="num"><span>${s.n}</span></div><div><b>${esc(s.la)}</b><small>${esc(s.id)} · ${s.c} ayat · ${s.ty}</small></div><div class="ar">${esc(s.ar)}</div></a>`).join('') || '<p class="mut">Surah tidak ditemukan.</p>';
  } else if (qTab === 'juz') {
    L.innerHTML = META.juz.map((k, i) => { const s = META.surah[k[0] - 1]; const [a, b] = juzRange(i + 1); const done = countHafal(a, b);
      return `<a class="si" href="#surah-${k[0]}-${k[1]}" style="color:inherit;text-decoration:none"><div class="num"><span>${i + 1}</span></div><div><b>Juz ${i + 1}</b><small>Mulai ${esc(s.la)} ayat ${k[1]} · ${b - a} ayat${done ? ' · ' + done + ' hafal' : ''}</small></div><div></div></a>`; }).join('');
  } else {
    const ks = Object.keys(BM).sort((x, y) => k2g(...x.split(':').map(Number)) - k2g(...y.split(':').map(Number)));
    L.innerHTML = ks.length ? ks.map(k => { const [s, a] = k.split(':'); const m = META.surah[s - 1];
      return `<a class="si" href="#surah-${s}-${a}" style="color:inherit;text-decoration:none"><div class="num"><span>★</span></div><div><b>${esc(m.la)} : ${a}</b><small>${esc(m.id)}</small></div><div></div></a>`; }).join('')
      : '<p class="mut">Belum ada ayat tersimpan. Ketuk ikon bintang pada ayat mana pun untuk menyimpannya di sini.</p>';
  }
}
function renderNotesList() {
  const ks = Object.keys(NOTES).filter(k => NOTES[k] && NOTES[k].trim()).sort((x, y) => k2g(...x.split(':').map(Number)) - k2g(...y.split(':').map(Number)));
  $('qPanel').innerHTML = ks.length
    ? ks.map(k => {
        const [s, a] = k.split(':'); const m = META.surah[s - 1];
        return `<a class="card res" href="#surah-${s}-${a}"><small>QS. ${esc(m.la)} ${s}:${a}</small><div style="margin-top:4px;white-space:pre-line">${esc(NOTES[k])}</div></a>`;
      }).join('')
    : '<p class="mut">Belum ada catatan tadabbur. Ketuk ikon pena pada ayat mana pun untuk menulis refleksi atau pengingat pribadi.</p>';
}
function countHafal(a, b) { let n = 0; for (let g = a; g < b; g++) { const [s, x] = g2k(g); if (HF[s + ':' + x]) n++; } return n; }

// ---------- pembaca ----------
const BISM = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
async function openSurah(n, a) {
  const m = META.surah[n - 1]; if (!m) return;
  $('ttl').textContent = m.la;
  if (curSurah !== n) {
    curSurah = n;
    $('rBody').innerHTML = '<p class="mut" style="padding:30px 0">Memuat surah…</p>';
    const d = await surah(n);
    if (curSurah !== n) return;
    $('rBody').innerHTML = `<div class="shead"><div class="ar">${esc(m.ar)}</div><h2 style="font-size:24px;margin-top:4px">${esc(m.la)}</h2><p>${esc(m.id)} · ${m.c} ayat · ${m.ty} · Juz ${m.j}</p>
      <div class="shead-act"><button class="btn gold" id="playSurahBtn" type="button">${IC.play} Putar Murottal</button><button class="btn" id="infoSurahBtn" type="button">${IC.tafsir} Asbabun Nuzul & Ibrah</button><a class="btn" href="#hal-${m.p}" style="text-decoration:none">Mushaf 15 Baris</a></div></div>
      <div class="sinfo" id="sInfoBox"></div>`
      + (n !== 1 && n !== 9 ? `<div class="bism">${BISM}</div>` : '')
      + '<div class="ays">' + d.ay.map(x => ayHTML(n, x)).join('') + '</div>';
    $('playSurahBtn').onclick = () => playAyat(n, 1);
    $('infoSurahBtn').onclick = async () => {
      const box = $('sInfoBox');
      if (box.classList.contains('on')) { box.classList.remove('on'); return; }
      if (!box.dataset.loaded) {
        box.innerHTML = '<p class="mut">Memuat Asbabun Nuzul & Ibrah…</p>';
        box.classList.add('on');
        try {
          const all = await surahInfo();
          const info = all[String(n)];
          if (info) {
            const isShahih = info.status === 'shahih';
            box.innerHTML = `<div class="sinfo-top">
              <span class="sinfo-badge ${isShahih ? '' : 'umum'}">${isShahih ? '✦ Riwayat Shahih / Hasan' : '✦ Konteks Turunnya Surah'}</span>
              <button class="btn" id="sInfoClose" type="button" style="min-height:32px;padding:0 10px;font-size:12.5px">Tutup</button>
            </div>
            <h4>Asbabun Nuzul & Konteks Turunnya Surah</h4>
            <p>${esc(info.asbab)}</p>
            <h4>Ibrah & Hikmah Utama</h4>
            <ul>${info.ibrah.map(it => `<li>${esc(it)}</li>`).join('')}</ul>
            <div class="refs"><b>Referensi Shahih & Mu'tabar</b><ul>${info.ref.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>`;
            $('sInfoClose').onclick = () => box.classList.remove('on');
            box.dataset.loaded = '1';
          }
        } catch (err) {
          box.innerHTML = '<p class="mut">Gagal memuat info surah.</p>';
        }
      } else {
        box.classList.add('on');
      }
    };
    $('pPrev').disabled = n === 1; $('pNext').disabled = n === 114;
    highlightPlayingAyat();
  }
  requestAnimationFrame(() => {
    const el = a ? $('a' + n + '-' + a) : null;
    if (el) { el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -68); } else window.scrollTo(0, 0);
  });
  saveLast(n, a || 1);
}
function noteBoxHTML(k) {
  const t = NOTES[k];
  if (!t || !t.trim()) return '';
  return `<div class="note-box"><div><small>Catatan Tadabbur</small><span style="white-space:pre-line">${esc(t)}</span></div><button class="ia" data-act="nt" aria-label="Edit catatan" title="Edit catatan">${IC.note}</button></div>`;
}
function ayHTML(n, x) {
  const k = n + ':' + x.n;
  const TJ = S.tj ? tajwid(x.a) : null;
  const words = x.w[0] && x.w[0][0]
    ? x.w.map((w, i) => `<span class="w" data-i="${i}">${TJ ? '<span class="x">' + TJ[i] + '</span>' : esc(w[0])}<span class="l">${esc(w[2])}</span><span class="g">${esc(w[1])}</span></span>`).join('')
    : `<span class="w">${TJ ? TJ.join(' ') : esc(x.a)}</span>`;
  const wl = x.w[0] && !x.w[0][0] ? `<div class="wl">${x.w.map(w => `<span><i>${esc(w[2])}</i> — ${esc(w[1])}</span>`).join('')}</div>` : '';
  return `<article class="ay" id="a${n}-${x.n}" data-k="${k}">
  <div class="ayh"><button class="ayn" data-act="tr" style="border:0" title="Tampilkan terjemahan ayat">${n}:${x.n}</button>${x.sb ? '<button class="tag" data-act="sb">Asbabun nuzul</button>' : ''}<span class="sp"></span>
   <button class="ia" data-act="pl" aria-label="Putar murottal" title="Putar murottal">${IC.play}</button>
   <button class="ia" data-act="tf" aria-label="Tafsir ringkas" title="Tafsir ringkas">${IC.tafsir}</button>
   <button class="ia ${NOTES[k] ? 'on' : ''}" data-act="nt" aria-label="Catatan tadabbur" title="Catatan tadabbur">${IC.note}</button>
   <button class="ia ${HF[k] ? 'on' : ''}" data-act="hf" aria-label="Tandai hafal" title="Tandai sudah hafal">${IC.check}</button>
   <button class="ia ${BM[k] ? 'on' : ''}" data-act="bm" aria-label="Simpan ayat" title="Simpan ayat">${IC.star}</button>
   <button class="ia" data-act="sh" aria-label="Bagikan kartu ayat" title="Bagikan kartu ayat">${IC.share}</button>
   <button class="ia" data-act="cp" aria-label="Salin ayat" title="Salin teks">${IC.copy}</button></div>
  <div class="txt">${words}<span class="end">${arNum(x.n)}</span></div>${wl}
  <div class="hfbar"><button class="btn" data-act="peek">Intip ayat</button><button class="btn tik" data-act="tik">Ulang: <b>0</b>/20</button><button class="btn" data-act="hf2">${HF[k] ? 'Sudah hafal ✔' : 'Tandai hafal'}</button></div>
  <div class="trl">${esc(x.w.map(w => w[2]).join(' '))}</div>
  <div class="tr">${esc(x.t)}</div><div class="ntw">${noteBoxHTML(k)}</div><div class="exw"></div></article>`;
}
async function ayClick(e) {
  const inPage = !!e.target.closest('#pgBody');
  if (inPage) {
    const mw = e.target.closest('.mw');
    if (!mw) return;
    const [n, a] = mw.dataset.k.split(':').map(Number);
    const d = await surah(n), x = d.ay[a - 1];
    showWordAndAyatPop(mw, n, a, x, true);
    return;
  }
  const ay = e.target.closest('.ay'); if (!ay) return;
  const k = ay.dataset.k, [n, a] = k.split(':').map(Number);
  const w = e.target.closest('.w');
  const b = e.target.closest('[data-act]');
  if (!b) {
    if (e.target.closest('.txt') && !(document.body.classList.contains('hafal') && !ay.classList.contains('open'))) {
      const d = await surah(n), x = d.ay[a - 1];
      if (w && w.dataset.i != null) {
        showWordAndAyatPop(w, n, a, x, true);
      } else if (!S.tr) {
        ay.classList.toggle('show-tr');
      }
    }
    return;
  }
  const act = b.dataset.act, d = await surah(n), x = d.ay[a - 1];
  const ex = ay.querySelector('.exw');
  if (act === 'tr') {
    ay.classList.toggle('show-tr');
  } else if (act === 'pl') {
    if (AP.s === n && AP.a === a && !AP.el.paused) { AP.el.pause(); }
    else playAyat(n, a);
  } else if (act === 'nt') {
    openNoteModal(n, a);
  } else if (act === 'sh') {
    openShareModal(n, a, x);
  } else if (act === 'tf' || act === 'sb') {
    const id = act;
    if (ex.dataset.o === id) { ex.innerHTML = ''; ex.dataset.o = ''; return; }
    ex.dataset.o = id;
    ex.innerHTML = act === 'tf'
      ? `<div class="ex"><h4>Tafsir ringkas</h4>${esc(x.ts || 'Tafsir ringkas untuk ayat ini tidak tersedia.')}<div class="src">Sumber: Tafsir Ringkas Kementerian Agama RI</div></div>`
      : `<div class="ex"><h4>Asbabun nuzul (sebab turunnya ayat)</h4>${esc(x.sb)}<div class="src">Sumber: kutipan Tafsir Tahlili Kementerian Agama RI. Riwayat lengkap dan sanadnya bisa dirujuk ke kitab Asbabun Nuzul al-Wahidi dan Lubabun Nuqul as-Suyuthi.</div></div>`;
  } else if (act === 'bm') {
    if (BM[k]) delete BM[k]; else BM[k] = 1; LS.set('bm', BM);
    b.classList.toggle('on', !!BM[k]); toast(BM[k] ? 'Ayat disimpan' : 'Dihapus dari simpanan');
  } else if (act === 'hf' || act === 'hf2') {
    setHafal(k, !HF[k]);
    const on = !!HF[k];
    const i1 = ay.querySelector('[data-act=hf]'); i1.classList.toggle('on', on);
    ay.querySelector('[data-act=hf2]').textContent = on ? 'Sudah hafal ✔' : 'Tandai hafal';
    toast(on ? 'Alhamdulillah, ditandai hafal' : 'Tanda hafal dihapus');
  } else if (act === 'cp') {
    const t = `${x.a}\n\n${x.t}\n(QS. ${META.surah[n - 1].la} ${n}:${a})`;
    try { await navigator.clipboard.writeText(t); toast('Ayat disalin'); } catch (er) { toast('Tidak bisa menyalin di sini'); }
  } else if (act === 'peek') {
    ay.classList.toggle('open'); b.textContent = ay.classList.contains('open') ? 'Tutup ayat' : 'Intip ayat';
  } else if (act === 'tik') {
    const c = b.querySelector('b'); let v = +c.textContent + 1; if (v > 20) v = 0; c.textContent = v;
    if (v === 20) toast('20 kali! Coba baca tanpa melihat');
  }
}
$('rBody').addEventListener('click', ayClick);
$('pgBody').addEventListener('click', ayClick);

function setHafal(k, on) {
  const t = today();
  if (on) { HF[k] = 1; HLOG[t] = (HLOG[t] || 0) + 1; REV[k] = { l: 0, d: addDays(1) }; }
  else { delete HF[k]; delete REV[k]; if (HLOG[t]) HLOG[t]--; }
  LS.set('hafal', HF); LS.set('hlog', HLOG); LS.set('rev', REV);
}

// ---------- audio murottal player ----------
const QARIS = [
  ['Husary_128kbps', 'Al-Husary (Murattal)'],
  ['Husary_Muallim_128kbps', 'Al-Husary (Muallim)'],
  ['Alafasy_128kbps', 'Mishary Alafasy'],
  ['Abdurrahmaan_As-Sudais_192kbps', 'Abdurrahman As-Sudais'],
  ['Minshawy_Murattal_128kbps', 'Al-Minshawi']
];
const LOOPS = [0, 3, 5, 10, -1]; // 0=off, -1=infinite
const SPEEDS = [0.75, 1, 1.25];
const AP = { el: new Audio(), s: 0, a: 0, loopIdx: 0, loopCount: 0, spdIdx: 1 };
AP.el.preload = 'auto';

function initQaris() {
  const opts = QARIS.map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join('');
  $('apQari').innerHTML = opts; $('setQari').innerHTML = opts;
  $('apQari').value = S.qari; $('setQari').value = S.qari;
}
$('apQari').onchange = $('setQari').onchange = e => {
  S.qari = e.target.value; saveS();
  if (AP.s && AP.a && $('apBar').classList.contains('on')) playAyat(AP.s, AP.a);
};
function updateApButtons() {
  $('apPlay').innerHTML = AP.el.paused ? IC.play : IC.pause;
  const lv = LOOPS[AP.loopIdx];
  $('apLoop').textContent = lv === 0 ? 'Ulang: Off' : lv === -1 ? 'Ulang: ∞' : `Ulang: ${AP.loopCount + 1}/${lv}`;
  $('apLoop').classList.toggle('on', lv !== 0);
  $('apSpd').textContent = SPEEDS[AP.spdIdx] + '×';
  highlightPlayingAyat();
}
function highlightPlayingAyat() {
  document.querySelectorAll('#rBody .ay.playing').forEach(el => el.classList.remove('playing'));
  document.querySelectorAll('#rBody .ia.playing-btn').forEach(el => { el.classList.remove('playing-btn'); el.innerHTML = IC.play; });
  document.querySelectorAll('#pgBody .mw.playing').forEach(el => el.classList.remove('playing'));
  if (!AP.s || !AP.a) return;
  const ay = $('a' + AP.s + '-' + AP.a);
  if (ay) {
    ay.classList.add('playing');
    const pb = ay.querySelector('[data-act=pl]');
    if (pb) { pb.classList.add('playing-btn'); pb.innerHTML = AP.el.paused ? IC.play : IC.pause; }
  }
  const mws = document.querySelectorAll(`#pgBody .mw[data-k="${AP.s}:${AP.a}"]`);
  mws.forEach(el => el.classList.add('playing'));
  if ($('pgPlay')) $('pgPlay').classList.toggle('on', !AP.el.paused && mws.length > 0);
}
function playAyat(s, a, keepLoop = false) {
  if (!META) return;
  const m = META.surah[s - 1]; if (!m || a < 1 || a > m.c) return;
  AP.s = s; AP.a = a;
  if (!keepLoop) AP.loopCount = 0;
  const url = `https://everyayah.com/data/${S.qari}/${pad3(s)}${pad3(a)}.mp3`;
  AP.el.src = url;
  AP.el.playbackRate = SPEEDS[AP.spdIdx];
  $('apBar').classList.add('on');
  document.body.classList.add('has-audio');
  $('apTitle').textContent = `${m.la} · Ayat ${a}/${m.c}`;
  $('apSub').textContent = QARIS.find(q => q[0] === S.qari)?.[1] || S.qari;
  $('apProg').style.width = '0%';
  AP.el.play().catch(() => toast('Gagal memutar audio — pastikan perangkat tersambung internet'));
  updateApButtons();
  const ay = $('a' + s + '-' + a);
  if (ay && $('v-read').classList.contains('on')) ay.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
AP.el.addEventListener('play', updateApButtons);
AP.el.addEventListener('pause', updateApButtons);
AP.el.addEventListener('timeupdate', () => {
  if (AP.el.duration) $('apProg').style.width = (AP.el.currentTime / AP.el.duration * 100) + '%';
});
AP.el.addEventListener('ended', () => {
  const lv = LOOPS[AP.loopIdx];
  if (lv === -1 || (lv > 0 && AP.loopCount + 1 < lv)) {
    AP.loopCount++;
    AP.el.currentTime = 0;
    AP.el.play().catch(() => {});
    updateApButtons();
    return;
  }
  const m = META.surah[AP.s - 1];
  if (m && AP.a < m.c) {
    const nextA = AP.a + 1;
    if ($('v-page').classList.contains('on') && IDX && IDX[AP.s - 1]) {
      const nextP = IDX[AP.s - 1][nextA - 1];
      if (nextP && nextP !== curPage) location.hash = 'hal-' + nextP;
    }
    playAyat(AP.s, nextA);
  }
  else { toast('Selesai surah ' + m.la); updateApButtons(); }
});
AP.el.addEventListener('error', () => { $('apSub').textContent = 'Audio tidak dapat dimuat (butuh internet)'; updateApButtons(); });
$('apPlay').onclick = () => { if (!AP.s) return; if (AP.el.paused) AP.el.play().catch(() => {}); else AP.el.pause(); };
$('apPrev').onclick = () => { if (AP.s && AP.a > 1) playAyat(AP.s, AP.a - 1); };
$('apNext').onclick = () => { const m = META && META.surah[AP.s - 1]; if (m && AP.a < m.c) playAyat(AP.s, AP.a + 1); };
$('apSpd').onclick = () => { AP.spdIdx = (AP.spdIdx + 1) % SPEEDS.length; AP.el.playbackRate = SPEEDS[AP.spdIdx]; updateApButtons(); };
$('apLoop').onclick = () => { AP.loopIdx = (AP.loopIdx + 1) % LOOPS.length; AP.loopCount = 0; updateApButtons(); };
$('apClose').onclick = () => { AP.el.pause(); AP.s = 0; AP.a = 0; $('apBar').classList.remove('on'); document.body.classList.remove('has-audio'); highlightPlayingAyat(); };

// ---------- catatan tadabbur ----------
let noteKey = '';
function openNoteModal(n, a) {
  noteKey = n + ':' + a;
  $('noteTtl').textContent = `Catatan · ${META.surah[n - 1].la} ${n}:${a}`;
  $('noteTxt').value = NOTES[noteKey] || '';
  $('noteModal').classList.add('on');
  setTimeout(() => $('noteTxt').focus(), 80);
}
function closeNoteModal() { $('noteModal').classList.remove('on'); }
$('noteModal').onclick = e => { if (e.target.id === 'noteModal') closeNoteModal(); };
$('noteSave').onclick = () => {
  const v = $('noteTxt').value.trim();
  if (v) NOTES[noteKey] = v; else delete NOTES[noteKey];
  LS.set('notes', NOTES);
  refreshAyatNote(noteKey);
  closeNoteModal();
  toast(v ? 'Catatan tadabbur disimpan' : 'Catatan dihapus');
};
$('noteDel').onclick = () => {
  delete NOTES[noteKey]; LS.set('notes', NOTES);
  refreshAyatNote(noteKey);
  closeNoteModal();
  toast('Catatan dihapus');
};
function refreshAyatNote(k) {
  const [n, a] = k.split(':');
  const ay = $('a' + n + '-' + a);
  if (!ay) return;
  const nw = ay.querySelector('.ntw'); if (nw) nw.innerHTML = noteBoxHTML(k);
  const btn = ay.querySelector('.ayh [data-act=nt]'); if (btn) btn.classList.toggle('on', !!NOTES[k]);
}

// ---------- share kartu ayat ----------
let SH = { n: 1, a: 1, ar: '', tr: '', theme: 'emerald' };
async function openShareModal(n, a, x) {
  SH.n = n; SH.a = a; SH.ar = x.a; SH.tr = x.t;
  $('shareModal').classList.add('on');
  await drawShareCard();
}
$('shareModal').onclick = e => { if (e.target.id === 'shareModal') $('shareModal').classList.remove('on'); };
$('shClose').onclick = () => $('shareModal').classList.remove('on');
document.querySelectorAll('#shThemes button').forEach(b => b.onclick = async () => {
  SH.theme = b.dataset.st;
  document.querySelectorAll('#shThemes button').forEach(x => x.classList.toggle('on', x === b));
  await drawShareCard();
});
function wrapLines(ctx, text, maxW) {
  const words = text.split(/\s+/), lines = []; let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}
async function drawShareCard() {
  try { await document.fonts.ready; } catch (e) {}
  const c = $('shCanvas'), ctx = c.getContext('2d'), W = 1080, H = 1080;
  const P = SH.theme === 'sepia'
    ? { bg1: '#fbf5e6', bg2: '#eedfc2', ink: '#2b2114', mut: '#6c583e', gold: '#b4841c', frame: 'rgba(180,132,28,.45)' }
    : SH.theme === 'dark'
    ? { bg1: '#111e1b', bg2: '#070e0c', ink: '#eff5f2', mut: '#9db1ab', gold: '#e2bf62', frame: 'rgba(226,191,98,.38)' }
    : { bg1: '#125950', bg2: '#072a25', ink: '#ffffff', mut: '#cfe3dd', gold: '#e8c76c', frame: 'rgba(232,199,108,.42)' };
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, P.bg1); g.addColorStop(1, P.bg2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // Subtle corner ornament rings
  ctx.strokeStyle = P.frame; ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, W - 84, H - 84);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(56, 56, W - 112, H - 112);

  // Header badge
  ctx.fillStyle = P.gold;
  ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦  AL-QUR\'AN PREMIUM  ✦', W / 2, 126);

  // Arabic text sizing
  const arLen = SH.ar.length;
  const arSize = arLen > 260 ? 40 : arLen > 160 ? 48 : arLen > 80 ? 56 : 64;
  ctx.font = `400 ${arSize}px "UthmanicHafs", "Scheherazade New", serif`;
  ctx.direction = 'rtl';
  const arLines = wrapLines(ctx, SH.ar + ' ﴿' + arNum(SH.a) + '﴾', W - 180).slice(0, 8);
  const trSize = SH.tr.length > 260 ? 25 : 29;
  ctx.direction = 'ltr';
  ctx.font = `500 ${trSize}px "Plus Jakarta Sans", sans-serif`;
  const trLines = wrapLines(ctx, '“' + SH.tr + '”', W - 190).slice(0, 7);

  const arLH = arSize * 1.65, trLH = trSize * 1.5;
  const totalH = arLines.length * arLH + 44 + trLines.length * trLH;
  let y = Math.max(210, (H - totalH) / 2 + arSize * 0.6);

  ctx.fillStyle = P.ink;
  ctx.direction = 'rtl';
  ctx.font = `400 ${arSize}px "UthmanicHafs", "Scheherazade New", serif`;
  for (const ln of arLines) { ctx.fillText(ln, W / 2, y); y += arLH; }

  // Gold divider
  ctx.strokeStyle = P.gold; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(W / 2 - 90, y - 16); ctx.lineTo(W / 2 + 90, y - 16); ctx.stroke();
  y += 28;

  // Translation
  ctx.direction = 'ltr';
  ctx.fillStyle = P.mut;
  ctx.font = `500 ${trSize}px "Plus Jakarta Sans", sans-serif`;
  for (const ln of trLines) { ctx.fillText(ln, W / 2, y); y += trLH; }

  // Footer
  const sName = META.surah[SH.n - 1].la;
  ctx.fillStyle = P.gold;
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`QS. ${sName} (${SH.n}) : ${SH.a}`, W / 2, H - 98);

  $('shPrev').src = c.toDataURL('image/png');
}
$('shDown').onclick = () => {
  const a = document.createElement('a');
  a.download = `QS-${META.surah[SH.n - 1].la}-${SH.n}-${SH.a}.png`;
  a.href = $('shCanvas').toDataURL('image/png');
  a.click();
  toast('Kartu ayat disimpan (PNG)');
};
$('shCopy').onclick = async () => {
  const t = `${SH.ar}\n\n"${SH.tr}"\n— QS. ${META.surah[SH.n - 1].la} ${SH.n}:${SH.a}`;
  try { await navigator.clipboard.writeText(t); toast('Teks ayat disalin'); } catch (e) { toast('Gagal menyalin'); }
};

// ---------- auto-scroll ----------
let asTimer = null;
function stopAutoScroll() {
  if (asTimer) { clearInterval(asTimer); asTimer = null; }
  $('cScroll').classList.remove('on');
  $('asBar').classList.remove('on');
}
function startAutoScroll() {
  stopAutoScroll();
  $('cScroll').classList.add('on');
  $('asBar').classList.add('on');
  const spd = +$('asSpd').value || 2;
  $('asVal').textContent = spd + '×';
  asTimer = setInterval(() => {
    window.scrollBy(0, spd * 0.65);
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) stopAutoScroll();
  }, 30);
}
$('cScroll').onclick = () => { if (asTimer) stopAutoScroll(); else startAutoScroll(); };
$('asSpd').oninput = () => { if (asTimer) startAutoScroll(); else $('asVal').textContent = $('asSpd').value + '×'; };
$('asStop').onclick = stopAutoScroll;

// ---------- word & ayat Indonesian translation popup + scroll tracking ----------
let popEl = null;
async function showWordAndAyatPop(el, n, a, x, hasWord) {
  hidePop();
  const r = el.getBoundingClientRect();
  popEl = document.createElement('div'); popEl.className = 'pop';
  let body = '';
  const wi = hasWord && el.dataset && el.dataset.i != null ? +el.dataset.i : -1;
  const wd = wi >= 0 && x.w && x.w[wi] ? x.w[wi] : null;
  let rootKey = '', rootObj = null;
  if (wd) {
    const ar = wd[0] || (el.querySelector('.x') || el.firstChild).textContent;
    const l = wd[2] || '';
    const g = wd[1] || '';
    const m = wd[3] || null; // [root, lemma, jenis, detail]
    let morphHTML = '';
    if (m && (m[0] || m[1] || m[2] || m[3])) {
      rootKey = m[0] || '';
      let derivHTML = '';
      if (rootKey) {
        try {
          const allR = await rootsData();
          rootObj = allR[rootKey] || null;
          if (rootObj && rootObj.d && rootObj.d.length) {
            const top6 = rootObj.d.slice(0, 6);
            derivHTML = `<div class="pop-deriv">
              <span class="pop-mlbl">Bentuk kata dari akar ini di Al-Qur'an (${rootObj.d.length} bentuk · ${rootObj.c}×):</span>
              <div class="pop-dlist">${top6.map(it => `<a class="pop-dpill" href="#surah-${it[4].replace(':', '-')}" title="${esc(it[2])} · muncul ${it[3]}× (contoh QS. ${it[4]})"><span class="ar">${esc(it[0])}</span><span>${esc(it[1])}</span><span style="opacity:.65">${it[3]}×</span></a>`).join('')}</div>
              ${rootObj.d.length > 6 ? `<button class="pop-dmore" id="popMoreRoot" type="button">Lihat semua ${rootObj.d.length} bentuk turunan →</button>` : ''}
            </div>`;
          }
        } catch (e) {}
      }
      morphHTML = `<div class="pop-morph">
        ${(m[0] || m[1]) ? `<div class="pop-mrow">
          ${m[0] ? `<span><span class="pop-mlbl">Akar kata: </span><span class="pop-mar">${esc(m[0])}</span></span>` : ''}
          ${m[1] ? `<span><span class="pop-mlbl">Kata dasar: </span><span class="pop-mar">${esc(m[1])}</span></span>` : ''}
        </div>` : ''}
        ${m[2] ? `<div><span class="pop-mlbl">Jenis: </span><span class="pop-mtag">${esc(m[2])}</span></div>` : ''}
        ${m[3] ? `<div><span class="pop-mlbl">Bentuk / I'rab: </span><span>${esc(m[3])}</span></div>` : ''}
        ${derivHTML}
      </div>`;
    }
    body += `<div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:2px"><b style="margin:0;font-size:26px">${esc(ar)}</b><i style="font-size:12.5px;opacity:.8">${esc(l)}</i></div>
      <div style="font-size:15.5px;font-weight:700;color:#f3dc9c;margin-bottom:4px">${esc(g)}</div>
      ${morphHTML}
      <div style="border-top:1px solid rgba(255,255,255,.16);padding-top:8px;font-size:12.5px;opacity:.92;line-height:1.45"><span style="opacity:.7;font-weight:700">QS. ${esc(META.surah[n - 1].la)} ${n}:${a} — </span>${esc(x.t)}</div>`;
  } else {
    body += `<div style="font-size:12px;font-weight:700;opacity:.75;margin-bottom:4px">QS. ${esc(META.surah[n - 1].la)} ${n}:${a}</div><div style="line-height:1.5">${esc(x.t)}</div>`;
  }
  popEl.innerHTML = body;
  document.body.appendChild(popEl);
  popEl.querySelectorAll('.pop-dpill').forEach(aEl => aEl.addEventListener('click', () => hidePop()));
  const moreBtn = popEl.querySelector('#popMoreRoot');
  if (moreBtn && rootObj) moreBtn.onclick = () => { hidePop(); openRootModal(rootKey, rootObj); };
  const pw = popEl.offsetWidth, ph = popEl.offsetHeight;
  popEl.style.left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2)) + 'px';
  popEl.style.top = (r.bottom + 8 + ph > innerHeight - 76 ? Math.max(64, r.top - ph - 8) : r.bottom + 8) + 'px';
  el.classList.add('pk'); popEl._w = el;
}
function openRootModal(rootKey, rootObj) {
  $('rootTtl').innerHTML = `Akar Kata <span class="ar" style="font-size:26px;color:var(--pri2);margin-inline-start:6px">${esc(rootKey)}</span>`;
  $('rootSub').textContent = `Ditemukan dalam ${rootObj.d.length} bentuk kata berbeda dengan total ${rootObj.c}× kemunculan di Al-Qur'an. Ketuk kata mana saja untuk membuka contoh ayatnya.`;
  $('rootList').innerHTML = rootObj.d.map(it => {
    const [s, a] = it[4].split(':');
    const sn = META && META.surah[+s - 1] ? META.surah[+s - 1].la : 'Surah ' + s;
    return `<a class="root-row" href="#surah-${s}-${a}"><div class="ar">${esc(it[0])}</div><div><b>${esc(it[1] || '-')}</b><small>${esc(it[2])} · contoh QS. ${esc(sn)} ${it[4]}</small></div><span class="ayn">${it[3]}×</span></a>`;
  }).join('');
  $('rootList').querySelectorAll('a').forEach(aEl => aEl.onclick = () => $('rootModal').classList.remove('on'));
  $('rootModal').classList.add('on');
}
$('rootClose').onclick = () => $('rootModal').classList.remove('on');
$('rootModal').onclick = e => { if (e.target.id === 'rootModal') $('rootModal').classList.remove('on'); };
function hidePop() { if (popEl) { popEl._w.classList.remove('pk'); popEl.remove(); popEl = null; } }
document.addEventListener('click', e => { if (popEl && !e.target.closest('.w') && !e.target.closest('.mw') && !e.target.closest('.pop')) hidePop(); }, true);
addEventListener('scroll', () => { hidePop(); clearTimeout(route.st); route.st = setTimeout(trackRead, 400); }, { passive: true });
function trackRead() {
  if (!$('v-read').classList.contains('on')) return;
  for (const el of document.querySelectorAll('#rBody .ay')) {
    if (el.getBoundingClientRect().bottom > 80) { const [n, a] = el.dataset.k.split(':').map(Number); saveLast(n, a); break; }
  }
}
function saveLast(n, a, p = 0) { LAST = { n, a, p: p || 0 }; LS.set('last', LAST); }
$('pPrev').onclick = () => location.hash = 'surah-' + (curSurah - 1);
$('pNext').onclick = () => location.hash = 'surah-' + (curSurah + 1);
$('cWbw').onclick = () => { S.wbw = !S.wbw; saveS(); };
$('cLat').onclick = () => { S.lat = !S.lat; saveS(); };
$('cTr').onclick = () => { S.tr = !S.tr; saveS(); if (S.tr) document.querySelectorAll('.ay.show-tr').forEach(x => x.classList.remove('show-tr')); };
$('cTj').onclick = $('cTj2').onclick = () => { S.tj = !S.tj; saveS(); rerender(); toast(S.tj ? 'Warna tajwid aktif' : 'Warna tajwid dimatikan'); };
function rerender() { curSurah = 0; curPage = 0; route(); }
$('cAr').onclick = () => { S.arab = !S.arab; saveS(); toast(S.arab ? 'Tampilan Arab saja' : 'Tampilan lengkap dengan terjemah'); };
$('cHaf').onclick = () => { const on = document.body.classList.toggle('hafal'); $('cHaf').classList.toggle('on', on);
  document.querySelectorAll('.ay.open').forEach(x => x.classList.remove('open'));
  toast(on ? 'Mode hafalan: ayat ditutup, ketuk "Intip" untuk melihat' : 'Mode hafalan dimatikan'); };
$('setBtn').onclick = () => $('sheet').classList.add('on');
$('sheetX').onclick = () => $('sheet').classList.remove('on');
$('sheet').onclick = e => { if (e.target.id === 'sheet') $('sheet').classList.remove('on'); };
document.querySelectorAll('.sw[data-k]').forEach(b => b.onclick = () => { S[b.dataset.k] = !S[b.dataset.k]; saveS(); if (b.dataset.k === 'tj') rerender(); });
$('fsM').onclick = () => { S.fs = Math.max(22, S.fs - 2); saveS(); };
$('fsP').onclick = () => { S.fs = Math.min(48, S.fs + 2); saveS(); };

// ---------- jadwal sholat, GPS, kiblat & notifikasi ----------
const CITIES = [
 ['Jakarta',-6.2088,106.8456,'Asia/Jakarta'],['Bandung',-6.9175,107.6191,'Asia/Jakarta'],['Bogor',-6.5950,106.8166,'Asia/Jakarta'],['Bekasi',-6.2383,106.9756,'Asia/Jakarta'],['Depok',-6.4025,106.7942,'Asia/Jakarta'],['Tangerang',-6.1783,106.6319,'Asia/Jakarta'],['Serang',-6.1200,106.1503,'Asia/Jakarta'],['Cirebon',-6.7320,108.5523,'Asia/Jakarta'],['Tasikmalaya',-7.3274,108.2207,'Asia/Jakarta'],['Semarang',-6.9667,110.4167,'Asia/Jakarta'],['Solo (Surakarta)',-7.5755,110.8243,'Asia/Jakarta'],['Yogyakarta',-7.7956,110.3695,'Asia/Jakarta'],['Purwokerto',-7.4245,109.2302,'Asia/Jakarta'],['Surabaya',-7.2575,112.7521,'Asia/Jakarta'],['Malang',-7.9666,112.6326,'Asia/Jakarta'],['Kediri',-7.8480,112.0178,'Asia/Jakarta'],['Jember',-8.1724,113.7004,'Asia/Jakarta'],['Banda Aceh',5.5483,95.3238,'Asia/Jakarta'],['Medan',3.5952,98.6722,'Asia/Jakarta'],['Padang',-0.9471,100.4172,'Asia/Jakarta'],['Pekanbaru',0.5071,101.4478,'Asia/Jakarta'],['Batam',1.0456,104.0305,'Asia/Jakarta'],['Tanjung Pinang',0.9186,104.4554,'Asia/Jakarta'],['Jambi',-1.6101,103.6131,'Asia/Jakarta'],['Palembang',-2.9761,104.7754,'Asia/Jakarta'],['Bengkulu',-3.7928,102.2608,'Asia/Jakarta'],['Bandar Lampung',-5.3971,105.2668,'Asia/Jakarta'],['Pangkal Pinang',-2.1316,106.1169,'Asia/Jakarta'],['Pontianak',-0.0263,109.3425,'Asia/Jakarta'],['Palangka Raya',-2.2161,113.9135,'Asia/Jakarta'],
 ['Denpasar',-8.6705,115.2126,'Asia/Makassar'],['Mataram',-8.5833,116.1167,'Asia/Makassar'],['Kupang',-10.1772,123.6070,'Asia/Makassar'],['Banjarmasin',-3.3186,114.5944,'Asia/Makassar'],['Balikpapan',-1.2379,116.8529,'Asia/Makassar'],['Samarinda',-0.5022,117.1536,'Asia/Makassar'],['Makassar',-5.1477,119.4327,'Asia/Makassar'],['Palu',-0.8917,119.8707,'Asia/Makassar'],['Kendari',-3.9985,122.5130,'Asia/Makassar'],['Manado',1.4748,124.8421,'Asia/Makassar'],['Gorontalo',0.5435,123.0568,'Asia/Makassar'],
 ['Ambon',-3.6954,128.1814,'Asia/Jayapura'],['Ternate',0.7893,127.3619,'Asia/Jayapura'],['Sorong',-0.8762,131.2558,'Asia/Jayapura'],['Jayapura',-2.5337,140.7181,'Asia/Jayapura'],
 ['Singapura',1.3521,103.8198,'Asia/Singapore'],['Kuala Lumpur',3.1390,101.6869,'Asia/Kuala_Lumpur'],['Johor Bahru',1.4927,103.7414,'Asia/Kuala_Lumpur'],['Bandar Seri Begawan',4.9031,114.9398,'Asia/Brunei'],['Makkah',21.4225,39.8262,'Asia/Riyadh'],['Madinah',24.4672,39.6111,'Asia/Riyadh']
];
const PN = [['imsak','Imsak'],['fajr','Subuh'],['dhuhr','Dzuhur'],['asr','Ashar'],['maghrib','Maghrib'],['isha','Isya']];
const HERO_PN = [['fajr','Subuh'],['dhuhr','Dzuhur'],['asr','Ashar'],['maghrib','Maghrib'],['isha','Isya']];

function loc() {
  if (S.man) return { name: S.man.label || ('GPS ' + S.man.lat.toFixed(2) + ', ' + S.man.lng.toFixed(2)), lat: S.man.lat, lng: S.man.lng, tz: S.man.tz };
  const c = CITIES.find(c => c[0] === S.city) || CITIES[0]; return { name: c[0], lat: c[1], lng: c[2], tz: c[3] };
}
const ymdIn = (tz, d = new Date()) => { const p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d); return p.split('-').map(Number); };
function times(L, y, m, d) {
  if (!window.adhan) return null;
  const p = adhan.CalculationMethod.Other(); p.fajrAngle = 20; p.ishaAngle = 18; p.madhab = adhan.Madhab.Shafi;
  p.adjustments = { fajr: 2, sunrise: -2, dhuhr: 2, asr: 2, maghrib: 2, isha: 2 };
  const t = new adhan.PrayerTimes(new adhan.Coordinates(L.lat, L.lng), new Date(y, m - 1, d), p);
  const sun = new adhan.SunnahTimes(t);
  return { imsak: new Date(t.fajr - 600000), fajr: t.fajr, sunrise: t.sunrise, dhuhr: t.dhuhr, asr: t.asr, maghrib: t.maghrib, isha: t.isha, middle: sun.middleOfTheNight, third: sun.lastThirdOfTheNight };
}
const hm = (d, tz) => new Intl.DateTimeFormat('id-ID', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(d).replace('.', ':');
function nextPrayer(L) {
  const [y, m, d] = ymdIn(L.tz); const t = times(L, y, m, d); if (!t) return null; const now = Date.now();
  for (const [k, n] of PN) if (k !== 'imsak' && k !== 'sunrise' && t[k] > now) return { k, n, at: t[k], t };
  const tm = times(L, ...ymdIn(L.tz, new Date(now + 86400000))); return { k: 'fajr', n: 'Subuh', at: tm.fajr, t, tomorrow: true };
}
function cdTextLive(ms) {
  if (ms < 0) ms = 0;
  const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}
function kaabaDistKm(lat, lng) {
  const R = 6371, dLat = (21.4225 - lat) * Math.PI / 180, dLng = (39.8262 - lng) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat * Math.PI / 180) * Math.cos(21.4225 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
let qiblaHeading = 0, compassLive = false;
function renderQibla(L) {
  if (!window.adhan) return;
  const deg = adhan.Qibla(new adhan.Coordinates(L.lat, L.lng));
  const dist = kaabaDistKm(L.lat, L.lng);
  const dirs = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
  const dirName = dirs[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
  $('qDeg').textContent = deg.toFixed(1) + '° ' + dirName;
  const diff = ((deg - qiblaHeading + 540) % 360) - 180;
  const aligned = compassLive && Math.abs(diff) <= 5;
  $('qInfo').textContent = compassLive
    ? `Arah hadap HP ${qiblaHeading.toFixed(0)}° · ±${dist.toLocaleString('id-ID')} km ke Ka'bah`
    : `Dari Utara searah jarum jam · ±${dist.toLocaleString('id-ID')} km ke Ka'bah`;
  const st = $('qStatus');
  if (st) {
    st.textContent = !compassLive
      ? "Jarum emas + ikon Ka'bah menunjuk kiblat. Aktifkan kompas untuk panduan langsung."
      : aligned
        ? '✓ Sudah menghadap kiblat'
        : `Putar HP ke ${diff > 0 ? 'kanan' : 'kiri'} ${Math.abs(diff).toFixed(0)}° lagi sampai ikon Ka'bah di penanda atas`;
    st.classList.toggle('ok', aligned);
  }
  if (!$('qDial')) {
    let ticks = '';
    for (let a = 0; a < 360; a += 15) {
      const card = a % 90 === 0, r1 = card ? 47 : 51;
      const x1 = 60 + r1 * Math.sin(a * Math.PI / 180), y1 = 60 - r1 * Math.cos(a * Math.PI / 180);
      const x2 = 60 + 55 * Math.sin(a * Math.PI / 180), y2 = 60 - 55 * Math.cos(a * Math.PI / 180);
      ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--mut)" stroke-width="${card ? 2.2 : 1}" opacity="${card ? .9 : .45}"/>`;
    }
    const lab = (t, a, r, size, fill, weight) => {
      const x = 60 + r * Math.sin(a * Math.PI / 180), y = 60 - r * Math.cos(a * Math.PI / 180);
      return `<text x="${x.toFixed(1)}" y="${(y + size * .36).toFixed(1)}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${fill}">${t}</text>`;
    };
    $('qCompass').innerHTML = `<svg viewBox="0 0 120 120" role="img" aria-label="Kompas arah kiblat">
      <circle cx="60" cy="60" r="57" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/>
      <g id="qDial">${ticks}
        ${lab('U', 0, 40, 13, '#c0392b', 900)}${lab('TL', 45, 40, 7.5, 'var(--mut)', 700)}
        ${lab('T', 90, 40, 11, 'var(--ink)', 800)}${lab('TG', 135, 40, 7.5, 'var(--mut)', 700)}
        ${lab('S', 180, 40, 11, 'var(--ink)', 800)}${lab('BD', 225, 40, 7.5, 'var(--mut)', 700)}
        ${lab('B', 270, 40, 11, 'var(--ink)', 800)}${lab('BL', 315, 40, 7.5, 'var(--mut)', 700)}
        <g id="qNeedle">
          <polygon points="60,13 51,62 60,54 69,62" fill="var(--gold)" stroke="#8d6510" stroke-width="1.2"/>
          <polygon points="60,104 54,62 60,69 66,62" fill="var(--mut)" opacity=".4"/>
          <rect x="52.5" y="15" width="15" height="15" rx="2.5" fill="#1d1606" stroke="var(--gold)" stroke-width="2"/>
          <rect x="52.5" y="20" width="15" height="3.4" fill="var(--gold)"/>
        </g>
      </g>
      <polygon points="60,0 53,-1 67,-1" fill="var(--pri2)"/>
      <polygon points="60,9 54,1 66,1" fill="var(--pri2)"/>
      <circle cx="60" cy="60" r="6" fill="var(--pri)" stroke="var(--card)" stroke-width="2"/>
    </svg>`;
  }
  $('qDial').setAttribute('transform', `rotate(${(-qiblaHeading).toFixed(1)} 60 60)`);
  $('qNeedle').setAttribute('transform', `rotate(${deg.toFixed(1)} 60 60)`);
}
$('qLiveBtn').onclick = async () => {
  if (compassLive) {
    compassLive = false; qiblaHeading = 0; $('qLiveBtn').textContent = 'Aktifkan Kompas HP';
    renderQibla(loc()); return;
  }
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    try { const res = await DeviceOrientationEvent.requestPermission(); if (res !== 'granted') { toast('Izin sensor kompas ditolak'); return; } }
    catch (e) { toast('Sensor kompas tidak tersedia'); return; }
  }
  compassLive = true; $('qLiveBtn').textContent = 'Kompas aktif (ketuk matikan)';
  toast('Arahkan HP mendatar untuk kalibrasi kompas');
};
addEventListener('deviceorientation', e => {
  if (!compassLive) return;
  const h = e.webkitCompassHeading != null ? e.webkitCompassHeading : (e.alpha != null ? 360 - e.alpha : null);
  if (h != null) { qiblaHeading = h; renderQibla(loc()); }
});

// GPS detection
$('gpsBtn').onclick = () => {
  if (!navigator.geolocation) { toast('Browser tidak mendukung GPS'); return; }
  toast('Mendeteksi lokasi GPS…');
  navigator.geolocation.getCurrentPosition(pos => {
    const lat = pos.coords.latitude, lng = pos.coords.longitude;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta';
    S.man = { lat, lng, tz, label: `GPS (${lat.toFixed(2)}, ${lng.toFixed(2)})` };
    saveS(); fillCity(); renderSholat();
    toast('Lokasi GPS berhasil diterapkan'); pushSyncLoc();
    // Ubah koordinat menjadi nama daerah (kelurahan, kecamatan, kota)
    // lewat OpenStreetMap Nominatim; gagal/offline label tetap koordinat.
    fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=14&accept-language=id&lat=' + lat + '&lon=' + lng)
      .then(r => r.ok ? r.json() : null)
      .then(j => {
        const a = j && j.address; if (!a) return;
        const kel = a.village || a.suburb || a.neighbourhood || a.hamlet || '';
        const kec = a.city_district || a.district || a.municipality || a.county || '';
        const kota = a.city || a.town || a.regency || '';
        const nama = [kel, kec, kota].filter((x, i, arr) => x && arr.indexOf(x) === i).join(', ');
        if (!nama || !S.man || S.man.lat !== lat || S.man.lng !== lng) return;
        S.man.label = nama; saveS(); fillCity(); renderSholat(); pushSyncLoc();
        toast('Lokasi: ' + nama);
      }).catch(() => {});
  }, () => toast('Gagal mendeteksi GPS — periksa izin lokasi browser'), { enableHighAccuracy: true, timeout: 10000 });
};

// Prayer Notification & gentle chime
function playChime() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ctx = new AC();
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.25);
      g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.25 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.25 + 0.9);
      o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime + i * 0.25); o.stop(ctx.currentTime + i * 0.25 + 0.95);
    });
  } catch (e) {}
}
let lastNotifKey = '';
const PUSH_WORKER_URL = 'https://quran-push.mas-bagusstwn.workers.dev';
const VAPID_PUBLIC_KEY = 'BHaOWxpO2TksqWfFFrogA32ct3c1VyVeez2v6YXJvbY7IkRVYmM3WpTL1aDAA0SbE6rigJFdoJ8iUP_-55NCQK0';
function urlB64ToUint8(s) {
  const pad = '='.repeat((4 - s.length % 4) % 4);
  const bin = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}
function pushAccessKey(ask) {
  let k = localStorage.getItem('qp-push-key') || '';
  if (!k && ask) {
    k = (prompt('Masukkan kunci akses notifikasi:') || '').trim();
    if (k) localStorage.setItem('qp-push-key', k);
  }
  return k;
}
function pushAutoLabel() {
  const ua = navigator.userAgent || '';
  let alat = 'Perangkat';
  if (/iPhone/.test(ua)) alat = 'iPhone';
  else if (/iPad/.test(ua)) alat = 'iPad';
  else if (/Android/.test(ua)) alat = /Mobile/.test(ua) ? 'HP Android' : 'Tablet Android';
  else if (/Macintosh|Mac OS/.test(ua)) alat = 'Mac';
  else if (/Windows/.test(ua)) alat = 'Laptop Windows';
  else if (/Linux/.test(ua)) alat = 'Komputer Linux';
  let browser = '';
  if (/Edg\//.test(ua)) browser = 'Edge';
  else if (/OPR\//.test(ua)) browser = 'Opera';
  else if (/Chrome\//.test(ua)) browser = 'Chrome';
  else if (/Firefox\//.test(ua)) browser = 'Firefox';
  else if (/Safari\//.test(ua)) browser = 'Safari';
  return browser ? alat + ' ' + browser : alat;
}
function pushDeviceLabel(quiet) {
  const lama = localStorage.getItem('qp-push-label') || '';
  if (quiet) return lama || pushAutoLabel();
  const nama = (prompt('Nama perangkat ini (kosongkan untuk nama otomatis):', lama || pushAutoLabel()) || '').trim().slice(0, 40);
  const pakai = nama || lama || pushAutoLabel();
  localStorage.setItem('qp-push-label', pakai);
  return pakai;
}
async function pushSubscribe(quiet) {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) return false;
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8(VAPID_PUBLIC_KEY) });
  const L = loc();
  // Urutan prompt dibuat eksplisit: kunci akses dulu, baru nama perangkat.
  let key = pushAccessKey(!quiet);
  const label = pushDeviceLabel(quiet);
  const kirim = k => fetch(PUSH_WORKER_URL + '/subscribe', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Access-Key': k },
    body: JSON.stringify({ sub: sub.toJSON(), label: label, loc: { name: L.name, lat: L.lat, lng: L.lng, tz: L.tz }, puasa: { date: today(), on: puasaTampil() } })
  });
  let res = await kirim(key);
  if (res.status === 401 && !quiet) {
    // Kunci tersimpan mungkin kunci lama: minta sekali lagi di kesempatan
    // yang sama, tanpa perlu mematikan-menyalakan sakelar.
    localStorage.removeItem('qp-push-key');
    key = pushAccessKey(true);
    if (key) res = await kirim(key);
  }
  if (res.status === 401) { localStorage.removeItem('qp-push-key'); throw new Error('kunci'); }
  return res.ok;
}
async function pushUnsubscribe() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
  const reg = await navigator.serviceWorker.ready;
  const sub = await reg.pushManager.getSubscription();
  if (!sub) return;
  await fetch(PUSH_WORKER_URL + '/unsubscribe', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Access-Key': pushAccessKey(false) },
    body: JSON.stringify({ endpoint: sub.endpoint })
  }).catch(() => {});
  await sub.unsubscribe().catch(() => {});
}
function pushSyncLoc() { if (S.notif && localStorage.getItem('qp-push-key')) pushSubscribe(true).catch(() => {}); }
$('notifSw').onclick = async () => {
  if (!S.notif) {
    if ('Notification' in window && Notification.permission !== 'granted') {
      const p = await Notification.requestPermission();
      if (p !== 'granted') { toast('Izin notifikasi ditolak browser'); return; }
    }
    S.notif = true; saveS(); playChime();
    try {
      const ok = await pushSubscribe();
      toast(ok ? 'Pengingat waktu sholat aktif, termasuk saat aplikasi tertutup' : 'Pengingat aktif saat aplikasi dibuka');
    } catch (e) { toast(e && e.message === 'kunci' ? 'Kunci akses salah, pengingat hanya saat aplikasi dibuka' : 'Pengingat aktif saat aplikasi dibuka'); }
  } else {
    S.notif = false; saveS();
    pushUnsubscribe().catch(() => {});
    toast('Pengingat waktu sholat dimatikan');
  }
};

pushSyncLoc();
document.addEventListener('visibilitychange', () => { if (!document.hidden) pushSyncLoc(); });
function fillCity() {
  $('city').innerHTML = (S.man ? `<option value="__man">${esc(S.man.label || 'Koordinat pilihan')}</option>` : '') + CITIES.map(c => `<option ${!S.man && c[0] === S.city ? 'selected' : ''}>${esc(c[0])}</option>`).join('');
  if (S.man) $('city').value = '__man';
}
$('city').onchange = e => { if (e.target.value === '__man') return; S.city = e.target.value; S.man = null; saveS(); fillCity(); renderSholat(); pushSyncLoc(); };
$('manBtn').onclick = () => { const on = $('manForm').classList.toggle('on'); $('manBtn').classList.toggle('aktif', on); $('manBtn').setAttribute('aria-expanded', on); };
$('manForm').onsubmit = e => { e.preventDefault(); const lat = parseFloat($('mLat').value.replace(',', '.')), lng = parseFloat($('mLng').value.replace(',', '.'));
  if (!(Math.abs(lat) <= 90 && Math.abs(lng) <= 180)) { toast('Koordinat tidak valid'); return; }
  S.man = { lat, lng, tz: $('mTz').value, label: `Koordinat ${lat.toFixed(2)}, ${lng.toFixed(2)}` }; saveS(); fillCity(); $('manForm').classList.remove('on'); $('manBtn').classList.remove('aktif'); $('manBtn').setAttribute('aria-expanded', 'false'); renderSholat(); pushSyncLoc(); };

function renderSholat() {
  const L = loc(); const [y, m, d] = ymdIn(L.tz); const t = times(L, y, m, d);
  if (!t) { $('pList').innerHTML = '<p class="mut">Modul jadwal sholat gagal dimuat.</p>'; return; }
  const nx = nextPrayer(L);
  $('pDate').textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(y, m - 1, d)) + ' · ' + hijri(new Date(y, m - 1, d, 12)) + ' · ' + L.name;
  $('pList').innerHTML = PN.map(([k, n]) => `<div class="pti ${nx && nx.k === k ? 'now' : ''}"><div>${n}${nx && nx.k === k ? `<small id="shCd">${cdTextLive(nx.at - Date.now())} lagi${nx.tomorrow ? ' (besok)' : ''}</small>` : ''}</div><b>${hm(nx && nx.tomorrow && nx.k === k ? nx.at : t[k], L.tz)}</b></div>`).join('');
  renderSun(L);
  renderPuasa(L, t);
  renderQibla(L);
  const days = new Date(y, m, 0).getDate(); let rows = '<tr><th>Tgl</th>' + PN.map(p => `<th>${p[1]}</th>`).join('') + '</tr>';
  for (let i = 1; i <= days; i++) { const tt = times(L, y, m, i); rows += `<tr class="${i === d ? 'td0' : ''}"><td>${i}</td>${PN.map(([k]) => `<td>${hm(tt[k], L.tz)}</td>`).join('')}</tr>`; }
  $('mTable').innerHTML = rows;
}


function puasaAlasan(tgl) {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric' }).formatToParts(tgl || new Date());
    const d = Number(parts.find(x => x.type === 'day').value);
    const m = Number(parts.find(x => x.type === 'month').value);
    if (m === 9) return 'Puasa Ramadan (Wajib)';
    if (d >= 13 && d <= 15) return 'Puasa Sunnah - Ayyamul Bidh';
  } catch (e) {}
  const wd = (tgl || new Date()).getDay();
  if (wd === 1 || wd === 4) return 'Puasa Sunnah - Senin Kamis';
  return '';
}
function puasaHariIniOtomatis() { return !!puasaAlasan(); }
function puasaTampil() {
  const key = 'qp-puasa-' + today();
  const manual = localStorage.getItem(key);
  if (manual === 'show') return true;
  if (manual === 'hide') return false;
  return puasaHariIniOtomatis();
}
if ($('puShow')) $('puShow').onclick = () => { localStorage.setItem('qp-puasa-' + today(), 'show'); $('puasaCard').style.display = ''; $('puShowRow').style.display = 'none'; renderSholat(); pushSyncLoc(); };
if ($('puHide')) $('puHide').onclick = () => { localStorage.setItem('qp-puasa-' + today(), 'hide'); $('puasaCard').style.display = 'none'; $('puShowRow').style.display = ''; pushSyncLoc(); };
function renderPuasa(L, t) {
  if (!$('puasaCard')) return;
  const besok = new Date(Date.now() + 86400000);
  const alasanBesok = puasaAlasan(besok);
  const malamMenujuBesok = Date.now() >= t.maghrib && !!alasanBesok;
  const tampil = puasaTampil() || malamMenujuBesok;
  $('puasaCard').style.display = tampil ? '' : 'none';
  if ($('puShowRow')) $('puShowRow').style.display = tampil ? 'none' : '';
  if (!tampil) return;
  const now = Date.now();
  let tt = t, alasan = puasaAlasan(), tglInfo = new Date();
  if (malamMenujuBesok) {
    const [by, bm, bd] = ymdIn(L.tz, besok);
    tt = times(L, by, bm, bd) || t; alasan = alasanBesok; tglInfo = besok;
  }
  const imsak = new Date(tt.fajr.getTime() - 600000);
  $('puImsak').textContent = hm(imsak, L.tz);
  $('puSubuh').textContent = hm(tt.fajr, L.tz);
  $('puBuka').textContent = hm(tt.maghrib, L.tz);
  $('puInfo').textContent = L.name + ' · ' + hijri(tglInfo) + (malamMenujuBesok ? ' (besok)' : '') + (alasan ? ' · ' + alasan : '');
  let st;
  if (malamMenujuBesok) st = 'Sudah waktu buka · imsak besok ' + cdTextLive(imsak - now) + ' lagi';
  else if (now < imsak) st = 'Masih waktu sahur · imsak ' + cdTextLive(imsak - now) + ' lagi';
  else if (now < t.maghrib) st = 'Sedang puasa · buka ' + cdTextLive(t.maghrib - now) + ' lagi';
  else st = 'Sudah waktu buka · selamat berbuka puasa';
  $('puStatus').textContent = st;
  const tujuan = malamMenujuBesok || now < imsak ? 'puRowImsak' : now < t.fajr ? 'puRowSubuh' : now < t.maghrib ? 'puRowBuka' : '';
  ['puRowImsak','puRowSubuh','puRowBuka'].forEach(id => { if ($(id)) $(id).classList.toggle('pu-next', id === tujuan); });
}
// Pilihan tanggal kartu Waktu Malam (default hari ini di zona lokasi)
let sunDateTouched = false;
function sunYmd(L) {
  const v = $('sunDate') && $('sunDate').value;
  if (sunDateTouched && /^\d{4}-\d{2}-\d{2}$/.test(v || '')) return v.split('-').map(Number);
  return ymdIn(L.tz);
}
function renderSun(L) {
  const [y, m, d] = sunYmd(L);
  const inp = $('sunDate');
  if (inp && !sunDateTouched) inp.value = `${y}-${pad(m)}-${pad(d)}`;
  const t = times(L, y, m, d); if (!t) return;
  $('sunMid').textContent = hm(t.middle, L.tz);
  $('sunThird').textContent = hm(t.third, L.tz);
  const tNext = times(L, y, m, d + 1);
  const range = `Maghrib ${hm(t.maghrib, L.tz)} \u2192 Subuh ${tNext ? hm(tNext.fajr, L.tz) : '--:--'}`;
  if ($('sunMidNote')) $('sunMidNote').textContent = `Titik tengah antara ${range}`;
  const fmt = dt => new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dt);
  const info = $('sunDateInfo');
  if (info) info.textContent = `Malam ${fmt(new Date(y, m - 1, d))} \u2192 ${fmt(new Date(y, m - 1, d + 1))} \u00b7 ${L.name}`;
}
if ($('sunDate')) { const onSun = () => { sunDateTouched = true; renderSun(loc()); }; $('sunDate').onchange = onSun; $('sunDate').oninput = onSun; }
if ($('sunToday')) $('sunToday').onclick = () => { sunDateTouched = false; renderSun(loc()); };

function hijri(d) { try { return new Intl.DateTimeFormat('id-ID-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch (e) { return ''; } }

// ---------- beranda ----------
const AYAT_PILIHAN = ['2:286','2:152','2:186','3:139','13:28','94:5','65:3','39:53','3:8','20:114','17:24','2:201','40:60','29:69','8:46','3:159','49:13','16:97','6:162','25:63','33:41','3:190','18:10','21:87','28:24','59:18','2:45','11:88','7:23','64:11'];
let cachedNextP = null;
async function renderHome() {
  const L = loc(); const nx = nextPrayer(L); cachedNextP = nx;
  const now = new Date();
  $('hDate').textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }).format(now) + ' · ' + hijri(now);
  $('hCity').textContent = L.name;
  if (nx) {
    $('hNextName').textContent = (nx.tomorrow ? 'Besok · ' : 'Sholat berikutnya · ') + nx.n;
    $('hNextTime').textContent = hm(nx.at, L.tz);
    $('hCdName').textContent = 'Menuju ' + nx.n;
    $('hCd').textContent = cdTextLive(nx.at - Date.now());
    $('hRow').innerHTML = HERO_PN.map(([k, n]) => `<div class="${nx.k === k ? 'now' : ''}">${n}<b>${hm(nx.tomorrow && nx.k === k ? nx.at : nx.t[k], L.tz)}</b></div>`).join('');
  }
  if (LAST) {
    const s = META.surah[LAST.n - 1];
    if (LAST.p) {
      $('tLastT').textContent = 'Mushaf · Halaman ' + LAST.p;
      $('tLastS').textContent = 'Surat ' + s.la + ' · Juz ' + s.j + ' · lanjutkan mushaf 15 baris';
    } else {
      $('tLastT').textContent = s.la + ' : ' + LAST.a;
      $('tLastS').textContent = s.id + ' · Juz ' + s.j + ' · lanjutkan membaca';
    }
  }
  const tl = LS.get('today', null);
  if (TGT && tl && tl.date === today()) { const done = tl.keys.filter(k => HF[k]).length; $('tHafT').textContent = done + ' dari ' + tl.keys.length + ' ayat'; $('tHafS').textContent = scopeName(TGT.scope); $('tHafB').style.width = (tl.keys.length ? done / tl.keys.length * 100 : 0) + '%'; }
  else if (TGT) { $('tHafT').textContent = 'Siapkan setoran hari ini'; $('tHafS').textContent = scopeName(TGT.scope); }
  const due = dueList().length, nh = Object.keys(HF).length;
  if (nh) { $('tRevT').textContent = due ? due + ' ayat perlu diulang' : 'Muraja\'ah selesai'; $('tRevS').textContent = nh + ' ayat sudah dihafal'; }
  if (KH) { const st = khStat(); $('tKhT').textContent = st.left ? 'Hari ke-' + st.day + ': hal ' + st.r[0] + '–' + st.r[1] : 'Khatam! Alhamdulillah'; $('tKhS').textContent = st.pages + '/604 hal · target ' + KH.days + ' hari'; $('tKhB').style.width = st.pages / 604 * 100 + '%'; }
  const hr = +new Intl.DateTimeFormat('en-GB', { timeZone: L.tz, hour: '2-digit', hour12: false }).format(now);
  const sesi = hr >= 3 && hr < 14 ? 'pagi' : 'petang';
  $('tDzK').textContent = 'Waktunya dzikir ' + sesi; $('tDzT').textContent = 'Dzikir ' + sesi;
  $('tDz').onclick = () => { dzTab = sesi; location.hash = 'dzikir'; };
  doa().then(D => { const p = dzProgress(sesi, D[sesi]); $('tDzS').textContent = p.done + ' dari ' + p.total + ' bacaan selesai'; $('tDzB').style.width = p.done / p.total * 100 + '%'; });
  const di = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000) % AYAT_PILIHAN.length;
  const [sn, an] = AYAT_PILIHAN[di].split(':').map(Number);
  const d = await surah(sn); const x = d.ay[an - 1];
  $('aDay').innerHTML = `<div class="ar">${esc(x.a)}</div><p style="font-size:16.5px;margin:8px 0">${esc(x.t)}</p>
    <div class="ayatday-foot"><a class="mut" href="#surah-${sn}-${an}" style="font-weight:700;color:var(--pri2);text-decoration:none">QS. ${esc(META.surah[sn - 1].la)} ${sn}:${an} →</a>
    <button class="btn" id="aDaySh" type="button" style="min-height:36px;font-size:13px">${IC.share} Bagikan Kartu</button></div>`;
  $('aDaySh').onclick = () => openShareModal(sn, an, x);
}
$('tRev').onclick = () => { location.hash = 'hafalan'; setTimeout(() => $('hfRev').scrollIntoView({ block: 'center' }), 300); };
$('tKh').onclick = () => { qTab = 'khatam'; location.hash = 'quran'; };
$('tLast').onclick = () => location.hash = LAST ? (LAST.p ? `hal-${LAST.p}` : `surah-${LAST.n}-${LAST.a}`) : 'hal-1';
$('tHaf').onclick = () => location.hash = 'hafalan';

// Real-time 1-second clock & prayer alert checker
function tickClock() {
  if (!META) return;
  const L = loc();
  const nx = cachedNextP || nextPrayer(L);
  if (!nx) return;
  const diff = nx.at - Date.now();
  if (diff <= 0) {
    if (S.notif) {
      const nk = today() + '-' + nx.k;
      if (lastNotifKey !== nk) {
        lastNotifKey = nk;
        playChime();
        toast('Waktu ' + nx.n + ' telah masuk');
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification("Muslim App by Masbagusstwn", { body: `Waktu sholat ${nx.n} (${L.name}) telah masuk.`, icon: 'icon.svg' });
        }
      }
    }
    cachedNextP = nextPrayer(L);
    if ($('v-home').classList.contains('on')) renderHome();
    if ($('v-sholat').classList.contains('on')) renderSholat();
    return;
  }
  const txt = cdTextLive(diff);
  if ($('hCd') && $('v-home').classList.contains('on')) $('hCd').textContent = txt;
  if ($('shCd') && $('v-sholat').classList.contains('on')) $('shCd').textContent = txt + ' lagi';
}

// ---------- hafalan ----------
const scopeName = sc => sc === 'all' ? "Seluruh Al-Qur'an (30 juz)" : sc[0] === 'j' ? 'Juz ' + sc.slice(1) : 'Surah ' + META.surah[+sc.slice(1) - 1].la;
function scopeRange(sc) { if (sc === 'all') return [0, 6236]; if (sc[0] === 'j') return juzRange(+sc.slice(1)); const n = +sc.slice(1); return [CUM[n - 1], CUM[n]]; }
function fillScope() {
  const o = ['<option value="all">Seluruh Al-Qur\'an (30 juz)</option>', '<optgroup label="Per juz">'];
  for (let j = 30; j >= 1; j--) o.push(`<option value="j${j}">Juz ${j}</option>`);
  o.push('</optgroup><optgroup label="Per surah">'); META.surah.forEach(s => o.push(`<option value="s${s.n}">${s.n}. ${esc(s.la)}</option>`)); o.push('</optgroup>');
  $('hfScope').innerHTML = o.join('');
  const t = TGT || { scope: 'j30', per: 5, unit: 'ayat', order: 'desc', off: 0 };
  $('hfScope').value = t.scope; $('hfPer').value = t.per; $('hfUnit').value = t.unit; $('hfOrder').value = t.order; $('hfOff').value = t.off;
}
$('hfForm').onsubmit = e => { e.preventDefault();
  TGT = { scope: $('hfScope').value, per: Math.max(1, Math.min(100, +$('hfPer').value || 5)), unit: $('hfUnit').value, order: $('hfOrder').value, off: +$('hfOff').value, start: today() };
  LS.set('tgt', TGT); LS.set('today', null); toast('Target disimpan. Semangat!'); renderHafalan(); };
function scopeOrder(sc, order) {
  const [a, b] = scopeRange(sc); const gs = [];
  if (sc[0] === 'j' || sc === 'all') {
    const ss = []; for (let g = a; g < b; g++) { const [s] = g2k(g); if (!ss.includes(s)) ss.push(s); }
    if (order === 'desc') ss.reverse();
    ss.forEach(s => { for (let g = Math.max(a, CUM[s - 1]); g < Math.min(b, CUM[s]); g++) gs.push(g); });
  } else for (let g = a; g < b; g++) gs.push(g);
  return gs;
}
function buildToday() {
  const gs = scopeOrder(TGT.scope, TGT.order).filter(g => { const [s, a] = g2k(g); return !HF[s + ':' + a]; });
  let keys = [];
  if (TGT.unit === 'ayat') keys = gs.slice(0, TGT.per);
  else { const pages = []; for (const g of gs) { const [s, a] = g2k(g); const p = IDX[s - 1][a - 1]; if (!pages.includes(p)) { if (pages.length >= TGT.per) break; pages.push(p); } keys.push(g); } }
  return { date: today(), keys: keys.map(g => g2k(g).join(':')) };
}
const METHODS = [
 ['Metode Wahdah (satu per satu)', 'Hafalkan satu ayat sampai benar-benar lancar sebelum pindah ke ayat berikutnya.', ['Baca satu ayat sambil melihat mushaf 10–20 kali.', 'Tutup mushaf, ulangi sampai lancar tanpa melihat.', 'Lanjut ke ayat berikutnya dengan cara yang sama.', 'Gabungkan ayat-ayat yang sudah hafal, lalu baca berurutan sampai satu halaman.']],
 ['Metode pengulangan 20×', 'Cocok untuk yang ingin hafalan kuat sejak awal. Gunakan tombol "Ulang" di Mode hafalan atau Loop Audio.', ['Baca ayat pertama 20 kali sambil melihat.', 'Ulangi ayat kedua, ketiga, dan seterusnya dengan cara yang sama.', 'Setelah empat ayat, baca keempatnya bersambung 20 kali.', 'Setelah satu halaman selesai, baca satu halaman penuh tanpa melihat.']],
 ['Sabaq, Sabqi, Manzil', 'Pola harian yang banyak dipakai di pesantren tahfiz untuk menjaga hafalan baru dan lama sekaligus.', ['Sabaq: hafalan baru hari ini (target harianmu).', 'Sabqi: mengulang hafalan beberapa hari terakhir, kira-kira satu pekan ke belakang.', 'Manzil: mengulang hafalan lama secara bergiliran, misalnya 1–2 juz per hari.']],
 ['Metode Sima\'i (mendengar)', 'Gunakan pemutar Audio Murottal (Syaikh al-Husary versi Muallim) dan fitur Ulang di aplikasi ini.', ['Putar murottal ayat yang ingin dihafal dengan mode Ulang 5× atau 10×.', 'Tirukan bacaan ayat demi ayat.', 'Perhatikan panjang pendek dan makhraj, lalu setorkan ke guru.']],
 ['Metode Kitabah (menulis)', 'Menulis membantu mengingat susunan huruf dan bentuk ayat.', ['Salin ayat yang akan dihafal ke buku.', 'Baca tulisanmu berulang kali sampai hafal.', 'Uji diri: tulis ulang dari ingatan, lalu cocokkan dengan mushaf.']],
 ['Talaqqi & setoran', 'Hafalan sebaiknya diperdengarkan ke guru yang bacaannya sudah benar.', ['Baca hafalanmu di depan guru atau teman yang lancar.', 'Catat kesalahan, lalu perbaiki saat muraja\'ah.', 'Jadwalkan setoran rutin, misalnya setiap hari setelah Subuh atau Maghrib.']]
];
const TIPS = ['Pakai satu jenis mushaf yang sama agar posisi ayat di halaman ikut terekam.', 'Waktu terbaik menghafal adalah setelah Subuh, saat pikiran masih segar.', 'Pahami arti ayat lewat fitur arti per kata. Ayat yang dipahami lebih mudah diingat.', 'Baca hafalan baru dalam sholat sunnah agar makin melekat.', 'Muraja\'ah lebih penting daripada menambah. Jangan menambah hafalan jika yang lama mulai lupa.', 'Pemula disarankan mulai dari Juz 30 yang suratnya pendek-pendek.'];
async function renderHafalan() {
  if (!META) return;
  if (!$('hfScope').options.length) fillScope();
  $('hfMeth').innerHTML = METHODS.map(m => `<div class="card"><h3>${esc(m[0])}</h3><p class="mut">${esc(m[1])}</p><ol>${m[2].map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`).join('')
    + `<div class="card"><h3>Tips agar hafalan awet</h3><ol>${TIPS.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`;
  renderRev(); fillBackup();
  const P = $('hfProg');
  if (!TGT) { P.innerHTML = `<h3 style="font-size:18px">Belum ada target</h3><p class="mut">Pilih surah atau juz yang ingin dihafal dan berapa banyak per hari. Aplikasi akan menyusun setoran harian dan memperkirakan kapan target selesai.</p><div class="big">${Object.keys(HF).length}</div><p class="mut" style="margin:4px 0 0">ayat sudah ditandai hafal</p>`; $('hfToday').innerHTML = '<p class="mut">Simpan target dulu untuk melihat setoran hari ini.</p>'; return; }
  const [a, b] = scopeRange(TGT.scope); const total = b - a, done = countHafal(a, b), left = total - done;
  let perDay = TGT.per;
  if (TGT.unit === 'hal') { const ps = new Set(); for (let g = a; g < b; g++) { const [s, x] = g2k(g); ps.add(IDX[s - 1][x - 1]); } perDay = Math.max(1, total / ps.size * TGT.per); }
  const days = Math.ceil(left / perDay * 7 / (7 - TGT.off));
  const fin = new Date(); fin.setDate(fin.getDate() + days);
  const wk = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); wk.push([d, HLOG[k] || 0]); }
  const mx = Math.max(1, ...wk.map(w => w[1]));
  P.innerHTML = `<small style="color:var(--gold2);font-weight:700">${esc(scopeName(TGT.scope))}</small>
   <div style="display:flex;align-items:baseline;gap:8px;margin-top:6px"><div class="big">${Math.floor(done / total * 100)}%</div><span class="mut">${done} dari ${total} ayat</span></div>
   <div class="pbar"><i style="width:${done / total * 100}%"></i></div>
   <div class="stat"><div><b>${left}</b>ayat lagi</div><div><b>${TGT.per} ${TGT.unit === 'hal' ? 'hal' : 'ayat'}</b>per hari</div><div><b>${left ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(fin) : 'Selesai'}</b>perkiraan khatam</div></div>
   <div class="week">${wk.map(([d, n]) => `<div><i><s style="height:${n / mx * 100}%"></s></i>${new Intl.DateTimeFormat('id-ID', { weekday: 'short' }).format(d)}<br><b style="color:var(--ink)">${n}</b></div>`).join('')}</div>`;
  let tl = LS.get('today', null);
  if (!tl || tl.date !== today()) { tl = buildToday(); LS.set('today', tl); }
  if (!tl.keys.length) { $('hfToday').innerHTML = '<h3>Masya Allah, semua ayat dalam target sudah hafal!</h3><p class="mut">Pilih target baru atau fokus muraja\'ah.</p>'; return; }
  const ss = [...new Set(tl.keys.map(k => +k.split(':')[0]))]; await Promise.all(ss.map(surah));
  const D = {}; for (const s of ss) D[s] = await surah(s);
  const dn = tl.keys.filter(k => HF[k]).length;
  $('hfToday').innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap"><b>${dn} dari ${tl.keys.length} ayat selesai</b><a class="btn pri" style="display:inline-flex;align-items:center;text-decoration:none" href="#surah-${tl.keys[0].replace(':', '-')}">Mulai menghafal</a></div>
   <div class="todo">${tl.keys.map(k => { const [s, x] = k.split(':').map(Number); const ay = D[s].ay[x - 1];
     return `<div class="td"><button class="ck ${HF[k] ? 'on' : ''}" data-k="${k}" aria-label="Tandai ${s}:${x} hafal">${HF[k] ? '✓' : ''}</button><a href="#surah-${s}-${x}" style="color:inherit;text-decoration:none;display:grid"><div class="ar">${esc(ay.a)}</div><small class="mut">${esc(META.surah[s - 1].la)} ${s}:${x}</small></a><span></span></div>`; }).join('')}</div>
   <p class="note">Setoran disusun ulang otomatis setiap hari dari ayat yang belum ditandai hafal.</p>`;
}
$('hfToday').addEventListener('click', e => { const b = e.target.closest('.ck'); if (!b) return; setHafal(b.dataset.k, !HF[b.dataset.k]); renderHafalan(); });

// ---------- dzikir, doa & tasbih premium ----------
const DZT = [['pagi', 'Dzikir pagi'], ['petang', 'Dzikir petang'], ['shalat', 'Setelah sholat'], ['pilihan', 'Doa pilihan Nabi ﷺ'], ['harian', 'Doa harian'], ['quran', 'Doa dari Al-Qur\'an'], ['tasbih', 'Tasbih digital']];
const TB_DZ = [
  ['Subhanallah', 'سُبْحَانَ اللّٰهِ'],
  ['Alhamdulillah', 'اَلْحَمْدُ لِلّٰهِ'],
  ['Allahu Akbar', 'اَللّٰهُ اَكْبَرُ'],
  ['Astaghfirullah', 'أَسْتَغْفِرُ اللّٰهَ'],
  ['Laa ilaaha illallah', 'لَا إِلٰهَ إِلَّا اللّٰهُ']
];
let dzTab = 'pagi';
const rep = x => { const m = (x.notes || '').match(/(\d+)\s*x/i); return m ? +m[1] : 0; };
function dzProgress(tab, list) {
  const st = LS.get('dz-' + tab + '-' + today(), {});
  const items = list.filter(x => rep(x));
  return { st, done: items.filter(x => (st[list.indexOf(x)] || 0) >= rep(x)).length, total: items.length };
}
function renderTasbih() {
  const c = LS.get('tasbih', 0);
  const tgt = S.tbTarget || 33;
  const dz = TB_DZ[S.tbDzikir || 0] || TB_DZ[0];
  const R = 88, C = 2 * Math.PI * R;
  const frac = tgt > 0 ? Math.min(1, (c % tgt || (c > 0 && c % tgt === 0 ? tgt : 0)) / tgt) : 0;
  const off = C * (1 - frac);
  $('dzProg').innerHTML = '';
  $('dzList').innerHTML = `<div class="card tasbih">
    <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${TB_DZ.map((d, i) => `<button class="chip ${i === (S.tbDzikir || 0) ? 'on' : ''}" data-tbd="${i}" style="min-height:34px;font-size:12.5px">${d[0]}</button>`).join('')}</div>
    <div class="tb-ar">${dz[1]}</div>
    <div class="tb-ring">
      <svg viewBox="0 0 196 196"><circle class="tr-bg" cx="98" cy="98" r="${R}"/><circle class="tr-fg" id="tbFg" cx="98" cy="98" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${off}"/></svg>
      <button class="tb" id="tbB">${c}</button>
    </div>
    <small class="mut" id="tbSub">${tgt > 0 ? `Target: ${tgt}× · Putaran ke-${Math.floor(c / tgt) + 1}` : 'Mode bebas'}</small>
    <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
      ${[33, 99, 100, 0].map(t => `<button class="chip ${t === tgt ? 'on' : ''}" data-tbt="${t}" style="min-height:34px;font-size:12.5px">${t || 'Bebas'}</button>`).join('')}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
      <button class="btn" id="tbVib">${S.tbVib ? 'Getar: Aktif' : 'Getar: Mati'}</button>
      <button class="btn" id="tbR">Atur ulang</button>
    </div>
  </div>`;
  $('tbB').onclick = () => {
    const v = LS.get('tasbih', 0) + 1; LS.set('tasbih', v);
    if (S.tbVib && navigator.vibrate) navigator.vibrate(tgt > 0 && v % tgt === 0 ? [45, 40, 80] : 18);
    if (tgt > 0 && v % tgt === 0) toast(`Alhamdulillah, ${v}× tercapai!`);
    renderTasbih();
  };
  $('tbR').onclick = () => { LS.set('tasbih', 0); renderTasbih(); };
  $('tbVib').onclick = () => { S.tbVib = !S.tbVib; saveS(); renderTasbih(); };
  $('dzList').querySelectorAll('[data-tbd]').forEach(b => b.onclick = () => { S.tbDzikir = +b.dataset.tbd; saveS(); renderTasbih(); });
  $('dzList').querySelectorAll('[data-tbt]').forEach(b => b.onclick = () => { S.tbTarget = +b.dataset.tbt; saveS(); renderTasbih(); });
}
async function renderDzikir() {
  $('dzTabs').innerHTML = DZT.map(([k, n]) => `<button class="chip ${k === dzTab ? 'on' : ''}" data-dz="${k}">${n}</button>`).join('') + `<button class="chip ${S.dlat ? 'on' : ''}" id="dzLat">Latin</button>`;
  if (dzTab === 'tasbih') return renderTasbih();
  if (dzTab === 'quran') return renderDoaQuran();
  const D = await doa(); const list = D[dzTab]; const isDz = ['pagi', 'petang', 'shalat'].includes(dzTab);
  const P = dzProgress(dzTab, list);
  $('dzProg').innerHTML = isDz ? `<div class="pbar"><i style="width:${P.done / P.total * 100}%"></i></div><b style="font-size:14px">${P.done}/${P.total}</b>` : `<input type="search" id="doaQ" placeholder="Cari doa, mis. tidur, makan, hutang">`;
  const draw = q => {
    $('dzList').innerHTML = list.map((x, i) => [x, i]).filter(([x]) => !q || (x.title + ' ' + x.translation).toLowerCase().includes(q)).map(([x, i]) => {
      const r = rep(x), c = P.st[i] || 0;
      return `<div class="card dz"><h3><span>${esc(x.title)}</span>${isDz && r ? `<button class="cnt ${c >= r ? 'done' : ''}" data-i="${i}" aria-label="Hitung bacaan">${c >= r ? '✓ ' + r + '×' : c + '/' + r}</button>` : ''}</h3>
      <div class="ar">${esc(x.arabic)}</div><div class="lt">${esc(x.latin)}</div><div class="tr2">${esc(x.translation)}</div>
      ${x.fawaid ? `<div class="fw"><b>Keutamaan:</b> ${esc(x.fawaid)}</div>` : ''}${x.notes ? `<div class="fw">${esc(x.notes)}</div>` : ''}${x.source ? `<div class="src">${esc(x.source)}</div>` : ''}</div>`; }).join('') || '<p class="mut">Doa tidak ditemukan.</p>';
  };
  draw('');
  if (!isDz) $('doaQ').oninput = e => draw(e.target.value.toLowerCase().trim());
}
$('dzTabs').addEventListener('click', e => { const b = e.target.closest('[data-dz]'); if (b) { dzTab = b.dataset.dz; renderDzikir(); } else if (e.target.id === 'dzLat') { S.dlat = !S.dlat; saveS(); renderDzikir(); } });
$('dzList').addEventListener('click', async e => {
  const b = e.target.closest('.cnt'); if (!b) return;
  const D = await doa(); const list = D[dzTab]; const i = +b.dataset.i, r = rep(list[i]);
  const key = 'dz-' + dzTab + '-' + today(); const st = LS.get(key, {});
  st[i] = (st[i] || 0) >= r ? 0 : (st[i] || 0) + 1; LS.set(key, st);
  if (S.tbVib && navigator.vibrate) navigator.vibrate(15);
  b.classList.toggle('done', st[i] >= r); b.textContent = st[i] >= r ? '✓ ' + r + '×' : st[i] + '/' + r;
  const P = dzProgress(dzTab, list); $('dzProg').innerHTML = `<div class="pbar"><i style="width:${P.done / P.total * 100}%"></i></div><b style="font-size:14px">${P.done}/${P.total}</b>`;
});

// ---------- tajwid otomatis ----------
const MARK = /\p{M}/u;
const VOWEL = /[\u064E\u064F\u0650\u064B\u064C\u064D\u0651\u0652\u06E1\u065E\u0657\u0656]/;
const TANWIN = /[\u064B\u064C\u064D\u065E\u0657\u0656]/, TAN_OPEN = /[\u065E\u0657\u0656]/, IQLAB = /[\u06E2\u06ED]/, SUKUN = /[\u0652\u06E1]/;
const IKHFA = 'تثجدذزسشصضطظفقك', IDG_G = 'ينمو', IDG_N = 'لر', QALQ = 'قطبجد';
function tajwid(text) {
  const C = []; let w = 0;
  for (const ch of text.replace(/\u2009/g, ' ')) {
    if (ch === ' ') { w++; continue; }
    if (MARK.test(ch) && C.length && C[C.length - 1].w === w) C[C.length - 1].m += ch;
    else C.push({ b: ch, m: '', w, c: '' });
  }
  const isLetter = x => x && /[\u0621-\u064A\u0671]/.test(x.b);
  const nextSpoken = i => { for (let j = i + 1; j < C.length; j++) { const x = C[j]; if (!isLetter(x)) continue; if ('اىو'.includes(x.b) && !VOWEL.test(x.m) && !x.m.includes('\u0653')) continue; if (x.m.includes('\u06E0')) continue; return x; } return null; };
  let lastL = -1; C.forEach((x, i) => { if (isLetter(x)) lastL = i; });
  C.forEach((x, i) => {
    const m = x.m, nx = nextSpoken(i), nb = nx ? nx.b : '';
    const bareN = !VOWEL.test(m) && !m.includes('\u0670') && !m.includes('\u0653');
    if (x.b === 'ٱ' || m.includes('\u06E0')) x.c = 'sl';
    else if (x.b === 'ل' && bareN && C[i - 1] && C[i - 1].b === 'ٱ' && C[i - 1].w === x.w && C[i + 1] && C[i + 1].m.includes('\u0651')) x.c = 'sl';
    else if ((x.b === 'ن' || x.b === 'م') && m.includes('\u0651')) x.c = 'gh';
    else if (m.includes('\u0653') && !C.some(y => y.w === x.w && VOWEL.test(y.m))) x.c = 'ml';
    else if (m.includes('\u0653')) { const n1 = C[i + 1]; x.c = n1 && n1.w === x.w && /[\u0651\u0652\u06E1]/.test(n1.m) ? 'ml' : (!n1 || n1.w !== x.w ? 'mj' : 'mw'); }
    else if (IQLAB.test(m) && (x.b === 'ن' || TANWIN.test(m) || /[\u064E\u064F\u0650]/.test(m))) x.c = 'iq';
    else if ((x.b === 'ن' && bareN && i !== lastL) || TAN_OPEN.test(m)) {
      if (IKHFA.includes(nb)) x.c = 'ik'; else if (IDG_G.includes(nb)) x.c = 'ig'; else if (IDG_N.includes(nb)) x.c = 'in';
    }
    else if (x.b === 'م' && bareN && i !== lastL) { if (nb === 'ب') x.c = 'ik'; else if (nb === 'م') x.c = 'ig'; }
    if (!x.c && QALQ.includes(x.b) && (SUKUN.test(m) || i === lastL)) x.c = 'qa';
  });
  const out = [];
  C.forEach(x => {
    if (out[x.w] == null) out[x.w] = '';
    const t = esc(x.b + x.m);
    out[x.w] += x.c ? `<span class="tj-${x.c}">${t}</span>` : t;
  });
  return out.map(v => v || '');
}
const TJLEG = '<span class="tj-gh">Ghunnah</span><span class="tj-ik">Ikhfa</span><span class="tj-ig">Idgham bighunnah</span><span class="tj-in">Idgham bilaghunnah</span><span class="tj-iq">Iqlab</span><span class="tj-qa">Qalqalah</span><span class="tj-mw">Mad wajib</span><span class="tj-mj">Mad jaiz</span><span class="tj-ml">Mad lazim</span><span class="tj-sl">Tidak dibaca</span><small>Warna dihitung otomatis dari harakat rasm Utsmani. Untuk belajar tajwid, tetap talaqqi kepada guru.</small>';
$('tjLeg').innerHTML = TJLEG; $('tjLeg2').innerHTML = TJLEG;

// ---------- tanggal ----------
function addDays(n, from) { const d = from ? new Date(from + 'T12:00:00') : new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
const fmtD = d => new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(new Date(d + 'T12:00:00'));

// ---------- halaman mushaf 15 baris ----------
let curPage = 0, curPageFirstSurah = 1, curPageFirstAyah = 1;
function pageAyat(p) { const r = []; IDX.forEach((ps, si) => ps.forEach((pp, ai) => { if (pp === p) r.push([si + 1, ai + 1]); })); return r; }
function fitMushafLines() {
  const box = $('pgBody'); if (!box) return;
  const wrap = box.querySelector('.m15-lines');
  const lines = box.querySelectorAll('.m15-line'); if (!lines.length || !wrap) return;
  const frameW = box.clientWidth - 4; if (frameW <= 0) return;
  const isFocus = document.body.classList.contains('mfocus');
  const chromeH = isFocus ? 64 : 210;
  const availH = Math.max(460, window.innerHeight - chromeH);
  const rowCount = wrap.children.length || 15;
  wrap.style.minHeight = availH + 'px';
  // Balance font size by both width AND height so all 15 lines fit in 1 screen!
  const byW = frameW / 16.4;
  const byH = (availH / Math.max(15, rowCount)) * 0.57;
  const base = Math.max(15.5, Math.min(26, Math.round(Math.min(byW, byH) * 10) / 10));
  box.style.setProperty('--mfs', base + 'px');
  lines.forEach(ln => {
    ln.style.fontSize = '';
    if (ln.scrollWidth > frameW) {
      const ratio = frameW / ln.scrollWidth;
      ln.style.fontSize = Math.max(12, Math.floor(base * ratio * 10) / 10) + 'px';
    }
  });
}
addEventListener('resize', () => { if ($('v-page').classList.contains('on')) fitMushafLines(); });
async function renderPage(p) {
  $('ttl').textContent = 'Mushaf · Hal ' + p + ' ▾';
  LS.set('lastPage', p);
  if (curPage !== p) {
    curPage = p;
    const list = pageAyat(p); const ss = [...new Set(list.map(x => x[0]))];
    $('pgBody').innerHTML = '<p class="mut" style="padding:30px 0">Memuat halaman…</p>';
    const D = {}; for (const n of ss) D[n] = await surah(n);
    if (curPage !== p) return;

    // Build exact 15-line buckets (1..15)
    const rows = {}; // lineNum -> array of HTML tokens
    const ensure = l => rows[l] || (rows[l] = []);
    const headerLines = {}; // lineNum -> HTML for surah header / bismillah
    list.forEach(([n, a]) => {
      const x = D[n].ay[a - 1];
      const lns = x.ln || x.w.map(() => 1);
      if (a === 1) {
        const firstL = lns[0] || 1;
        const m = META.surah[n - 1];
        const hasBism = n !== 1 && n !== 9;
        if (hasBism && firstL >= 3) {
          headerLines[firstL - 2] = `<div class="pgh">سُورَةُ ${esc(m.ar)}</div>`;
          headerLines[firstL - 1] = `<div class="pgb">${BISM}</div>`;
        } else if (!hasBism && firstL >= 2) {
          headerLines[firstL - 1] = `<div class="pgh">سُورَةُ ${esc(m.ar)}</div>`;
        } else {
          headerLines[Math.max(0, firstL - 1)] = `<div class="pgh">سُورَةُ ${esc(m.ar)}</div>` + (hasBism ? `<div class="pgb">${BISM}</div>` : '');
        }
      }
      const TJ = S.tj ? tajwid(x.a) : null;
      x.w.forEach((w, i) => {
        const l = lns[i] || lns[lns.length - 1] || 1;
        ensure(l).push(`<span class="mw" data-k="${n}:${a}" data-i="${i}">${TJ ? TJ[i] : esc(w[0])}</span>`);
      });
      const eln = x.el || lns[lns.length - 1] || 1;
      ensure(eln).push(`<span class="end">${arNum(a)}</span>`);
    });

    const isShortPage = p === 1 || p === 2;
    let h = '<div class="m15-lines">';
    const minL = 1, maxL = 15;
    if (headerLines[0]) h += headerLines[0];
    for (let l = minL; l <= maxL; l++) {
      if (headerLines[l]) { h += headerLines[l]; continue; }
      const toks = rows[l];
      if (!toks || !toks.length) {
        if (!isShortPage) h += '<div class="m15-line ctr">&nbsp;</div>';
        continue;
      }
      const wordCnt = toks.filter(t => t.startsWith('<span class="mw"')).length;
      const isCtr = isShortPage || wordCnt <= 4;
      h += `<div class="m15-line${isCtr ? ' ctr' : ''}">${toks.join('')}</div>`;
    }
    h += '</div>';
    $('pgBody').innerHTML = h;
    const [s0, a0] = list[0]; const m0 = META.surah[s0 - 1];
    curPageFirstSurah = s0; curPageFirstAyah = a0;
    $('pgInfo').textContent = 'Surat ' + m0.la;
    $('pgJuz').textContent = "Juz' " + D[s0].ay[a0 - 1].j;
    $('pgNumFoot').textContent = String(p);
    $('pgPrev').disabled = p === 1; $('pgNext').disabled = p === 604;
    saveLast(s0, a0, p);
    highlightPlayingAyat();
    requestAnimationFrame(fitMushafLines);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitMushafLines);
  } else {
    highlightPlayingAyat();
    requestAnimationFrame(fitMushafLines);
  }
  $('pgKh').style.display = KH ? '' : 'none';
  if (KH) { const st = khStat(); $('pgKh').textContent = st.left ? 'Tandai hari ke-' + st.day + ' khatam selesai' : 'Khatam selesai'; }
  window.scrollTo(0, 0);
}
$('pgToSurah').onclick = () => location.hash = `surah-${curPageFirstSurah}-${curPageFirstAyah}`;
$('pgPlay').onclick = () => {
  if (AP.s === curPageFirstSurah && !AP.el.paused && document.querySelector(`#pgBody .mw[data-k="${AP.s}:${AP.a}"]`)) AP.el.pause();
  else playAyat(curPageFirstSurah, curPageFirstAyah);
};
function toggleMushafFocus(on) {
  const next = on != null ? on : !document.body.classList.contains('mfocus');
  document.body.classList.toggle('mfocus', next);
  $('pgFocus').classList.toggle('on', next);
  requestAnimationFrame(fitMushafLines);
}
$('pgFocus').onclick = () => toggleMushafFocus(true);
$('focusExit').onclick = () => toggleMushafFocus(false);

// Lompat halaman cepat
function openJumpModal() {
  if (!META || !IDX) return;
  if (!$('jumpJuz').options.length) {
    $('jumpJuz').innerHTML = '<option value="">— Pilih Juz —</option>' + META.juz.map((k, i) => {
      const p = IDX[k[0] - 1][k[1] - 1];
      return `<option value="${p}">Juz ${i + 1} (Hal ${p})</option>`;
    }).join('');
    $('jumpSurah').innerHTML = '<option value="">— Pilih Surah —</option>' + META.surah.map(m => `<option value="${m.p}">${m.n}. ${esc(m.la)} (Hal ${m.p})</option>`).join('');
  }
  $('jumpPgN').value = curPage || 1;
  $('jumpJuz').value = '';
  $('jumpSurah').value = '';
  $('jumpModal').classList.add('on');
}
$('pgJumpBtn').onclick = openJumpModal;
$('ttl').onclick = () => { if ($('v-page').classList.contains('on')) openJumpModal(); };
$('jumpClose').onclick = () => $('jumpModal').classList.remove('on');
$('jumpModal').onclick = e => { if (e.target.id === 'jumpModal') $('jumpModal').classList.remove('on'); };
$('jumpPgF').onsubmit = e => {
  e.preventDefault();
  const n = +$('jumpPgN').value;
  if (n >= 1 && n <= 604) { $('jumpModal').classList.remove('on'); location.hash = 'hal-' + n; }
  else toast('Masukkan halaman 1 sampai 604');
};
$('jumpJuz').onchange = e => { if (e.target.value) { $('jumpModal').classList.remove('on'); location.hash = 'hal-' + e.target.value; } };
$('jumpSurah').onchange = e => { if (e.target.value) { $('jumpModal').classList.remove('on'); location.hash = 'hal-' + e.target.value; } };

// Unduh 30 Juz Offline (Pre-cache Service Worker)
function initOfflineBtn() {
  if (window.__QP_DATA) {
    $('offStat').textContent = '✓ Seluruh 30 juz sudah tersimpan di file ini';
    $('dlOfflineBtn').textContent = 'Siap Offline';
    $('dlOfflineBtn').disabled = true;
    return;
  }
  if (LS.get('offlineReady', false)) {
    $('offStat').textContent = '✓ 30 juz sudah tersimpan untuk mode offline';
    $('dlOfflineBtn').textContent = 'Perbarui';
  }
}
$('dlOfflineBtn').onclick = async () => {
  if (window.__QP_DATA) return;
  const btn = $('dlOfflineBtn'), stat = $('offStat'), barW = $('offBarW'), bar = $('offBar');
  btn.disabled = true; btn.textContent = 'Mengunduh…'; barW.style.display = 'block'; bar.style.width = '0%';
  const urls = [
    'data/meta.json', 'data/idx.json', 'data/doa.json', 'data/search.json',
    'data/surah_info.json?v=id1', 'data/roots.json?v=id1',
    ...Array.from({ length: 114 }, (_, i) => `data/s/${i + 1}.json?v=hafs2`)
  ];
  let done = 0;
  try {
    for (let i = 0; i < urls.length; i += 8) {
      const batch = urls.slice(i, i + 8);
      await Promise.all(batch.map(u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.text(); })));
      done += batch.length;
      bar.style.width = Math.round(done / urls.length * 100) + '%';
      stat.textContent = `Menyimpan offline… ${done}/${urls.length} berkas`;
    }
    LS.set('offlineReady', true);
    stat.textContent = '✓ Selesai! Semua 30 juz siap dibaca tanpa internet';
    btn.textContent = 'Siap Offline ✓';
    toast('Alhamdulillah, 30 juz siap offline!');
  } catch (err) {
    stat.textContent = 'Gagal mengunduh sebagian berkas — periksa koneksi internet';
    btn.textContent = 'Coba lagi';
  } finally {
    btn.disabled = false;
  }
};
initOfflineBtn();
$('pgPrev').onclick = () => location.hash = 'hal-' + (curPage - 1);
$('pgNext').onclick = () => location.hash = 'hal-' + (curPage + 1);
addEventListener('keydown', e => { if (!$('v-page').classList.contains('on') || e.target.closest('input,textarea,select')) return;
  if (e.key === 'ArrowLeft' && curPage < 604) location.hash = 'hal-' + (curPage + 1);
  if (e.key === 'ArrowRight' && curPage > 1) location.hash = 'hal-' + (curPage - 1); });
let swipeX = 0, swipeY = 0;
$('pgFrame').addEventListener('touchstart', e => { swipeX = e.touches[0].clientX; swipeY = e.touches[0].clientY; }, { passive: true });
$('pgFrame').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - swipeX, dy = e.changedTouches[0].clientY - swipeY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (dx > 0 && curPage < 604) location.hash = 'hal-' + (curPage + 1);
    else if (dx < 0 && curPage > 1) location.hash = 'hal-' + (curPage - 1);
  }
}, { passive: true });
$('pgKh').onclick = () => { const st = khStat(); if (!st.left) return; KH.done[st.day] = 1; LS.set('khatam', KH); toast('Bacaan hari ke-' + st.day + ' selesai'); renderPage(curPage); };
function renderHalList() {
  const lp = LS.get('lastPage', 0);
  let h = `<form class="card" id="goPg" style="padding:14px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;margin:10px 0"><input type="number" id="goPgN" min="1" max="604" placeholder="Nomor halaman 1–604"><button class="btn pri">Buka</button></form>`;
  if (lp) h += `<a class="btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none;color:inherit;margin-bottom:12px" href="#hal-${lp}">Lanjutkan halaman ${lp}</a>`;
  h += '<h3 style="margin:14px 0 10px">Awal setiap juz</h3><div class="pggrid">' + META.juz.map((k, i) => `<a href="#hal-${IDX[k[0] - 1][k[1] - 1]}"><span><b>${i + 1}</b><br>hal ${IDX[k[0] - 1][k[1] - 1]}</span></a>`).join('') + '</div>';
  h += '<h3 style="margin:14px 0 10px">Awal setiap surah</h3><div class="pggrid">' + META.surah.map(m => `<a href="#hal-${m.p}"><span><b>${m.n}</b><br>${esc(m.la.length > 9 ? m.la.slice(0, 8) + '…' : m.la)}</span></a>`).join('') + '</div>';
  $('qPanel').innerHTML = h;
  $('goPg').onsubmit = e => { e.preventDefault(); const n = +$('goPgN').value; if (n >= 1 && n <= 604) location.hash = 'hal-' + n; else toast('Halaman 1 sampai 604'); };
}

// ---------- pencarian ----------
let SRCH = null;
const normAr = t => t.normalize('NFC').replace(/\p{M}/gu, '').replace(/[\u0640\u06de\u06e9]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim();
async function renderSearch() {
  const q = $('qSearch').value.trim(); const P = $('qPanel');
  if (!q) { P.innerHTML = '<p class="mut">Ketik kata dalam terjemah (mis. <b>sabar</b>, <b>orang tua</b>) atau teks Arab (mis. <span class="ar">رحمة</span>). Bisa juga nomor ayat seperti <b>2:255</b> atau <b>36</b>.</p>'; return; }
  const km = q.match(/^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/);
  let head = '';
  if (km && META.surah[km[1] - 1] && +km[2] <= META.surah[km[1] - 1].c) head = `<a class="card res" href="#surah-${km[1]}-${km[2]}"><small>Buka QS. ${esc(META.surah[km[1] - 1].la)} ${km[1]}:${km[2]} →</small></a>`;
  else if (/^\d{1,3}$/.test(q) && META.surah[+q - 1]) head = `<a class="card res" href="#surah-${q}"><small>Buka surah ${esc(META.surah[+q - 1].la)} →</small></a>`;
  if (!SRCH) { P.innerHTML = '<p class="mut">Memuat indeks pencarian…</p>'; SRCH = await getJSON('data/search.json'); }
  if ($('qSearch').value.trim() !== q) return;
  const isAr = /[\u0600-\u06FF]/.test(q);
  const nq = isAr ? normAr(q) : q.toLowerCase();
  if (nq.length < 2 || /^\d+$/.test(q)) { P.innerHTML = head || '<p class="mut">Ketik minimal 2 huruf.</p>'; return; }
  const hits = []; let total = 0;
  for (const r of SRCH) { const hay = isAr ? r[3] : r[2].toLowerCase(); if (hay.includes(nq)) { total++; if (hits.length < 60) hits.push(r); } }
  const hl = t => { const e = esc(t); if (isAr) return e; const re = new RegExp('(' + esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); return e.replace(re, '<mark>$1</mark>'); };
  P.innerHTML = head + `<p class="mut">${total ? 'Ditemukan di ' + total + ' ayat' + (total > 60 ? ', menampilkan 60 pertama' : '') : 'Tidak ada ayat yang cocok.'}</p>` +
    hits.map(r => `<a class="card res" href="#surah-${r[0]}-${r[1]}"><small>QS. ${esc(META.surah[r[0] - 1].la)} ${r[0]}:${r[1]}</small>${isAr ? `<div class="ar">${esc(r[3])}</div>` : ''}<div>${hl(r[2])}</div></a>`).join('');
}

// ---------- khatam ----------
function khRange(i) { return [Math.floor((i - 1) * 604 / KH.days) + 1, Math.floor(i * 604 / KH.days)]; }
function khStat() {
  const elapsed = daysBetween(KH.start, today()) + 1;
  let pages = 0; for (const d in KH.done) { const r = khRange(+d); pages += r[1] - r[0] + 1; }
  let day = 1; while (day <= KH.days && KH.done[day]) day++;
  const left = day <= KH.days;
  return { day: Math.min(day, KH.days), r: khRange(Math.min(day, KH.days)), pages, left, elapsed, behind: Math.max(0, Math.min(elapsed, KH.days) - (day - 1) - 1), todayDone: !!KH.done[Math.min(elapsed, KH.days)] && day > Math.min(elapsed, KH.days) };
}
function renderKhatam() {
  const P = $('qPanel');
  if (!KH) {
    P.innerHTML = `<div class="card hp" style="margin-top:10px"><h3 style="font-size:19px">Buat target khatam</h3><p class="mut">Al-Qur'an (604 halaman mushaf Madinah) dibagi rata sesuai jumlah hari yang kamu pilih, lengkap dengan jadwal harian.</p>
    <div class="pggrid" id="khPre" style="grid-template-columns:repeat(auto-fill,minmax(90px,1fr))">${[[30, '1 bulan'], [60, '2 bulan'], [20, '20 hari'], [10, '10 hari'], [7, '1 pekan'], [120, '4 bulan']].map(([d, t]) => `<a href="#" data-d="${d}"><span><b>${d} hari</b><br>${t} · ±${Math.ceil(604 / d)} hal/hari</span></a>`).join('')}</div>
    <form id="khF" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px"><input type="number" id="khD" min="1" max="365" placeholder="Atau isi jumlah hari sendiri"><button class="btn pri">Mulai</button></form>${KHHIST()}</div>`;
    const start = d => { KH = { start: today(), days: d, done: {}, count: (LS.get('khCount', 0)) }; LS.set('khatam', KH); renderKhatam(); toast('Target khatam ' + d + ' hari dimulai. Bismillah!'); };
    P.querySelectorAll('#khPre a').forEach(a => a.onclick = e => { e.preventDefault(); start(+a.dataset.d); });
    $('khF').onsubmit = e => { e.preventDefault(); const d = +$('khD').value; if (d >= 1 && d <= 365) start(d); else toast('Isi 1 sampai 365 hari'); };
    return;
  }
  const st = khStat(); const end = addDays(KH.days - 1, KH.start);
  let h = `<div class="card hp" style="margin-top:10px"><small style="color:var(--gold2);font-weight:700">Khatam dalam ${KH.days} hari · ${fmtD(KH.start)} – ${fmtD(end)}</small>
   <div style="display:flex;align-items:baseline;gap:8px;margin-top:6px"><div class="big">${Math.floor(st.pages / 604 * 100)}%</div><span class="mut">${st.pages} dari 604 halaman</span></div>
   <div class="pbar"><i style="width:${st.pages / 604 * 100}%"></i></div>`;
  if (st.left) h += `<h3 style="margin:16px 0 4px;font-size:19px">Bacaan hari ke-${st.day}: halaman ${st.r[0]}–${st.r[1]}</h3><p class="mut" style="margin:0 0 10px">${st.behind ? 'Kamu tertinggal ' + st.behind + ' hari dari jadwal. Tidak apa-apa, lanjutkan pelan-pelan.' : 'Sesuai jadwal. Barakallahu fik!'}</p>
   <div class="row2"><a class="btn pri" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="#hal-${st.r[0]}">Baca sekarang</a><button class="btn" id="khDone">Tandai selesai</button></div>`;
  else h += `<h3 style="margin:16px 0 6px;font-size:22px">Alhamdulillah, khatam!</h3><p class="mut">Semoga Allah menerima bacaanmu. Mulai target khatam berikutnya kapan saja.</p>`;
  h += `<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn" id="khNew">${st.left ? 'Ganti target' : 'Mulai khatam baru'}</button></div><p class="note" id="khMsg"></p></div>
   <h3 style="margin:18px 0 8px">Jadwal harian</h3><div class="card" style="padding:6px">` +
   Array.from({ length: KH.days }, (_, k) => { const i = k + 1, r = khRange(i), dd = addDays(k, KH.start);
     return `<div class="khd ${dd === today() ? 'tdy' : ''}"><button class="ck ${KH.done[i] ? 'on' : ''}" data-d="${i}" aria-label="Tandai hari ${i}">${KH.done[i] ? '✓' : ''}</button><a href="#hal-${r[0]}" style="color:inherit;text-decoration:none"><b>Hari ${i}</b> · hal ${r[0]}–${r[1]}<br><small class="mut">${fmtD(dd)}</small></a><span class="mut" style="font-size:13px">${r[1] - r[0] + 1} hal</span></div>`; }).join('') + '</div>' + KHHIST();
  P.innerHTML = h;
  if ($('khDone')) $('khDone').onclick = () => { KH.done[st.day] = 1; khCheck(); renderKhatam(); };
  P.querySelectorAll('.khd .ck').forEach(b => b.onclick = () => { const d = +b.dataset.d; if (KH.done[d]) delete KH.done[d]; else KH.done[d] = 1; khCheck(); renderKhatam(); });
  $('khNew').onclick = () => { if (st.left && !$('khNew').dataset.sure) { $('khNew').dataset.sure = 1; $('khNew').textContent = 'Ketuk sekali lagi untuk menghapus target ini'; return; } KH = null; LS.set('khatam', null); renderKhatam(); };
}
function khCheck() { const st = khStat(); if (!st.left && !KH.counted) { KH.counted = 1; const c = LS.get('khCount', 0) + 1; LS.set('khCount', c); const hist = LS.get('khHist', []); hist.unshift({ end: today(), days: KH.days }); LS.set('khHist', hist.slice(0, 20)); toast('Alhamdulillah, khatam ke-' + c + '!'); } LS.set('khatam', KH); }
const KHHIST = () => { const h = LS.get('khHist', []); return h.length ? `<p class="note">Sudah khatam ${h.length}× · terakhir ${fmtD(h[0].end)}</p>` : ''; };

// ---------- muraja'ah berkala ----------
const IVL = [1, 3, 7, 14, 30, 60, 120];
function dueList() {
  const t = today(); let ch = false;
  for (const k in HF) if (!REV[k]) { REV[k] = { l: 0, d: t }; ch = true; }
  if (ch) LS.set('rev', REV);
  return Object.keys(REV).filter(k => HF[k] && REV[k].d <= t).sort((a, b) => (REV[a].d < REV[b].d ? -1 : REV[a].d > REV[b].d ? 1 : k2g(...a.split(':').map(Number)) - k2g(...b.split(':').map(Number))));
}
async function renderRev() {
  const R = $('hfRev'); const due = dueList();
  if (!Object.keys(HF).length) { R.innerHTML = '<p class="mut" style="margin:0">Ayat yang kamu tandai hafal akan muncul di sini untuk diulang secara berkala: 1, 3, 7, 14, 30, 60, lalu 120 hari. Makin lancar, makin jarang diulang.</p>'; return; }
  if (!due.length) { const nx = Object.values(REV).map(r => r.d).sort()[0]; R.innerHTML = `<b>Muraja'ah hari ini selesai. Masya Allah!</b><p class="mut" style="margin:4px 0 0">Jadwal berikutnya: ${nx ? fmtD(nx) : '-'}.</p>`; return; }
  const show = due.slice(0, 15); const ss = [...new Set(show.map(k => +k.split(':')[0]))]; const D = {}; for (const n of ss) D[n] = await surah(n);
  R.innerHTML = `<b>${due.length} ayat perlu diulang${due.length > 15 ? ' (15 ditampilkan dulu)' : ''}</b><p class="mut" style="margin:4px 0 6px">Coba lanjutkan bacaan dari kata pertama, lalu ketuk <b>Lihat</b> untuk mengecek.</p>` + show.map(k => {
    const [n, a] = k.split(':').map(Number); const x = D[n].ay[a - 1]; const ws = x.a.split(/\s+/);
    return `<div class="rv hid" data-k="${k}"><small class="mut">${esc(META.surah[n - 1].la)} ${n}:${a} · level ${REV[k].l + 1}</small><div class="ar">${esc(ws[0])} <span class="x">${esc(ws.slice(1).join(' '))}</span></div>
     <div class="bt"><button class="btn" data-r="see">Lihat</button><button class="btn pri" data-r="ok">Lancar ✓</button><button class="btn" data-r="mid">Masih ragu</button><button class="btn" data-r="no">Lupa</button></div></div>`; }).join('');
}
$('hfRev').addEventListener('click', e => {
  const b = e.target.closest('[data-r]'); if (!b) return; const row = b.closest('.rv'), k = row.dataset.k, r = b.dataset.r;
  if (r === 'see') { row.classList.toggle('hid'); b.textContent = row.classList.contains('hid') ? 'Lihat' : 'Tutup'; return; }
  const cur = REV[k] || { l: 0 };
  if (r === 'ok') { const l = Math.min(IVL.length - 1, cur.l + 1); REV[k] = { l, d: addDays(IVL[l]) }; }
  else if (r === 'mid') REV[k] = { l: cur.l, d: addDays(1) };
  else REV[k] = { l: 0, d: addDays(1) };
  LS.set('rev', REV); toast(r === 'ok' ? 'Diulang lagi ' + fmtD(REV[k].d) : r === 'mid' ? 'Diulang lagi besok' : 'Diulang dari awal besok'); renderRev();
});

// ---------- cadangan data ----------
const BK_KEYS = ['set', 'hafal', 'bm', 'notes', 'hlog', 'tgt', 'last', 'rev', 'khatam', 'khCount', 'khHist', 'lastPage', 'tasbih'];
function bkCode() { const o = {}; BK_KEYS.forEach(k => { const v = LS.get(k, undefined); if (v !== undefined) o[k] = v; }); return 'QP1:' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))); }
function fillBackup() { $('bkOut').value = bkCode(); }
$('bkShow').onclick = () => { fillBackup(); const o = $('bkOut'); o.style.display = o.style.display === 'none' ? 'block' : 'none'; };
$('bkCopy').onclick = async () => { fillBackup(); try { await navigator.clipboard.writeText($('bkOut').value); toast('Kode cadangan disalin'); } catch (e) { $('bkOut').style.display = 'block'; $('bkOut').select(); toast('Salin manual dari kotak kode'); } };
$('bkRestore').onclick = () => {
  const v = $('bkIn').value.trim(); const msg = $('bkMsg');
  try {
    if (!v.startsWith('QP1:')) throw 0;
    const o = JSON.parse(decodeURIComponent(escape(atob(v.slice(4))))); if (typeof o !== 'object' || !o) throw 0;
    if (!$('bkRestore').dataset.sure) { $('bkRestore').dataset.sure = 1; $('bkRestore').textContent = 'Ketuk lagi: data di perangkat ini akan diganti'; return; }
    Object.keys(o).forEach(k => { if (BK_KEYS.includes(k)) LS.set(k, o[k]); });
    msg.textContent = 'Data berhasil dipulihkan. Halaman dimuat ulang…'; setTimeout(() => location.reload(), 900);
  } catch (e) { msg.textContent = 'Kode tidak valid. Pastikan kode disalin utuh, diawali QP1:'; }
};

// ---------- doa dari Al-Qur'an ----------
const DOA_Q = [
 ['Doa kebaikan dunia dan akhirat', 2, 201, 201], ['Doa agar amal diterima (Nabi Ibrahim dan Ismail)', 2, 127, 128], ['Doa memohon kesabaran dan keteguhan', 2, 250, 250], ['Doa memohon ampunan dan keringanan beban', 2, 286, 286],
 ['Doa agar hati tetap dalam petunjuk', 3, 8, 9], ['Doa memohon ampunan dan dijauhkan dari neraka', 3, 16, 16], ['Doa Nabi Zakariya memohon keturunan yang baik', 3, 38, 38], ['Doa memohon ampunan dan pertolongan', 3, 147, 147], ['Doa ulul albab', 3, 191, 194],
 ['Doa taubat Nabi Adam dan Hawa', 7, 23, 23], ['Doa memohon kesabaran dan wafat dalam Islam', 7, 126, 126], ['Doa kaum Nabi Musa memohon perlindungan', 10, 85, 86], ['Doa Nabi Nuh memohon ampunan', 11, 47, 47], ['Doa Nabi Yusuf', 12, 101, 101],
 ['Doa Nabi Ibrahim untuk diri, keturunan, dan orang tua', 14, 40, 41], ['Doa untuk kedua orang tua', 17, 24, 24], ['Doa memohon jalan masuk dan keluar yang benar', 17, 80, 80], ['Doa Ashabul Kahfi', 18, 10, 10],
 ['Doa Nabi Musa memohon kelapangan dada', 20, 25, 28], ['Doa memohon tambahan ilmu', 20, 114, 114], ['Doa Nabi Ayyub ketika sakit', 21, 83, 83], ['Doa Nabi Yunus', 21, 87, 87], ['Doa Nabi Zakariya agar tidak sendirian', 21, 89, 89],
 ['Doa berlindung dari bisikan setan', 23, 97, 98], ['Doa memohon ampunan dan rahmat', 23, 109, 109], ['Doa memohon ampunan dan rahmat Allah', 23, 118, 118], ['Doa dijauhkan dari azab Jahanam', 25, 65, 66], ['Doa memohon pasangan dan keturunan penyejuk hati', 25, 74, 74],
 ['Doa Nabi Ibrahim memohon hikmah', 26, 83, 85], ['Doa Nabi Sulaiman agar pandai bersyukur', 27, 19, 19], ['Doa Nabi Musa memohon ampunan', 28, 16, 16], ['Doa Nabi Musa memohon kebaikan', 28, 24, 24],
 ['Doa malaikat untuk orang beriman', 40, 7, 9], ['Doa ketika mencapai usia matang', 46, 15, 15], ['Doa untuk saudara seiman', 59, 10, 10], ['Doa Nabi Ibrahim dan pengikutnya', 60, 4, 5], ['Doa memohon cahaya yang sempurna', 66, 8, 8], ['Doa Nabi Nuh untuk orang tua dan orang beriman', 71, 28, 28]
];
async function renderDoaQuran() {
  $('dzProg').innerHTML = '<input type="search" id="doaQ" placeholder="Cari doa, mis. orang tua, ilmu, ampunan">';
  $('dzList').innerHTML = '<p class="mut">Memuat doa…</p>';
  const ss = [...new Set(DOA_Q.map(d => d[1]))]; const D = {}; await Promise.all(ss.map(async n => D[n] = await surah(n)));
  const draw = q => {
    $('dzList').innerHTML = DOA_Q.filter(d => !q || d[0].toLowerCase().includes(q)).map(([t, n, a, b]) => {
      const ay = D[n].ay.slice(a - 1, b);
      return `<div class="card dz"><h3><span>${esc(t)}</span></h3><div class="ar">${ay.map(x => esc(x.a) + ' <span style="color:var(--gold2)">﴿' + arNum(x.n) + '﴾</span>').join(' ')}</div><div class="lt">${esc(ay.map(x => x.w.map(w => w[2]).join(' ')).join(' · '))}</div><div class="tr2">${esc(ay.map(x => x.t).join(' '))}</div><a class="src" href="#surah-${n}-${a}" style="display:block;text-decoration:none">QS. ${esc(META.surah[n - 1].la)} ${n}:${a}${b > a ? '–' + b : ''} →</a></div>`; }).join('') || '<p class="mut">Doa tidak ditemukan.</p>';
  };
  draw(''); $('doaQ').oninput = e => draw(e.target.value.toLowerCase().trim());
}

// ---------- start ----------
initQaris();
applyS();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const showUpdateBanner = () => {
    if (document.getElementById('swUpdate')) return;
    const bar = document.createElement('div');
    bar.id = 'swUpdate';
    bar.setAttribute('role', 'status');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9999;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#0b2e2a;color:#ffffff;border:1px solid rgba(255,255,255,.25);box-shadow:0 8px 28px rgba(0,0,0,.35);font-size:14px';
    bar.innerHTML = '<span style="flex:1">Versi baru tersedia</span><button type="button" id="swReload" style="border:0;border-radius:10px;padding:8px 14px;font-weight:800;cursor:pointer;background:var(--pri,#0a7);color:#fff">Muat ulang</button><button type="button" id="swDismiss" aria-label="Tutup" style="border:0;background:transparent;color:inherit;font-size:18px;cursor:pointer;padding:4px">\u00d7</button>';
    document.body.appendChild(bar);
    bar.querySelector('#swReload').onclick = () => location.reload();
    bar.querySelector('#swDismiss').onclick = () => bar.remove();
  };
  navigator.serviceWorker.register('./sw.js').then(reg => {
    const watch = worker => {
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdateBanner();
      });
    };
    watch(reg.installing);
    reg.addEventListener('updatefound', () => watch(reg.installing));
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  }).catch(() => {});
}
Promise.all([getJSON('data/meta.json'), getJSON('data/idx.json')]).then(([m, i]) => {
  META = m; IDX = i; gIndex(); fillCity(); route();
}).catch(() => { document.querySelector('.view').innerHTML = '<p style="padding:30px">Data gagal dimuat. Coba muat ulang halaman.</p>'; });
addEventListener('hashchange', route);
setInterval(tickClock, 1000);
}
