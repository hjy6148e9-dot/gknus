// 04. 상품 목록 이동
// 상품을 PC에서는 3개씩, 작은 화면에서는 1개씩 묶음
function showPage(index) {
  page = Math.max(0, Math.min(pages - 1, index));
  $('#product-track').style.setProperty('--product-index', page);
  $('#page-number').textContent = String(page + 1).padStart(2,'0') + ' / ' + String(pages).padStart(2,'0');
  $('#product-prev').disabled = page === 0;
  $('#product-next').disabled = page === pages - 1;
  $$('.product-page').forEach((el,i) => { el.inert = i !== page; });
}
function groupProducts() {
  const count = window.innerWidth <= 600 ? 1 : 3;
  const track = $('#product-track');
  track.replaceChildren();
  for (let i=0; i<cards.length; i+=count) {
    const group = document.createElement('div');
    group.className = 'product-page';
    cards.slice(i,i+count).forEach(card => group.append(card));
    track.append(group);
  }
  pages = Math.ceil(cards.length / count);
  showPage(0);
}
groupProducts();
window.matchMedia('(max-width: 600px)').addEventListener('change', groupProducts);
$('#product-prev').onclick = () => showPage(page - 1);
$('#product-next').onclick = () => showPage(page + 1);

