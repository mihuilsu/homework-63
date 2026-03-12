/**
 * Handles login and registration form submissions via fetch.
 * Works for both /login (loginForm) and /register (registerForm).
 */
(function initAuthForms() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const alertContainer = document.getElementById('alertContainer');

  if (loginForm) loginForm.addEventListener('submit', handleSubmit('/api/auth/login'));
  if (registerForm) registerForm.addEventListener('submit', handleSubmit('/api/auth/register'));

  function handleSubmit(endpoint) {
    return async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitBtn = form.querySelector('#submitBtn');

      const username = form.querySelector('#username').value.trim();
      const password = form.querySelector('#password').value;

      setLoading(submitBtn, true);
      clearAlert();

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });

        const data = await res.json();

        if (res.ok && data.success) {
          showAlert(data.message, 'success');
          setTimeout(() => {
            window.location.href = '/dashboard';
          }, 600);
        } else {
          showAlert(data.message || 'Something went wrong.', 'error');
        }
      } catch {
        showAlert('Network error. Please try again.', 'error');
      } finally {
        setLoading(submitBtn, false);
      }
    };
  }

  function setLoading(btn, isLoading) {
    btn.disabled = isLoading;
    btn.textContent = isLoading ? 'Please wait…' : btn.dataset.label || btn.textContent;
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
  }

  function showAlert(message, type) {
    alertContainer.innerHTML = `
      <div class="alert alert-${type}">${message}</div>
    `;
  }

  function clearAlert() {
    alertContainer.innerHTML = '';
  }
})();
