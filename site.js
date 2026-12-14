const $ = selector => document.querySelector(selector);
const theme = $('#theme');
const dialog = $('dialog');
const labels = [...document.querySelectorAll('[data-ru]')];
const initialTitle = document.title;
const repo = $('#source').href;
for (const el of labels) el.dataset.en = el.textContent;

function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
function load(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function language(lang) {
  const ru = lang === 'ru';
  document.documentElement.lang = lang;
  document.title = ru ? 'Денис Никишин | Инженер АСУ ТП' : initialTitle;
  for (const el of labels) el.textContent = el.dataset[lang];
  $('#en').setAttribute('aria-pressed', !ru);
  $('#ru').setAttribute('aria-pressed', ru);
  $('#close').ariaLabel = ru ? 'Закрыть' : 'Close';
  theme.ariaLabel = ru ? 'Тёмная тема' : 'Dark mode';
  $('#source').href = repo + (ru ? '/blob/main/README_RU.md' : '');
}
function mode(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', dark);
  theme.querySelector('path').setAttribute('d', dark ?
    'M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 4l1-1 3 3-1 1zM17 18l1-1 3 3-1 1zM3 20l3-3 1 1-3 3zM17 6l3-3 1 1-3 3z' :
    'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z');
}
for (const lang of ['en','ru']) $('#'+lang).onclick = () => {
  language(lang);
  save('lang',lang);
};
theme.onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  mode(dark);
  save('mode',dark ? 'dark' : 'light');
};
language(load('lang') === 'ru' ? 'ru' : 'en');
mode(load('mode') === 'dark');

const pages = {
  '#skills': ['expertise','Skills','Навыки'],
  '#work': ['catalog','Work','Проекты'],
  '#cbpl-rmms': ['case','CBPL-RMMS','CBPL-RMMS']
};
function route() {
  const page = pages[location.hash];
  $('video').pause();
  if (!page) {
    dialog.close();
    if (location.hash === '#home') window.scrollTo(0,0);
    return;
  }
  for (const [id] of Object.values(pages)) $('#'+id).hidden = id !== page[0];
  $('#title').textContent = page[document.documentElement.lang === 'ru' ? 2 : 1];
  $('#back').hidden = page[0] !== 'case';
  if (!dialog.open) dialog.showModal();
  $('#close').focus({preventScroll:true});
  dialog.scrollTop = 0;
}
window.addEventListener('hashchange', route);
$('#close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
};
dialog.onclose = () => {
  $('video').pause();
  if (!dialog.open && pages[location.hash]) history.replaceState(null,'',location.href.split('#')[0]);
};
route();
const hero = $('.hero');
const chip = $('.chip img');
hero.onpointermove = event => {
  if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return;
  const r = hero.getBoundingClientRect();
  const x = (event.clientX-r.left)/r.width - .5;
  const y = (event.clientY-r.top)/r.height - .5;
  chip.style.transform = 'rotateX('+(-14*y)+'deg) rotateY('+(18*x)+'deg)';
};
hero.onpointerleave = () => chip.style.transform = '';



