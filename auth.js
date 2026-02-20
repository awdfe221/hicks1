// Get both forms from the authentication page.
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');

/**
 * Helper for simple validation feedback using browser APIs.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function isFormValid(form) {
  // reportValidity() shows built-in messages in a beginner-friendly way.
  return form.reportValidity();
}

// Registration simulation: validate, store local mock data, redirect.
if (registerForm) {
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!isFormValid(registerForm)) return;

    // Save basic demo profile in localStorage to simulate account creation.
    const formData = new FormData(registerForm);
    const demoUser = {
      name: formData.get('name'),
      email: formData.get('email'),
    };
    localStorage.setItem('demoUser', JSON.stringify(demoUser));

    // Redirect to the payment page.
    window.location.href = 'payment.html';
  });
}

// Login simulation: validate and redirect without backend calls.
if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!isFormValid(loginForm)) return;

    // Optionally keep last login email for demo display/debug.
    const formData = new FormData(loginForm);
    localStorage.setItem('lastLoginEmail', String(formData.get('email') || ''));

    // Redirect to the same payment page flow.
    window.location.href = 'payment.html';
  });
}
