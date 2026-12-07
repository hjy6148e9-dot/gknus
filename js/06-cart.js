// 06. 장바구니
// 장바구니: 상품과 사이즈 저장, 합계 계산, 삭제
function updateCart() {
  const list = $('#cart-list');
  list.replaceChildren();
  if (!cart.length) { const empty = document.createElement('p'); empty.className='empty-cart'; empty.textContent='아직 담은 상품이 없습니다.'; list.append(empty); }
  cart.forEach((item,i) => {
    const row = document.createElement('div'); row.className='cart-item';
    const image = document.createElement('img'); image.src=item.image; image.alt=item.name;
    const text = document.createElement('div');
    const name = document.createElement('strong'); name.textContent=item.name;
    const info = document.createElement('span'); info.textContent=item.size+' mm · '+price(item.price);
    const remove = document.createElement('button'); remove.textContent='삭제'; remove.onclick=()=>{cart.splice(i,1);updateCart();};
    text.append(name,info); row.append(image,text,remove); list.append(row);
  });
  $('#cart-count').textContent=cart.length;
  $('#cart-total').textContent=price(cart.reduce((sum,item)=>sum+item.price,0));
  $('#checkout').disabled=cart.length===0;
}
$('#purchase-form').onsubmit = e => { e.preventDefault(); if (!selected) return; cart.push({...selected,size:$('#size').value}); updateCart(); openPanel('cart'); notice('장바구니에 담았습니다.'); };
$('#cart-open').onclick=()=>{updateCart();openPanel('cart');};
$('#checkout').onclick=()=>notice('교육용 구매 시연입니다. 실제 결제는 진행되지 않습니다.');

