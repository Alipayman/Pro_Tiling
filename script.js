const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const navDropdown = document.querySelector('.nav-dropdown');
const dropdownToggle = document.querySelector('.dropdown-toggle');

function closeMenu() {
  if (navMenu) navMenu.classList.remove('open');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  if (navDropdown) navDropdown.classList.remove('open');
  if (dropdownToggle) dropdownToggle.setAttribute('aria-expanded', 'false');
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    if (!isOpen && navDropdown && dropdownToggle) {
      navDropdown.classList.remove('open');
      dropdownToggle.setAttribute('aria-expanded', 'false');
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

if (navDropdown && dropdownToggle) {
  dropdownToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = navDropdown.classList.toggle('open');
    dropdownToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (!navDropdown.contains(event.target)) {
      navDropdown.classList.remove('open');
      dropdownToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  if (Math.abs(window.scrollY - lastScrollY) > 12) {
    closeMenu();
    lastScrollY = window.scrollY;
  }
});

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach(item => revealObserver.observe(item));

const form = document.getElementById('quoteForm');
if (form) {
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Website enquiry - ${data.get('service')}`);
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\n` +
    `Email: ${data.get('email')}\n` +
    `Phone: ${data.get('phone')}\n` +
    `Service: ${data.get('service')}\n\n` +
    `Message:\n${data.get('message')}`
  );
  window.location.href = `mailto:info@pro-tiling.com.au?subject=${subject}&body=${body}`;
});
}

// Gallery image zoom lightbox
const galleryImages = document.querySelectorAll('.gallery-card img');

if (galleryImages.length) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML = `
    <div class="lightbox-inner" role="dialog" aria-modal="true" aria-label="Gallery image preview">
      <button class="lightbox-close" type="button" aria-label="Close image preview">×</button>
      <img src="" alt="" />
      <p class="lightbox-caption"></p>
    </div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  function openLightbox(image) {
    const caption = image.closest('figure')?.querySelector('figcaption')?.textContent || image.alt || 'Gallery image';
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImage.src = '';
  }

  galleryImages.forEach((image) => {
    image.addEventListener('click', () => openLightbox(image));
    image.closest('.gallery-card')?.setAttribute('tabindex', '0');
    image.closest('.gallery-card')?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(image);
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
}
