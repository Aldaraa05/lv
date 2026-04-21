// Scroll strip controls
const strip = document.getElementById('scrollStrip');
const scrollLeftBtn = document.getElementById('scrollLeft');
const scrollRightBtn = document.getElementById('scrollRight');

if (scrollLeftBtn && strip) {
  scrollLeftBtn.addEventListener('click', () => {
    strip.scrollBy({ left: -290, behavior: 'smooth' });
  });
}

if (scrollRightBtn && strip) {
  scrollRightBtn.addEventListener('click', () => {
    strip.scrollBy({ left: 290, behavior: 'smooth' });
  });
}

// Intersection Observer fade-up
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Hero dot cycling
const dots = document.querySelectorAll('.dot');
if (dots.length > 0) {
  let current = 0;
  setInterval(() => {
    dots[current].classList.remove('active');
    current = (current + 1) % dots.length;
    dots[current].classList.add('active');
  }, 3500);
}

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    if (emailInput && emailInput.value.trim()) {
      alert('Мэдээллийн хуудаст амжилттай бүртгүүллээ! Таны имэйл: ' + emailInput.value);
      emailInput.value = '';
    } else {
      alert('Имэйл хаягаа оруулна уу');
    }
  });
}

// Add hover effects for product cards
const productCards = document.querySelectorAll('.editorial-card, .scroll-card');
productCards.forEach(card => {
  card.addEventListener('click', () => {
    console.log('Бүтээгдэхүүний дэлгэрэнгүй хуудас руу шилжих');
  });
});

// Simple image error handling - if any image fails to load, show fallback gradient
const allImages = document.querySelectorAll('img');
allImages.forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const parent = img.parentElement;
    if (parent && parent.classList.contains('img-placeholder')) {
      parent.classList.add('p1');
    }
  });
});