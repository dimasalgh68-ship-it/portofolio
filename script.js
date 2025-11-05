const glitchChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const glitchText = document.getElementById("glitch-text");
const originalText = glitchText.textContent;

// Intersection Observer for scroll-triggered animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe sections for fade-in
document.querySelectorAll('.about, .work, .skill-card, .project-card').forEach(section => {
  observer.observe(section);
});

// Enhanced glitch effect with color changes
function glitchEffect() {
  const letters = originalText.split("");
  const glitch = letters.map((char, i) => {
    if (Math.random() < 0.15) {
      const randomChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
      return `<span style="color: ${getRandomColor()};">${randomChar}</span>`;
    }
    return char;
  });
  glitchText.innerHTML = glitch.join("");
}

function getRandomColor() {
  const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Trigger glitch on hover
glitchText.addEventListener('mouseenter', () => {
  glitchEffect();
  setTimeout(glitchEffect, 100);
  setTimeout(glitchEffect, 200);
});

// Dark mode toggle
const darkModeToggle = document.createElement('button');
darkModeToggle.textContent = '🌙';
darkModeToggle.style.position = 'fixed';
darkModeToggle.style.top = '1rem';
darkModeToggle.style.right = '1rem';
darkModeToggle.style.zIndex = '1000';
darkModeToggle.style.background = 'transparent';
darkModeToggle.style.border = 'none';
darkModeToggle.style.fontSize = '1.5rem';
darkModeToggle.style.cursor = 'pointer';
document.body.appendChild(darkModeToggle);

let isDarkMode = false;
darkModeToggle.addEventListener('click', () => {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle('dark-mode');
  darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// Form validation and submission
const contactForm = document.querySelector('form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Simulate form submission
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
  });
}

// Initial glitch effect
setInterval(glitchEffect, 3000);
