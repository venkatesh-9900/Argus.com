// Hero scroll + parallax + fade animations
const heroContent = document.querySelector('.hero-content');
const fadeElements = document.querySelectorAll('.fade-element');
const heroSection = document.querySelector('.hero');

// Animate hero and nav elements on load
window.addEventListener('load', () => {
  setTimeout(() => {
    heroContent.classList.add('visible');
    fadeElements.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 120);
    });
  }, 200);
});

// Reapply animation if scrolled into view
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;

  const heroTop = heroContent.getBoundingClientRect().top;
  if (heroTop < windowHeight - 150) {
    heroContent.classList.add('visible');
  }

  // Parallax effect on background
  const parallaxSpeed = 0.35; // adjust for more or less motion
  heroSection.style.setProperty('--scroll', scrollY * parallaxSpeed + 'px');
  heroSection.querySelector('::before'); // trigger repaint
});

// Smooth parallax effect
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  const offset = window.scrollY * 0.4;
  hero.style.setProperty('--y', `${offset}px`);
  hero.style.transform = `translateY(${offset * 0.05}px)`;
  document.querySelector('.hero::before'); // ensure re-render
});
// Animate create-section on scroll
const createSection = document.querySelector('.create-section');

window.addEventListener('scroll', () => {
  const sectionTop = createSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 150) {
    createSection.style.transition = 'all 1s ease';
    createSection.style.opacity = '1';
    createSection.style.transform = 'translateY(0)';
  }
});

// Initialize hidden state
createSection.style.opacity = '0';
createSection.style.transform = 'translateY(60px)';

// Toggle glass upload popup + animate plus icon
const plusBtn = document.getElementById('plusBtn');
const uploadPopup = document.getElementById('uploadPopup');
let popupOpen = false;

plusBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  popupOpen = !popupOpen;

  // Toggle visibility and animation
  uploadPopup.style.display = popupOpen ? 'flex' : 'none';
  plusBtn.classList.toggle('open', popupOpen);
});

// Close popup when clicking outside
document.addEventListener('click', (e) => {
  if (!uploadPopup.contains(e.target) && e.target !== plusBtn) {
    uploadPopup.style.display = 'none';
    plusBtn.classList.remove('open');
    popupOpen = false;
  }
});
// ====== ANIMATED PLACEHOLDER (Typing Effect) ======
const ideaInput = document.getElementById('ideaInput');

// Example ideas to show
const exampleIdeas = [
  "Generate a cinematic mango advertisement",
  "Design a futuristic AI control interface",
  "Make a product photo for my clothing brand",
  "Write a story about a robot who learns to dream",
  "Create a logo concept for a space exploration startup",
  "Design a luxury e-commerce landing page",
  "Generate a 3D animation of fruits floating in air"
];

let ideaIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 80;  // speed of typing
let deletingSpeed = 50; // speed of deleting
let delayBetween = 1500; // pause before deleting next text
let typingInterval;

function typeExample() {
  const currentText = exampleIdeas[ideaIndex];
  
  if (!isDeleting) {
    ideaInput.setAttribute("placeholder", currentText.substring(0, charIndex + 1));
    charIndex++;

    if (charIndex === currentText.length) {
      isDeleting = true;
      clearInterval(typingInterval);
      setTimeout(() => typingInterval = setInterval(typeExample, deletingSpeed), delayBetween);
    }
  } else {
    ideaInput.setAttribute("placeholder", currentText.substring(0, charIndex - 1));
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      ideaIndex = (ideaIndex + 1) % exampleIdeas.length;
      clearInterval(typingInterval);
      typingInterval = setInterval(typeExample, typingSpeed);
    }
  }
}

// Start animation when loaded
window.addEventListener('load', () => {
  typingInterval = setInterval(typeExample, typingSpeed);
});

// Stop typing animation when user interacts
ideaInput.addEventListener('focus', () => clearInterval(typingInterval));
ideaInput.addEventListener('input', () => clearInterval(typingInterval));

// Duplicate ribbon for seamless infinite scroll
const ribbonTrack = document.querySelector('.ribbon-track');
if (ribbonTrack) {
  const clone = ribbonTrack.innerHTML;
  ribbonTrack.innerHTML += clone;
}
// Restart videos on hover (optional, for smoother looping)
document.querySelectorAll('.news-video video').forEach(video => {
  video.addEventListener('mouseenter', () => video.play());
});
// Proximity hover animation for news cards
// Proximity hover for videos
document.querySelectorAll('.news-highlight-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `rotateY(${x / 40}deg) rotateX(${y / -40}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateY(0) rotateX(0)';
  });
});
// Scroll-fade animation for news cards
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // reveal once
      }
    });
  },
  { threshold: 0.2 } // triggers when 20% of card is visible
);

document.querySelectorAll(".news-highlight-card").forEach(card => {
  observer.observe(card);
});
// Scroll-fade animation for showcase videos
document.querySelectorAll(".showcase-card").forEach((card, i) => {
  card.style.opacity = 0;
  card.style.transform = "translateY(40px)";
  card.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const showcaseObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
      showcaseObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".showcase-card").forEach(card => {
  showcaseObserver.observe(card);
});
// =============================
// VIDEO POPUP FUNCTIONALITY
// =============================
const videoPopup = document.getElementById("videoPopup");
const popupVideo = document.getElementById("popupVideo");
const closePopup = document.getElementById("closePopup");

// Attach play button event listeners
document.querySelectorAll(".play-btn").forEach((button, index) => {
  button.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent parent click events

    // Find the video source from the corresponding showcase-card
    const card = button.closest(".showcase-card");
    const videoSrc = card.querySelector("video source").getAttribute("src");

    // Set and show popup video
    popupVideo.src = videoSrc;
    videoPopup.classList.add("active");
    popupVideo.play();
  });
});

// Close popup when clicking X
closePopup.addEventListener("click", () => {
  videoPopup.classList.remove("active");
  popupVideo.pause();
  popupVideo.src = "";
});

// Close popup when clicking outside video area
videoPopup.addEventListener("click", (e) => {
  if (e.target === videoPopup) {
    videoPopup.classList.remove("active");
    popupVideo.pause();
    popupVideo.src = "";
  }
});


