// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

// Close the menu after choosing a link (mobile)
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  });
});

// Highlight the nav link for the section on screen
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach((s) => observer.observe(s));

// Show a placeholder when an image file is missing
function onMissing(img, makeBox) {
  const swap = () => img.replaceWith(makeBox());
  if (img.complete && img.naturalWidth === 0) swap();
  else img.addEventListener('error', swap);
}

document.querySelectorAll('img.project-shot').forEach((img) => {
  onMissing(img, () => {
    const box = document.createElement('div');
    box.className = 'shot-placeholder';
    box.textContent = `Add screenshot: ${img.getAttribute('src')}`;
    return box;
  });
});

// Profile photo: show initials until assets/img/profile.jpg is added
document.querySelectorAll('img.profile-photo').forEach((img) => {
  onMissing(img, () => {
    const box = document.createElement('div');
    box.className = 'profile-placeholder';
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', 'Profile photo placeholder');
    box.textContent = 'HB';
    return box;
  });
});

// Current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// Click a project screenshot to see it full size
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img alt="">';
document.body.appendChild(lightbox);
const bigImg = lightbox.querySelector('img');
const closeBox = () => lightbox.classList.remove('open');
lightbox.addEventListener('click', closeBox);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBox(); });
document.querySelectorAll('img.project-shot').forEach((img) => {
  img.tabIndex = 0;
  const open = () => { bigImg.src = img.src; bigImg.alt = img.alt; lightbox.classList.add('open'); };
  img.addEventListener('click', open);
  img.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
});

// Loading screen: count up to 100%, then slide away once the page has loaded
const loader = document.querySelector('.loader');
if (loader) {
  const fill = loader.querySelector('.loader-bar span');
  const minTime = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1500;
  const start = performance.now();
  let loaded = document.readyState === 'complete';
  let finished = false;
  window.addEventListener('load', () => { loaded = true; });
  const finish = () => {
    if (finished) return;
    finished = true;
    fill.style.width = '100%';
    setTimeout(() => {
      loader.classList.add('done');
      document.body.classList.remove('loading');
      setTimeout(() => loader.remove(), 900);
    }, 250);
  };
  const tick = () => {
    if (finished) return;
    const t = Math.min((performance.now() - start) / Math.max(minTime, 1), 1);
    const shown = Math.floor((loaded ? t : Math.min(t, .9)) * 100);
    fill.style.width = shown + '%';
    if (loaded && t >= 1) finish(); else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  setTimeout(finish, 4000); // never block the page for long
}

// Scroll progress bar
const bar = document.querySelector('.scroll-progress');
const updateBar = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
};
window.addEventListener('scroll', updateBar, { passive: true });
updateBar();

// Fade sections in as they come into view
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObs.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.section .container').forEach((el) => {
    el.classList.add('reveal');
    revealObs.observe(el);
  });
}
