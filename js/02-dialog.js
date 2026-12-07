// 02. 팝업 열고 닫기
// 팝업 열기/닫기
function closeAll() {
  panels.forEach(id => { const el = document.getElementById(id); el.hidden = true; el.classList.remove('is-open'); });
}
function openPanel(id) {
  closeAll();
  const el = document.getElementById(id);
  el.hidden = false;
  el.classList.add('is-open');
  const focus = el.querySelector('input, button');
  if (focus) focus.focus();
}
function notice(message) {
  $('#toast').textContent = message;
  $('#toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').hidden = true, 3000);
}
$$('[data-close]').forEach(btn => btn.addEventListener('click', closeAll));
$$('.overlay').forEach(el => el.addEventListener('click', e => { if (e.target === el) closeAll(); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
window.addEventListener('scroll', () => $('.topbar').classList.toggle('topbar--scrolled', window.scrollY > 30));

