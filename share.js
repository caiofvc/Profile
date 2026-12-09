const shareButton = document.querySelector('#share');
const statusMessage = document.querySelector('#status');
const copyPanel = document.querySelector('#copy-panel');
const profileUrl = document.querySelector('#profile-url');

shareButton.addEventListener('click', async () => {
  statusMessage.textContent = '';
  copyPanel.hidden = true;

  if (!['http:', 'https:'].includes(location.protocol)) {
    statusMessage.textContent = 'Abra o perfil em um endereço web para compartilhá-lo.';
    return;
  }

  const url = location.origin + location.pathname;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    statusMessage.textContent = 'Link copiado!';
  } catch {
    profileUrl.value = url;
    copyPanel.hidden = false;
    profileUrl.focus();
    profileUrl.select();
  }
});
