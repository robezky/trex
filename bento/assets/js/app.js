{
/* TREX IR prototype — menu, PL/EN, KPI tabs, share chart, EU map, newsletter.
   Every block here maps to a WordPress block or menu; data arrays stand in for ACF/CPT fields. */

const MENU = [
  {pl:'Spółka', en:'Company', items:[['Grupa Kapitałowa','Group'],['Zarząd','Management Board'],['Rada Nadzorcza','Supervisory Board'],['Akcjonariat','Shareholders'],['Strategia','Strategy'],['Rynek','Markets'],['Dokumenty korporacyjne','Corporate documents']]},
  {pl:'Aktualności', en:'News', items:[['Komunikaty prasowe','Press releases'],['Nadchodzące wydarzenia','Upcoming events'],['Media o nas','In the media'],['Media o branży','Industry news']]},
  {pl:'Akcje', en:'Shares', items:[['Notowania','Share price'],['Walne Zgromadzenia','General Meetings'],['Kalendarium','Financial calendar'],['Autoryzowany Doradca','Authorised Adviser'],['Animator Emitenta','Market Maker']]},
  {pl:'Raporty', en:'Reports', items:[['Bieżące ESPI/EBI','Current reports ESPI/EBI'],['Okresowe','Periodic reports'],['Dokumenty informacyjne','Information documents']]},
  {pl:'Centrum Wyników', en:'Results Centre', items:[['Dane finansowe','Financial data'],['Prezentacje','Presentations'],['Factsheet','Factsheet'],['Paczki ZIP','Quarterly packs'],['Czat','Investor chat']]},
  {pl:'Kontakt', en:'Contact', items:[['Kontakt IR','IR contact'],['FAQ','FAQ'],['Newsletter','Newsletter']]}
];

/* [code, col, row] on a 7-column tile grid of the EU */
const TILES = [['SE',4,0],['FI',5,0],['IE',0,1],['DK',3,1],['EE',5,1],['NL',1,2],['DE',2,2],['PL',3,2],['LT',4,2],['LV',5,2],
  ['BE',1,3],['LU',2,3],['CZ',3,3],['SK',4,3],['FR',1,4],['AT',3,4],['HU',4,4],['RO',5,4],
  ['PT',0,5],['ES',1,5],['IT',2,5],['SI',3,5],['HR',4,5],['BG',5,5],['MT',2,6],['GR',5,6],['CY',6,6]];

/* market table: code, PL name, EN name, since, Decathlon, own store, status */
const MARKETS = [
  ['PL','Polska','Poland','01.2024',1,1,'home'],['DE','Niemcy','Germany','03.2024',1,1,'on'],['FR','Francja','France','2025',1,1,'on'],
  ['BE','Belgia','Belgium','2025',1,0,'on'],['NL','Holandia','Netherlands','2025',1,1,'on'],['AT','Austria','Austria','[rok]',0,1,'on'],
  ['HU','Węgry','Hungary','2026',0,1,'on'],['RO','Rumunia','Romania','2026',0,1,'on'],['IT','Włochy','Italy','2026',0,0,'on'],
  ['ES','Hiszpania','Spain','2026',0,0,'on'],['CZ','Czechy','Czechia','—',0,0,'prep'],['SK','Słowacja','Slovakia','—',0,0,'prep'],
  ['LT','Litwa','Lithuania','—',0,0,'plan'],['LV','Łotwa','Latvia','—',0,0,'plan'],['EE','Estonia','Estonia','—',0,0,'plan']];
const STATUS = {home:['Rynek macierzysty','Home market'],on:['Aktywny','Active'],prep:['W przygotowaniu','In preparation'],plan:['Planowany','Planned']};

const T = {
  latest:['Najnowszy raport · EBI','Latest report · EBI'], report:['Raport kwartalny za III kw. 2026','Quarterly report for Q3 2026'],
  market:['Rynek','Market'], since:['Od','Since'], store:['E-sklep','Online store'], status:['Status','Status'],
  yes:['tak','yes'], no:['nie','no'], navLabel:['Menu główne','Main menu'],
  legal:['TREX S.A. · ul. Długa 24/13, 31-146 Kraków · KRS 0000142734 · NIP 6761015337 · REGON 350778346','TREX S.A. · ul. Długa 24/13, 31-146 Kraków, Poland · KRS 0000142734 · NIP 6761015337 · REGON 350778346'],
  proto:['Prototyp: wartości w [ ] to zaślepki do uzupełnienia przez IR','Prototype: values in [ ] are placeholders for IR to complete'],
  ph:['twoj@email.pl','you@email.com'], okMsg:['Dziękujemy. Sprawdź skrzynkę i potwierdź zapis.','Thank you. Check your inbox to confirm.'],
  errMail:['Wpisz poprawny adres e-mail.','Enter a valid email address.'], errOk:['Zaznacz zgodę, aby się zapisać.','Tick the consent box to subscribe.']
};

let lang = 'pl';
const L = () => lang === 'pl' ? 0 : 1;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = s => document.querySelector(s);

/* ---------- navigation + mega menu ---------- */
const hdr = $('#hdr');
function renderNav(){
  const i = L();
  $('#navList').innerHTML = MENU.map((m, n) => `<li>
    <button class="nav__btn" type="button" aria-expanded="false" aria-controls="mega-${n}">${esc(i ? m.en : m.pl)}</button>
    <div class="mega" id="mega-${n}" hidden>
      <div><p class="eyebrow" style="margin:0;color:var(--accent-text)">${esc(i ? m.en : m.pl)}</p>
      <ul>${m.items.map(it => `<li><a href="#">${esc(it[i])}</a></li>`).join('')}</ul></div>
      <a class="card card--inv" href="#raport"><span class="eyebrow" style="color:var(--yellow)">${esc(T.latest[i])}</span>
      <span style="font:900 22px/1.25 var(--f-d);text-transform:uppercase">${esc(T.report[i])}</span>
      <span class="small muted">[14.11.2026 · 08:30]</span><span class="row" style="gap:8px"><span class="pill">PDF</span><span class="pill">XLSX</span></span></a>
    </div></li>`).join('');
  $('#nav').setAttribute('aria-label', T.navLabel[i]);
}
function closeMenus(except){
  document.querySelectorAll('.nav__btn[aria-expanded=true]').forEach(b => {
    if (b === except) return;
    b.setAttribute('aria-expanded','false');
    document.getElementById(b.getAttribute('aria-controls')).hidden = true;
  });
}
$('#navList').addEventListener('click', e => {
  const b = e.target.closest('.nav__btn');
  if (!b) return;
  const open = b.getAttribute('aria-expanded') === 'true';
  closeMenus(b);
  b.setAttribute('aria-expanded', String(!open));
  document.getElementById(b.getAttribute('aria-controls')).hidden = open;
});
$('#burger').addEventListener('click', () => {
  const open = hdr.classList.toggle('is-open');
  $('#burger').setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', e => { if (!hdr.contains(e.target)) closeMenus(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const openBtn = document.querySelector('.nav__btn[aria-expanded=true]');
  closeMenus();
  if (openBtn) openBtn.focus();
});

/* ---------- footer ---------- */
function renderFoot(){
  const i = L();
  $('#foot').innerHTML = MENU.map(m => `<div><h3>${esc(i ? m.en : m.pl)}</h3><ul>${m.items.map(it => `<li><a href="#">${esc(it[i])}</a></li>`).join('')}</ul></div>`).join('')
    + `<div class="foot__legal"><img src="assets/img/trex-sport-horizontal-white.png" alt="TREX SPORT" width="138" height="16" style="height:16px;width:auto"><span>${esc(T.legal[i])}</span><span>${esc(T.proto[i])}</span></div>`;
}

/* ---------- EU tile map + market table ---------- */
function renderMarkets(){
  const i = L();
  const st = Object.fromEntries(MARKETS.map(m => [m[0], m[6]]));
  $('#tmap').innerHTML = TILES.map(([c, x, y]) => {
    const s = st[c];
    const cls = s === 'home' ? 'home' : s === 'on' ? 'on' : (s === 'prep' || s === 'plan') ? 'plan' : '';
    return `<span class="tile ${cls}" style="grid-column:${x + 1};grid-row:${y + 1}" aria-hidden="true">${c}</span>`;
  }).join('');
  const mark = v => `<span class="${v ? '' : 'muted'}" aria-label="${v ? T.yes[i] : T.no[i]}">${v ? '✓' : '—'}</span>`;
  $('#mtable').innerHTML = `<thead><tr><th>${T.market[i]}</th><th>${T.since[i]}</th><th>Decathlon</th><th>${T.store[i]}</th><th>${T.status[i]}</th></tr></thead><tbody>`
    + MARKETS.map(m => `<tr><td>${esc(m[0])} <span class="muted" style="font:400 15px var(--f-t)">${esc(i ? m[2] : m[1])}</span></td><td>${esc(m[3] === '[rok]' && i ? '[year]' : m[3])}</td><td>${mark(m[4])}</td><td>${mark(m[5])}</td><td><span class="st st--${m[6]}">${esc(STATUS[m[6]][i])}</span></td></tr>`).join('')
    + '</tbody>';
}

/* ---------- share price sparkline (sample data, ends at 6.80) ---------- */
const spark = $('#spark');
const PRICES = (() => {
  let s = 11, v = 5.6; const out = [];
  for (let k = 0; k < 52; k++){ s = s * 16807 % 2147483647; v += (s / 2147483647 - .47) * .22; out.push(v); }
  const d = 6.8 - out[51];
  return out.map((p, k) => p + d * k / 51);
})();
function drawSpark(){
  const W = spark.clientWidth, H = spark.clientHeight;
  if (!W || !H) return;
  const pad = 8, lo = Math.min(...PRICES), hi = Math.max(...PRICES), min = lo - (hi - lo) * .6, max = hi + (hi - lo) * .1;
  const x = k => pad + k * (W - pad * 2) / (PRICES.length - 1);
  const y = v => pad + (H - pad * 2) * (1 - (v - min) / (max - min));
  const d = PRICES.map((v, k) => `${k ? 'L' : 'M'}${x(k).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const grid = [.25, .5, .75].map(f => `<line x1="0" x2="${W}" y1="${(H * f).toFixed(1)}" y2="${(H * f).toFixed(1)}" stroke="#3b3b3b"/>`).join('');
  spark.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${grid}
    <path d="${d} L${x(51).toFixed(1)} ${H} L${x(0).toFixed(1)} ${H}Z" fill="#e0ad12" fill-opacity=".14"/>
    <path d="${d}" fill="none" stroke="#e0ad12" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(51).toFixed(1)}" cy="${y(PRICES[51]).toFixed(1)}" r="5" fill="#e0ad12"/></svg>`;
}
const sparkObs = new ResizeObserver(drawSpark);
sparkObs.observe(spark);

/* ---------- KPI tabs ---------- */
const tabs = [...document.querySelectorAll('[role=tab]')];
function selectTab(t){
  tabs.forEach(b => {
    const on = b === t;
    b.setAttribute('aria-selected', String(on));
    b.tabIndex = on ? 0 : -1;
    document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((t, n) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(n + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next); next.focus();
  });
});

/* ---------- newsletter (prototype: no backend) ---------- */
$('#nl').addEventListener('submit', e => {
  e.preventDefault();
  const i = L(), mail = $('#nl-mail'), ok = $('#nl-ok'), msg = $('#nl-msg');
  if (!mail.checkValidity() || !mail.value) { msg.textContent = T.errMail[i]; mail.focus(); return; }
  if (!ok.checked) { msg.textContent = T.errOk[i]; ok.focus(); return; }
  msg.textContent = T.okMsg[i];
  e.target.reset();
});

/* ---------- PL / EN ---------- */
function setLang(l){
  lang = l === 'en' ? 'en' : 'pl';
  const i = L();
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.pl === undefined) el.dataset.pl = el.textContent;
    el.textContent = i ? el.dataset.en : el.dataset.pl;
  });
  document.querySelectorAll('[data-en-aria]').forEach(el => {
    if (el.dataset.plAria === undefined) el.dataset.plAria = el.getAttribute('aria-label');
    el.setAttribute('aria-label', i ? el.dataset.enAria : el.dataset.plAria);
  });
  document.querySelectorAll('[data-en-alt]').forEach(el => {
    if (el.dataset.plAlt === undefined) el.dataset.plAlt = el.alt;
    el.alt = i ? el.dataset.enAlt : el.dataset.plAlt;
  });
  $('#nl-mail').placeholder = T.ph[i];
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  renderNav(); renderFoot(); renderMarkets();
  $('#nl-msg').textContent = '';
}
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
  setLang(b.dataset.lang);
  try { history.replaceState(null, '', location.pathname + location.search + (lang === 'en' ? '#en' : '')); } catch (err) {}
}));
window.addEventListener('hashchange', () => { if (location.hash === '#en' || location.hash === '#pl') setLang(location.hash.slice(1)); });
setLang(location.hash === '#en' ? 'en' : 'pl');
}
