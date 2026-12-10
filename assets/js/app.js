{
/* TREX IR prototype v2 (static). Data arrays stand in for WordPress CPT/ACF fields. */
const MENU = [
  ['Spółka','Company',[['Grupa Kapitałowa','Group'],['Zarząd','Management Board'],['Rada Nadzorcza','Supervisory Board'],['Akcjonariat','Shareholders'],['Strategia','Strategy'],['Rynek','Markets'],['Dokumenty korporacyjne','Corporate documents']]],
  ['Aktualności','News',[['Komunikaty prasowe','Press releases'],['Nadchodzące wydarzenia','Upcoming events'],['Media o nas','In the media'],['Media o branży','Industry news']]],
  ['Akcje','Shares',[['Notowania','Share price'],['Walne Zgromadzenia','General Meetings'],['Kalendarium','Financial calendar'],['Autoryzowany Doradca','Authorised Adviser'],['Animator Emitenta','Market Maker']]],
  ['Raporty','Reports',[['Bieżące ESPI/EBI','Current reports'],['Okresowe','Periodic reports'],['Dokumenty informacyjne','Information documents']]],
  ['Centrum Wyników','Results Centre',[['Dane finansowe','Financial data'],['Prezentacje','Presentations'],['Factsheet','Factsheet'],['Paczki ZIP','Quarterly packs'],['Czat','Investor chat']]],
  ['Kontakt','Contact',[['Kontakt IR','IR contact'],['FAQ','FAQ'],['Newsletter','Newsletter']]]
];
/* code, PL, EN, since, stages [prep, launch, retail, store] (1 done, 2 planned, 0 none), status */
const MARKETS = [
  ['PL','Polska','Poland','01.2024',[1,1,1,1],'home'],['DE','Niemcy','Germany','03.2024',[1,1,1,1],'on'],
  ['FR','Francja','France','2025',[1,1,1,1],'on'],['NL','Holandia','Netherlands','2025',[1,1,1,1],'on'],
  ['BE','Belgia','Belgium','2025',[1,1,1,0],'on'],['AT','Austria','Austria','[rok]',[1,1,0,1],'on'],
  ['HU','Węgry','Hungary','2026',[1,1,0,1],'on'],['RO','Rumunia','Romania','2026',[1,1,0,1],'on'],
  ['IT','Włochy','Italy','2026',[1,1,0,0],'on'],['ES','Hiszpania','Spain','2026',[1,1,0,0],'on'],
  ['CZ','Czechy','Czechia','—',[2,0,0,0],'prep'],['SK','Słowacja','Slovakia','—',[2,0,0,0],'prep'],
  ['LT','Litwa','Lithuania','—',[0,0,0,0],'plan'],['LV','Łotwa','Latvia','—',[0,0,0,0],'plan'],['EE','Estonia','Estonia','—',[0,0,0,0],'plan']];
const STATUS = {home:['Rynek macierzysty','Home market','home'],on:['Aktywny','Active','on'],prep:['W przygotowaniu','In preparation','pl'],plan:['Planowany 2027','Planned 2027','pl']};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function render(i){
  document.getElementById('pipe').innerHTML = MARKETS.map(m => `<tr><td>${esc(m[0])}<span>${esc(m[i + 1])}</span></td>
    <td><div class="track" aria-hidden="true">${m[4].map(v => `<i class="${v === 1 ? 'on' : v === 2 ? 'pl' : ''}"></i>`).join('')}</div></td>
    <td class="nowrap">${esc(m[3] === '[rok]' && i ? '[year]' : m[3])}</td>
    <td><span class="tag tag--${STATUS[m[5]][2]}">${esc(STATUS[m[5]][i])}</span></td></tr>`).join('');
  const foot = document.getElementById('foot');
  foot.querySelectorAll('.fcol').forEach(n => n.remove());
  foot.insertAdjacentHTML('beforeend', MENU.map(c => `<div class="fcol"><h4>${esc(c[i])}</h4><ul>${c[2].map(l => `<li><a href="#">${esc(l[i])}</a></li>`).join('')}</ul></div>`).join(''));
}

function setLang(lang){
  const i = lang === 'en' ? 1 : 0;
  document.documentElement.lang = i ? 'en' : 'pl';
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.pl === undefined) el.dataset.pl = el.textContent;
    el.textContent = i ? el.dataset.en : el.dataset.pl;
  });
  document.querySelectorAll('[data-en-aria]').forEach(el => {
    if (el.dataset.plAria === undefined) el.dataset.plAria = el.getAttribute('aria-label');
    el.setAttribute('aria-label', i ? el.dataset.enAria : el.dataset.plAria);
  });
  document.getElementById('mail').placeholder = i ? 'you@email.com' : 'twoj@email.pl';
  document.querySelectorAll('[data-l]').forEach(a => a.dataset.l === (i ? 'en' : 'pl') ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  render(i);
}
window.addEventListener('hashchange', () => { if (location.hash === '#en' || location.hash === '#pl') setLang(location.hash.slice(1)); });
setLang(location.hash === '#en' ? 'en' : 'pl');
}
