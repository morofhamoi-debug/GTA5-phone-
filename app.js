(() => {
  const home = document.getElementById('homeScreen');
  const appScreen = document.getElementById('appScreen');
  const appTitle = document.getElementById('appTitle');
  const backButton = document.getElementById('appBack');

  function vibrate() {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(12); } catch (_) {}
    }
  }

  function openApp(name) {
    vibrate();
    appTitle.textContent = name;
    home.hidden = true;
    appScreen.hidden = false;
    history.pushState({ app: name }, '', '#app');
  }

  function goHome() {
    home.hidden = false;
    appScreen.hidden = true;
  }

  document.querySelectorAll('.hotspot').forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.action;
      if (action === 'back') {
        vibrate();
        goHome();
        return;
      }
      openApp(button.dataset.app || 'Приложение');
    });
  });

  backButton.addEventListener('click', () => {
    vibrate();
    goHome();
    if (location.hash === '#app') history.replaceState({}, '', location.pathname + location.search);
  });

  window.addEventListener('popstate', goHome);
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !appScreen.hidden) goHome();
  });
})();