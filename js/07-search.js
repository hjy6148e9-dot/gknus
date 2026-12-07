// 07. 상품 검색
// 상품명 검색: 결과를 클릭하면 상세 정보가 열림
function searchProducts() {
  const term=$('#search-input').value.trim().toLowerCase();
  const results=$('#search-results'); results.replaceChildren();
  const found=cards.filter(card=>{const p=readProduct(card);return (p.name+' '+p.en+' '+p.color).toLowerCase().includes(term);});
  found.forEach(card=>{const p=readProduct(card);const button=document.createElement('button');button.textContent=p.name+' · '+price(p.price);button.onclick=()=>showDetail(card);results.append(button);});
  if(!found.length) results.textContent='검색 결과가 없습니다.';
}
$('#search-open').onclick=()=>{openPanel('search');$('#search-input').focus();searchProducts();};
$('#search-input').oninput=searchProducts;
