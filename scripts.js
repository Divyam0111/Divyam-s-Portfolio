// Smooth scroll for navbar links
/*document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    if (this.hash !== '') {
      e.preventDefault();
      const hash = this.hash;
      document.querySelector(hash).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for contacting me! I will get back to you soon.');
  this.reset();
});*/
// Animate Contact Section on Scroll
const contactSection = document.getElementById('contact');

function animateContact() {
  const sectionPos = contactSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2;

  if (sectionPos < screenPos) {
    contactSection.classList.add('animate');
  }
}

// Run on scroll
window.addEventListener('scroll', animateContact);

// Also run on page load in case section is already in view
window.addEventListener('load', animateContact);
