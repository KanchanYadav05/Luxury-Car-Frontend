/* ===================================================================
   HOME.JS — Featured cars + modal handlers
   Uses window.CARS_DB (from cars-db.js) as fallback
   =================================================================== */

let homeCars = [];

/* ─── Load featured cars ─────────────────────────────────────────── */
async function loadFeaturedCars() {
  const grid = document.getElementById('featured-cars');
  if (!grid) return;
  showLoading(grid);
  try {
    const data = await apiFetch('/cars');
    const cars = data.data || data.cars || [];
    homeCars = cars.length ? cars.slice(0, 6) : (window.CARS_DB || []).slice(0, 6);
  } catch (_) {
    homeCars = (window.CARS_DB || []).slice(0, 6);
  }
  grid.innerHTML = homeCars.map(car => renderCarCard(car)).join('');
}

/* ─── Home car detail modal ──────────────────────────────────────── */
function openHomeCarModal(car) {
  const overlay = document.getElementById('home-car-modal-overlay');
  if (!overlay) return;

  const available = car.available !== false;

  overlay.querySelector('.modal-img img').src           = car.image;
  overlay.querySelector('.modal-img img').alt           = car.name;
  overlay.querySelector('.modal-car-name').textContent  = car.name;
  overlay.querySelector('.modal-car-brand').textContent = car.brand;
  overlay.querySelector('.modal-price').innerHTML =
    `€${car.pricePerDay || car.price} <small>/ day</small>`;
  overlay.querySelector('.modal-desc').textContent =
    car.description || 'A handpicked masterpiece from our exclusive luxury fleet.';

  // Availability
  let badge = overlay.querySelector('.modal-availability');
  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'modal-availability';
    overlay.querySelector('.modal-car-brand').after(badge);
  }
  badge.textContent = available ? '✓ Available Now' : '✗ Currently Unavailable';
  badge.className   = `modal-availability ${available ? 'avail-yes' : 'avail-no'}`;

  // Book Now
  const bookBtn = overlay.querySelector('.modal-book-btn');
  const newBook = bookBtn.cloneNode(true);
  bookBtn.replaceWith(newBook);
  newBook.disabled = !available;
  if (!available) newBook.style.opacity = '0.5';
  newBook.addEventListener('click', () => {
    if (available) openBookingModal({ carName: car.name, carId: car._id });
  });

  // Inquiry
  const inqBtn = overlay.querySelector('.modal-inquiry-btn');
  const newInq = inqBtn.cloneNode(true);
  inqBtn.replaceWith(newInq);
  newInq.addEventListener('click', () => openInquiryModal({ carName: car.name }));

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeHomeCarModal() {
  document.getElementById('home-car-modal-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── Grid click handler ─────────────────────────────────────────── */
function handleHomeGridClick(e) {
  const detailsBtn = e.target.closest('.view-car-btn');
  if (detailsBtn) {
    e.preventDefault();
    const carId = detailsBtn.dataset.id;
    const car   = homeCars.find(c => String(c._id) === String(carId));
    if (car) openHomeCarModal(car);
    return;
  }
  const bookLink = e.target.closest('.car-actions .btn-primary');
  if (bookLink) {
    e.preventDefault();
    const carId = bookLink.closest('.car-card')?.dataset.id;
    const car   = homeCars.find(c => String(c._id) === String(carId));
    if (car) openBookingModal({ carName: car.name, carId: car._id });
    return;
  }
}

/* ─── Stat counter animation ─────────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const step  = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + (el.dataset.suffix || '');
        clearInterval(timer);
      } else {
        el.textContent = Math.ceil(current) + (el.dataset.suffix || '');
      }
    }, 25);
  });
}

function initCounterObserver() {
  const statsEl = document.querySelector('.stats-strip');
  if (!statsEl) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounters(); observer.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  observer.observe(statsEl);
}

/* ─── Init ───────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadFeaturedCars();
  initCounterObserver();

  document.getElementById('featured-cars')?.addEventListener('click', handleHomeGridClick);
  document.getElementById('home-modal-close-btn')?.addEventListener('click', closeHomeCarModal);
  document.getElementById('home-car-modal-overlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeHomeCarModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeHomeCarModal();
  });
});
