(() => {
  'use strict';
  const button = document.querySelector('.ax-copy');
  if (!button) return;
  const feedback = document.getElementById('ax-copy-feedback');
  const text = button.dataset.copyText || 'python -m pip install aplexer';
  let timer;

  async function copy() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.append(area);
        area.select();
        document.execCommand('copy');
        area.remove();
      }
      if (feedback) {
        feedback.hidden = false;
        button.setAttribute('aria-label', 'Install command copied to clipboard');
      } else {
        button.textContent = 'Copied';
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (feedback) feedback.hidden = true;
        else button.textContent = 'Copy';
        button.removeAttribute('aria-label');
      }, 2000);
    } catch {
      button.textContent = 'Copy failed';
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = 'Copy'; }, 2000);
    }
  }

  button.addEventListener('click', copy);
})();
