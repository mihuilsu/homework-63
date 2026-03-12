/**
 * Theme selection page — handles clicking a theme card,
 * saving the preference via POST /api/theme, and updating the UI.
 */
(function initThemeSelector() {
  const statusEl = document.getElementById('themeStatus');

  document.querySelectorAll('.theme-card').forEach((card) => {
    card.addEventListener('click', async () => {
      const theme = card.dataset.theme;

      try {
        const res = await fetch('/api/theme', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ theme }),
        });

        const data = await res.json();

        if (res.ok && data.success) {
          // Update body theme class immediately
          document.body.className = document.body.className
            .replace(/theme-\w+/g, '')
            .trim();
          document.body.classList.add(`theme-${theme}`);

          // Update active card state
          document.querySelectorAll('.theme-card').forEach((c) => {
            c.classList.remove('active');
            const badge = c.querySelector('.theme-badge');
            if (badge) badge.remove();
          });

          card.classList.add('active');
          card.insertAdjacentHTML(
            'beforeend',
            '<span class="theme-badge">✓ Active</span>'
          );

          showStatus(data.message, 'success');
        } else {
          showStatus(data.message || 'Failed to save theme.', 'error');
        }
      } catch {
        showStatus('Network error. Please try again.', 'error');
      }
    });
  });

  function showStatus(message, type) {
    statusEl.textContent = message;
    statusEl.className = `alert alert-${type}`;
    statusEl.style.display = 'block';
    setTimeout(() => {
      statusEl.style.display = 'none';
    }, 3000);
  }
})();
