
const elements = document.querySelectorAll('.fade-in, .fade-up');

function reveal() {
  elements.forEach(el => {
    const rect = el.getBoundingClientRect().top;
    if (rect < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener('scroll', reveal);
reveal();