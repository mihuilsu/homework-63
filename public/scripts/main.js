// Apply stored theme on page load before any flash
(function applyStoredTheme() {
  const stored = document.cookie
    .split('; ')
    .find((row) => row.startsWith('userTheme='));

  if (stored) {
    const theme = stored.split('=')[1];
    document.body.className = document.body.className
      .replace(/theme-\w+/g, '')
      .trim();
    document.body.classList.add(`theme-${theme}`);
  }
})();

// Logout handler — clears authToken cookie via API
document.querySelectorAll('#logoutBtn, #logoutAction').forEach((btn) => {
  btn?.addEventListener('click', async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/';
    } catch (err) {
      console.error('Logout failed:', err);
    }
  });
});
