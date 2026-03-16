/* ===================================================================
   MAIN.JS — Loads components, shared utilities, header interactivity
   =================================================================== */

const API_BASE = 'https://aquamarine-hippopotamus-497805.hostingersite.com';

/* ─── Load HTML Components ──────────────────────────────────────────── */
async function loadComponent(containerId, filePath) {
  try {
    const res  = await fetch(filePath);
    if (!res.ok) throw new Error('Not found');
    const html = await res.text();
    document.getElementById(containerId).innerHTML = html;
  } catch (err) {
    console.warn(`Could not load component: ${filePath}`);
  }
}

async function initComponents() {
  await Promise.all([
    loadComponent('header-placeholder', 'assets/components/header.html'),
    loadComponent('footer-placeholder', 'assets/components/footer.html'),
  ]);
  initHeader();
  markActiveNav();
}

/* ─── Header interactivity ──────────────────────────────────────────── */
function initHeader() {
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('main-nav');
  const header    = document.querySelector('.site-header');

  /* Hamburger */
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      nav.classList.toggle('open');
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    /* Close mobile menu when a plain link is clicked */
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Nav Dropdowns ─────────────────────────────────────────────── */
  const isMobile = () => window.innerWidth <= 900;

  document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
    const trigger = dropdown.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    /* Desktop: hover open/close */
    dropdown.addEventListener('mouseenter', () => {
      if (isMobile()) return;
      closeAllNavDropdowns(dropdown);
      dropdown.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    });
    dropdown.addEventListener('mouseleave', () => {
      if (isMobile()) return;
      dropdown.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    });

    /* Mobile: tap toggle */
    trigger.addEventListener('click', (e) => {
      if (!isMobile()) return;
      e.preventDefault();
      e.stopPropagation();
      const wasOpen = dropdown.classList.contains('open');
      closeAllNavDropdowns();
      if (!wasOpen) {
        dropdown.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      } else {
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* Click outside → close all */
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) closeAllNavDropdowns();
  });

  /* Scroll → darken header */
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}

function closeAllNavDropdowns(except) {
  document.querySelectorAll('.nav-dropdown.open').forEach(d => {
    if (d !== except) {
      d.classList.remove('open');
      d.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ─── Mark active nav link ──────────────────────────────────────────── */
function markActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll('.nav a[data-page]').forEach(a => {
    if (a.dataset.page === page) a.classList.add('active');
  });
}

/* ─── API Helper ────────────────────────────────────────────────────── */
async function apiFetch(endpoint, options = {}) {
  const res  = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'API error');
  return data;
}

/* ─── Toast ─────────────────────────────────────────────────────────── */
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast'; toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ─── Loading helper ────────────────────────────────────────────────── */
function showLoading(el) {
  el.innerHTML = `
    <div class="loading">
      <div class="spinner"></div> Loading...
    </div>`;
}

/* ─── Car Card Renderer ─────────────────────────────────────────────── */
function renderCarCard(car) {
  const available = car.available !== false;
  const catLabel  = (window.CATEGORY_META && window.CATEGORY_META[car.category])
    ? window.CATEGORY_META[car.category].label
    : (car.category ? car.category.charAt(0).toUpperCase() + car.category.slice(1) : 'Luxury');

  return `
    <div class="car-card${!available ? ' car-unavailable' : ''}" data-id="${car._id || ''}">
      <div class="car-img-wrap">
        <img src="${car.image}" alt="${car.name}" loading="lazy">
        <span class="car-badge${!available ? ' unavailable-badge' : ''}">
          ${available ? catLabel : 'Unavailable'}
        </span>
      </div>
      <div class="car-info">
        <h3 class="car-name">${car.name}</h3>
        <p class="car-brand">${car.brand}</p>
        <div class="car-price">€${car.pricePerDay || car.price} <small>/ day</small></div>
        <div class="car-actions">
          <a href="contact.html?car=${encodeURIComponent(car.name)}"
             class="btn btn-primary${!available ? ' disabled' : ''}"
             ${!available ? 'aria-disabled="true"' : ''}>Book Now</a>
          <button class="btn btn-outline view-car-btn" data-id="${car._id || ''}">Details</button>
        </div>
      </div>
    </div>`;
}

/* ─── Init ──────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', initComponents);
