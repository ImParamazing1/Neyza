(function () {
  try {
    var root = document.documentElement;
    // Mixed editorial black, white, and electric-blue system is the default experience.
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
    try {
      localStorage.setItem('neyza-theme', 'light');
    } catch (e) {}
  } catch (e) {
    document.documentElement.classList.remove('dark');
  }
})();
