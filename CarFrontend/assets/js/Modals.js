/* ===== MODALS.JS — Booking & Inquiry Global Modals ===== */

// ── Fallback fleet ────────────────────────────────────────────────────────
const MODAL_FLEET_FALLBACK = [
  { name: 'Lamborghini Aventador',     pricePerDay: 1200 },
  { name: 'Ferrari F8 Tributo',        pricePerDay: 1100 },
  { name: 'Rolls-Royce Ghost',         pricePerDay: 1500 },
  { name: 'Porsche 911 Turbo S',       pricePerDay: 900  },
  { name: 'Bentley Continental GT',    pricePerDay: 1300 },
  { name: 'Mercedes-Maybach S-Class',  pricePerDay: 1000 },
  { name: 'Aston Martin DB11',         pricePerDay: 1400 },
  { name: 'Range Rover Autobiography', pricePerDay: 1100 },
  { name: 'Lamborghini Urus',          pricePerDay: 1300 },
  { name: 'Ferrari Purosangue',        pricePerDay: 1400 },
  { name: 'Bentley Bentayga',          pricePerDay: 1250 },
  { name: 'Maserati GranTurismo',      pricePerDay: 950  },
];

/* ═══════════════════════════════════════════════════════════════════════════
   BOOKING MODAL
═══════════════════════════════════════════════════════════════════════════ */

// ── Load cars into select ─────────────────────────────────────────────────
async function _bmLoadCars(preSelectId, preSelectName) {
  const select = document.getElementById('bm-car-select');
  if (!select) return;

  select.innerHTML = '<option value="">Loading vehicles...</option>';
  select.disabled  = true;

  try {
    const data    = await apiFetch('/cars');
    const allCars = data.data || data.cars || [];
    const cars    = allCars.filter(c => c.available !== false);

    if (cars.length) {
      select.innerHTML = '<option value="">Choose a car...</option>';
      cars.forEach(car => {
        const opt       = document.createElement('option');
        opt.value       = car._id;
        opt.textContent = `${car.name} — €${car.pricePerDay}/day`;
        if (preSelectId && car._id === preSelectId) opt.selected = true;
        select.appendChild(opt);
      });
      select.disabled = false;

      // fallback name match if no id match
      if (preSelectName && !preSelectId) {
        const match = Array.from(select.options).find(o =>
          o.textContent.toLowerCase().includes(preSelectName.toLowerCase())
        );
        if (match) match.selected = true;
      }
    } else {
      _bmFallback(select, preSelectName);
    }
  } catch {
    _bmFallback(select, preSelectName);
  }
}

function _bmFallback(select, preSelectName) {
  select.innerHTML = '<option value="">Choose a car (call us to book)</option>';
  MODAL_FLEET_FALLBACK.forEach(car => {
    const opt       = document.createElement('option');
    opt.value       = '';
    opt.textContent = `${car.name} — €${car.pricePerDay}/day`;
    select.appendChild(opt);
  });
  select.disabled = false;
  document.getElementById('booking-api-notice').style.display = 'block';

  if (preSelectName) {
    const match = Array.from(select.options).find(o =>
      o.textContent.toLowerCase().includes(preSelectName.toLowerCase())
    );
    if (match) match.selected = true;
  }
}

// ── Date init ─────────────────────────────────────────────────────────────
function _bmInitDates() {
  const today  = new Date().toISOString().split('T')[0];
  const pickup = document.getElementById('bm-pickup-date');
  const ret    = document.getElementById('bm-return-date');
  if (pickup) {
    pickup.min = today;
    pickup.addEventListener('change', () => {
      if (ret) {
        ret.min = pickup.value;
        if (ret.value && ret.value <= pickup.value) ret.value = '';
      }
    });
  }
  if (ret) ret.min = today;
}

// ── Submit ────────────────────────────────────────────────────────────────
async function _bmSubmit(e) {
  e.preventDefault();
  const btn       = document.getElementById('bm-submit-btn');
  const successEl = document.getElementById('booking-success');

  const name       = document.getElementById('bm-name').value.trim();
  const email      = document.getElementById('bm-email').value.trim();
  const phone      = document.getElementById('bm-phone').value.trim();
  const carId      = document.getElementById('bm-car-select').value;
  const pickupDate = document.getElementById('bm-pickup-date').value;
  const returnDate = document.getElementById('bm-return-date').value;
  const hours      = document.getElementById('bm-hours').value.trim();
  const message    = document.getElementById('bm-message').value.trim();

  if (!name)  { showToast('Please enter your full name.', 'error');    return; }
  if (!email) { showToast('Please enter your email.', 'error');        return; }
  if (!phone) { showToast('Please enter your phone number.', 'error'); return; }
  if (!carId) {
    showToast('Please select a vehicle. If unavailable, call us directly.', 'error'); return;
  }
  if (!carId.match(/^[a-f\d]{24}$/i)) {
    showToast('Invalid vehicle selection. Please refresh and try again.', 'error'); return;
  }
  if (!pickupDate) { showToast('Please select a pickup date.', 'error'); return; }
  if (!returnDate) { showToast('Please select a return date.', 'error'); return; }
  if (new Date(pickupDate) >= new Date(returnDate)) {
    showToast('Return date must be after pickup date.', 'error'); return;
  }

  btn.disabled  = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';

  try {
    await apiFetch('/bookings', {
      method: 'POST',
      body: JSON.stringify({ name, email, phone, car: carId, pickupDate, returnDate, hours, message }),
    });
    successEl.classList.add('show');
    showToast("Booking submitted! We'll contact you shortly.", 'success');
    document.getElementById('booking-modal-form').reset();
    _bmInitDates();
  } catch (err) {
    showToast(err.message || 'Booking failed. Please try again.', 'error');
  } finally {
    btn.disabled  = false;
    btn.innerHTML = '<i class="fas fa-calendar-check"></i> Submit Booking';
  }
}

// ── Public: open / close ──────────────────────────────────────────────────
/**
 * @param {Object} [opts]
 * @param {string} [opts.carName]
 * @param {string} [opts.carId]
 */
function openBookingModal(opts = {}) {
  const overlay = document.getElementById('booking-modal-overlay');
  if (!overlay) return;

  // Reset
  document.getElementById('booking-success').classList.remove('show');
  document.getElementById('booking-api-notice').style.display = 'none';
  document.getElementById('booking-modal-form').reset();
  _bmInitDates();

  // Load cars
  _bmLoadCars(opts.carId || null, opts.carName || null);

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  document.getElementById('booking-modal-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ═══════════════════════════════════════════════════════════════════════════
   INQUIRY MODAL
═══════════════════════════════════════════════════════════════════════════ */

// ── Submit ────────────────────────────────────────────────────────────────
async function _imSubmit(e) {
  e.preventDefault();
  const btn       = document.getElementById('im-submit-btn');
  const successEl = document.getElementById('inquiry-success');

  const name    = document.getElementById('im-name').value.trim();
  const email   = document.getElementById('im-email').value.trim();
  const phone   = document.getElementById('im-phone').value.trim();
  const message = document.getElementById('im-message').value.trim();

  if (!name)    { showToast('Please enter your full name.', 'error'); return; }
  if (!email)   { showToast('Please enter your email.', 'error');     return; }
  if (!message) { showToast('Please enter a message.', 'error');      return; }

  btn.disabled  = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  try {
    await apiFetch('/inquiries', {
      method: 'POST',
      body: JSON.stringify({ name, email, phone, message }),
    });
    successEl.classList.add('show');
    showToast("Message sent! We'll get back to you soon.", 'success');
    document.getElementById('inquiry-modal-form').reset();
  } catch (err) {
    showToast(err.message || 'Message failed. Please try again.', 'error');
  } finally {
    btn.disabled  = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
  }
}

// ── Public: open / close ──────────────────────────────────────────────────
/**
 * @param {Object} [opts]
 * @param {string} [opts.carName]
 */
function openInquiryModal(opts = {}) {
  const overlay = document.getElementById('inquiry-modal-overlay');
  if (!overlay) return;

  // Reset
  document.getElementById('inquiry-success').classList.remove('show');
  document.getElementById('inquiry-modal-form').reset();

  // Pre-fill message
  if (opts.carName) {
    const msg = document.getElementById('im-message');
    if (msg) msg.value = `I'm interested in the ${opts.carName}. Could you provide more details?`;
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeInquiryModal() {
  document.getElementById('inquiry-modal-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ═══════════════════════════════════════════════════════════════════════════
   INIT — wire all events on DOMContentLoaded
═══════════════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  // Booking modal events
  document.getElementById('booking-modal-close')
    ?.addEventListener('click', closeBookingModal);
  document.getElementById('booking-modal-overlay')
    ?.addEventListener('click', e => { if (e.target === e.currentTarget) closeBookingModal(); });
  document.getElementById('booking-modal-form')
    ?.addEventListener('submit', _bmSubmit);

  // Inquiry modal events
  document.getElementById('inquiry-modal-close')
    ?.addEventListener('click', closeInquiryModal);
  document.getElementById('inquiry-modal-overlay')
    ?.addEventListener('click', e => { if (e.target === e.currentTarget) closeInquiryModal(); });
  document.getElementById('inquiry-modal-form')
    ?.addEventListener('submit', _imSubmit);

  // ESC closes whichever modal is open
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeBookingModal(); closeInquiryModal(); }
  });
});