document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach((link) => {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 640) {
        window.scrollBy(0, -80);
      }
    });
  });
});
