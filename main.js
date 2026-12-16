// ===== 1. Menu toggle (phone) =====
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('main-nav');

menuBtn.addEventListener('click', function () {
  nav.classList.toggle('open');                       // add/remove class "open"
  const isOpen = nav.classList.contains('open');
  menuBtn.setAttribute('aria-expanded', isOpen);      // for accessibility
});

// ===== 2. Contact form validation =====
const form = document.getElementById('contact-form');

if (form) {                                           // run only on contact page
  form.addEventListener('submit', function (event) {
    event.preventDefault();                           // stop page reload
    let valid = true;

    // go through each field and check it is not empty
    ['name', 'email', 'subject', 'message'].forEach(function (id) {
      const field = document.getElementById(id);
      const error = document.getElementById(id + '-error');
      error.textContent = '';
      if (field.value.trim() === '') {
        error.textContent = 'هذا الحقل مطلوب';
        valid = false;
      }
    });

    // simple email check: must contain @ and a dot
    const email = document.getElementById('email');
    if (email.value.trim() !== '' && !/^\S+@\S+\.\S+$/.test(email.value)) {
      document.getElementById('email-error').textContent = 'البريد الإلكتروني غير صحيح';
      valid = false;
    }

    const msg = document.getElementById('form-msg');
    if (valid) {
      msg.textContent = 'تم إرسال رسالتك بنجاح، شكراً لك!';
      form.reset();
    } else {
      msg.textContent = '';
    }
  });
}
