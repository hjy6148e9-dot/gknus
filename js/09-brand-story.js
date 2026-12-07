// 09. 브랜드 스토리: 현재 위치에서 대화상자를 열고 닫기
const brandStoryDialog = $('#brand-story-dialog');
const brandStoryOpen = $('#brand-story-open');
let brandStoryPreviousOverflow = '';
let brandStoryReturnFocus = brandStoryOpen;

$$('[data-brand-story-trigger]').forEach((trigger) => trigger.addEventListener('click', () => {
  if (brandStoryDialog.open) return;
  closeAll();
  brandStoryReturnFocus = trigger;
  brandStoryPreviousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  brandStoryDialog.showModal();
  brandStoryDialog.scrollTop = 0;
}));

$('#brand-story-close').addEventListener('click', () => brandStoryDialog.close());

brandStoryDialog.addEventListener('click', (event) => {
  if (event.target !== brandStoryDialog) return;
  const bounds = brandStoryDialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
    event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) brandStoryDialog.close();
});

brandStoryDialog.addEventListener('close', () => {
  document.body.style.overflow = brandStoryPreviousOverflow;
  brandStoryReturnFocus.focus({ preventScroll: true });
});
