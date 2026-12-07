// 03. 메인 배너
// 메인 배너 세 장을 순서대로 표시
const headlines = [['gknus조선 2026','전통을','뛰어넘다'],['KOREA LIMITED','한계를','신어라'],['CAMPAIGN','조선,','날아오르다']];
function showBanner(index) {
  banner = (index + 3) % 3;
  $$('.hero-slide').forEach((el,i) => {
    el.classList.toggle('is-active', i === banner);
    el.inert = i !== banner;
  });
  $$('.hero-dots button').forEach((el,i) => el.classList.toggle('is-active', i === banner));
  $('#hero-eyebrow').textContent = headlines[banner][0];
  $('#hero-title').innerHTML = '<span>' + headlines[banner][1] + '</span><span>' + headlines[banner][2] + '</span>';
  $('.hero-copy').classList.toggle('hero-copy--left', banner === 1);
  $('.hero-copy').classList.toggle('hero-copy--right', banner !== 1);
  $('.hero-copy').classList.toggle('hero-copy--campaign', banner === 2);
  $('.hero-copy').classList.toggle('hero-copy--interactive', banner !== 0);
  const link = $('#hero-cta');
  link.hidden = banner === 0;
  if (banner === 0) link.removeAttribute('href');
  else link.href = banner === 2 ? '#film' : '#limited';
  link.textContent = banner === 2 ? '홍보영상 보기 ›' : '컬렉션 보기 ›';
}
$('#hero-prev').onclick = () => showBanner(banner - 1);
$('#hero-next').onclick = () => showBanner(banner + 1);
$$('.hero-dots button').forEach((btn,i) => btn.onclick = () => showBanner(i));

// 배너 문구 주변을 눌러도 현재 배너의 목적지로 이동합니다.
$('.hero-copy').addEventListener('click', (event) => {
  if (banner === 0) return;
  if (!event.target.closest('a, button')) $('#hero-cta').click();
});

