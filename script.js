const text = ["Frontend Developer", "Web Designer", "App Developer"];
let index = 0;
let charIndex = 0;
let currentText = "";
let typing = true;

function typeEffect() {
  const span = document.querySelector(".typing-text");
  if (typing) {
    currentText = text[index].slice(0, ++charIndex);
    span.textContent = currentText;
    if (currentText.length === text[index].length) {
      typing = false;
      setTimeout(typeEffect, 1500);
    } else {
      setTimeout(typeEffect, 100);
    }
  } else {
    currentText = text[index].slice(0, --charIndex);
    span.textContent = currentText;
    if (charIndex === 0) {
      typing = true;
      index = (index + 1) % text.length;
    }
    setTimeout(typeEffect, 50);
  }
}

// Smooth scroll for navigation
document.querySelectorAll('nav ul li a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});

// Animate skill bars on scroll
function animateSkillBars() {
  const skillFills = document.querySelectorAll('.skill-fill');
  skillFills.forEach(fill => {
    const rect = fill.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      fill.style.width = fill.style.width || '0%';
    }
  });
}

// Fade in sections on scroll
function fadeInOnScroll() {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }
  });
}

// Initialize animations
function initAnimations() {
  // Set initial opacity and transform for sections
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Trigger initial animations
  fadeInOnScroll();
  animateSkillBars();

  // Add scroll event listeners
  window.addEventListener('scroll', fadeInOnScroll);
  window.addEventListener('scroll', animateSkillBars);
}

document.addEventListener("DOMContentLoaded", function() {
  typeEffect();
  initAnimations();
  initSlowMotionAnimations();
  initScrollToTopButton();
});

// Slow-motion animations for sections and fonts on page load
function initSlowMotionAnimations() {
  // Set initial opacity and transform for sections
  const sections = document.querySelectorAll('section');
  sections.forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 2s ease-out, transform 2s ease-out';
    section.style.transitionDelay = `${index * 0.3}s`;
  });

  // Set initial opacity and transform for headings
  const headings = document.querySelectorAll('h1, h2, h3');
  headings.forEach((heading, index) => {
    heading.style.opacity = '0';
    heading.style.transform = 'translateY(30px)';
    heading.style.transition = 'opacity 1.5s ease-out, transform 1.5s ease-out';
    heading.style.transitionDelay = `${index * 0.2}s`;
  });

  // Trigger animations after a short delay
  setTimeout(() => {
    sections.forEach(section => {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    });
    headings.forEach(heading => {
      heading.style.opacity = '1';
      heading.style.transform = 'translateY(0)';
    });
  }, 100);
}

// Scroll to Top Button functionality
function initScrollToTopButton() {
  const scrollToTopBtn = document.getElementById('scrollToTopBtn');

  // Show/hide button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.classList.add('show');
    } else {
      scrollToTopBtn.classList.remove('show');
    }
  });

  // Scroll to top when button is clicked
  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
