(() => {
  'use strict';

  const copyButton = document.querySelector('.ax-copy');
  if (copyButton) {
    const command = document.getElementById('ax-install-cmd');
    const feedback = document.getElementById('ax-copy-feedback');
    let timer;

    function copyWithSelection(text) {
      const area = document.createElement('textarea');
      area.value = text;
      area.readOnly = true;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      try {
        area.select();
        area.setSelectionRange(0, text.length);
        return document.execCommand('copy');
      } finally {
        area.remove();
        copyButton.focus({ preventScroll: true });
      }
    }

    async function copyCommand() {
      const text = command.textContent;
      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        try {
          copied = copyWithSelection(text);
        } catch {
          copied = false;
        }
      }

      clearTimeout(timer);
      feedback.toggleAttribute('data-error', !copied);
      if (copied) {
        copyButton.dataset.state = 'copied';
        copyButton.title = 'Copied';
        feedback.textContent = 'Install command copied.';
      } else {
        delete copyButton.dataset.state;
        copyButton.title = 'Copy install command';
        feedback.textContent = 'Select the command to copy it.';
      }
      timer = setTimeout(() => {
        delete copyButton.dataset.state;
        copyButton.title = 'Copy install command';
        feedback.removeAttribute('data-error');
        feedback.textContent = '';
      }, copied ? 2000 : 4000);
    }

    copyButton.addEventListener('click', copyCommand);
    copyButton.hidden = false;
  }

  const demo = document.querySelector('.ax-demo');
  if (!demo) return;

  const tablist = demo.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

  function showStep(index) {
    tabs.forEach((tab, position) => {
      const active = position === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    });
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => showStep(index));
    tab.addEventListener('keydown', (event) => {
      let next = index;
      switch (event.key) {
        case 'ArrowLeft': next = (index - 1 + tabs.length) % tabs.length; break;
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      showStep(next);
      tabs[next].focus();
    });
  });

  showStep(0);
  demo.dataset.ready = '';
  tablist.hidden = false;
})();
