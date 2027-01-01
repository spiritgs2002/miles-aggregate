const wechatButton = document.querySelector('.wechat-copy');
const copyStatus = document.querySelector('.wechat-copy-status');
const accountName = wechatButton.querySelector('span').textContent;
let copyPending = false;

wechatButton.addEventListener('click', async () => {
  if (copyPending) return;

  copyPending = true;
  copyStatus.textContent = '';
  try {
    await navigator.clipboard.writeText(accountName);
    copyStatus.textContent = '已复制';
  } catch {
    copyStatus.textContent = `复制失败，请手动复制：${accountName}`;
  } finally {
    copyPending = false;
  }
});
