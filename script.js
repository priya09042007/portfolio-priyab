// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 18,
        behavior: 'smooth'
      });
    }
  });
});

// Contact form submit handler
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // Show success message
  const successMessage = document.getElementById('successMessage');
  successMessage.style.display = 'block';

  // Reset the form
  this.reset();

  // Hide success message after 3 seconds
  setTimeout(() => {
    successMessage.style.display = 'none';
  }, 3000);
});
