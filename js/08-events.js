// 08. 메뉴와 문의 및 캠페인
$('#menu-open').onclick=()=>openPanel('menu');
$('#contact-open').onclick=e=>{e.preventDefault();openPanel('contact');};
$('#contact-form').onsubmit=e=>{e.preventDefault();e.target.reset();closeAll();notice('문의 양식 작성 시연 완료 (실제 전송되지 않음).');};
$('#film-open').onclick=()=>openPanel('campaign');
// 홍보 이미지와 제목을 포함한 배너 전체를 클릭할 수 있습니다.
$('#film').addEventListener('click', (event) => {
  if (!event.target.closest('#film-open')) openPanel('campaign');
});
updateCart();
