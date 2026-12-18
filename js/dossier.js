document.addEventListener('DOMContentLoaded', () => {
  const tabList = document.querySelector('.file-tabs');
  if (!tabList) return;

  const tabs = tabList.querySelectorAll('.file-tab');
  const panels = document.querySelectorAll('.tab-panel');

  tabs.forEach((tab) => {
    tab.setAttribute('aria-controls', 'tab-' + tab.dataset.tab);
    tab.tabIndex = tab.classList.contains('active') ? 0 : -1;
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
        t.tabIndex = -1;
      });

      panels.forEach((p) => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      tab.tabIndex = 0;

      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });

    tab.addEventListener('keydown', (e) => {
      const tabsArray = Array.from(tabs);
      const index = tabsArray.indexOf(tab);
      let next = null;

      if (e.key === 'ArrowRight') next = tabsArray[(index + 1) % tabsArray.length];
      if (e.key === 'ArrowLeft') next = tabsArray[(index - 1 + tabsArray.length) % tabsArray.length];

      if (e.key === 'Home') next = tabsArray[0];
      if (e.key === 'End') next = tabsArray[tabsArray.length - 1];
      if (next) {
        e.preventDefault();
        next.focus();
        next.click();
      }
    });
  });
  const initial = Array.from(tabs).find(t => location.hash === "#" + t.dataset.tab);
  if (initial) initial.click();
});
