document.addEventListener('DOMContentLoaded', () => {
  const tabList = document.querySelector('.file-tabs');
  if (!tabList) return;

  const tabs = tabList.querySelectorAll('.file-tab');
  const panels = document.querySelectorAll('.tab-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });

      panels.forEach((p) => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });

    tab.addEventListener('keydown', (e) => {
      const tabsArray = Array.from(tabs);
      const index = tabsArray.indexOf(tab);
      let next = null;

      if (e.key === 'ArrowRight') next = tabsArray[index + 1];
      if (e.key === 'ArrowLeft') next = tabsArray[index - 1];

      if (next) {
        e.preventDefault();
        next.focus();
        next.click();
      }
    });
  });
});
