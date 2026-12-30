export async function copyTextToClipboard(text: string): Promise<void> {
  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      console.warn('Clipboard API không khả dụng, thử phương án sao chép dự phòng:', error);
    }
  }

  const input = document.createElement('textarea');
  input.value = text;
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.left = '-9999px';
  document.body.appendChild(input);

  let copied = false;
  try {
    input.focus();
    input.select();
    input.setSelectionRange(0, text.length);
    copied = document.execCommand('copy');
  } finally {
    input.remove();
  }

  if (!copied) {
    throw new Error('Clipboard copy command returned false');
  }
}
