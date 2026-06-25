/* Ironclad Roofing Co. Interactive Elements */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. CONTACT FORM SUBMISSION
  // ==========================================
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');

  if (form && successMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Scheduling...';
      btn.disabled = true;

      // Simulate network request
      setTimeout(() => {
        form.style.display = 'none';
        successMsg.style.display = 'block';
        btn.disabled = false;
        btn.textContent = originalText;
      }, 1000);
    });
  }
});
