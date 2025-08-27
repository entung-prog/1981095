const toggle = document.getElementById("themeToggle");
const body = document.body;

// cek default system theme
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  body.classList.add("dark");
  toggle.textContent = "☀";
}

toggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  toggle.textContent = body.classList.contains("dark") ? "☀" : "☾";
});

// CTA button smooth scroll ke produk
const ctaBtn = document.querySelector(".cta-btn");
if (ctaBtn) {
  ctaBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("#products").scrollIntoView({ 
      behavior: "smooth" 
    });
  });
}

const srElements = document.querySelectorAll('.scroll-reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

srElements.forEach(el => observer.observe(el));

function animateCounter(id, start, end, duration) {
  let obj = document.getElementById(id);
  let startTimestamp = null;

  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);

    obj.textContent = Math.floor(progress * (end - start) + start);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

// jalankan setelah halaman load
document.addEventListener("DOMContentLoaded", () => {
  animateCounter("counter", 1, 198, 1500); // 1 → 198 dalam 1.5 detik
});
