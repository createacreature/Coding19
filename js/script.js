const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  // Helper function to close the menu with the fade-out animation
  function closeMenu() {
    if (!navLinks.classList.contains('open')) return;

    navLinks.classList.add('closing');
    menuToggle.classList.remove('active');

    const icon = menuToggle.querySelector('i');
    if (icon) icon.classList.replace('fa-xmark', 'fa-bars');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';

    // Wait for fadeSlideUp animation to finish before hiding
    navLinks.addEventListener('animationend', () => {
      navLinks.classList.remove('open', 'closing');
    }, { once: true });
  }

  // 1. Toggle menu when burger/X button is clicked
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');

    if (!isOpen) {
      // OPENING
      navLinks.classList.remove('closing');
      navLinks.classList.add('open');
      menuToggle.classList.add('active');

      const icon = menuToggle.querySelector('i');
      if (icon) icon.classList.replace('fa-bars', 'fa-xmark');

      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Close navigation menu');
      document.body.style.overflow = 'hidden';
    } else {
      // CLOSING
      closeMenu();
    }
  });

  // 2. Also close smoothly when any link inside the menu is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}
