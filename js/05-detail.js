// 05. 상품 상세 정보
// HTML 카드의 상품 정보를 읽어 상세 정보에 표시
function readProduct(card) {
  return {name:card.querySelector('h3').textContent, en:card.querySelector('.product-info p').textContent, image:card.querySelector('img').getAttribute('src'), color:card.dataset.color, price:Number(card.dataset.price)};
}
function showDetail(card) {
  selected = readProduct(card);
  $('#detail-name').textContent = selected.name;
  $('#detail-en').textContent = selected.en;
  $('#detail-price').textContent = price(selected.price);
  $('#detail-color').textContent = selected.color;
  $('#detail-image').src = selected.image;
  $('#detail-image').alt = selected.name;
  $('#size').value = '270';
  openPanel('detail');
  $('.product-modal').scrollTop = 0;
  $('.product-detail').scrollTop = 0;
}
// 사진, 상품명, 자세히 보기 버튼 모두 같은 상품 상세 창을 엽니다.
cards.forEach(card => card.addEventListener('click', () => showDetail(card)));

