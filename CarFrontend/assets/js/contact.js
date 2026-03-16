/* ===== CONTACT.JS ===== */

// ── Fallback car list (display only — no real _id, cannot be submitted) ───────
const FLEET_FALLBACK = [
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

// ── Load cars into the <select> ───────────────────────────────────────────────
async function loadCarsForSelect() {
  const select = document.getElementById('car-select');
  if (!select) return;

  select.innerHTML = '<option value="">Loading vehicles...</option>';
  select.disabled = true;

  try {
    // ✅ Fetch ALL cars without filter — we filter available ones client-side
    // This works regardless of whether your backend supports ?available=true
    const data = await apiFetch('/cars');

    console.log('[contact.js] Cars API response:', data);

    // Handle both { data: [...] } and { cars: [...] } shapes
    const allCars = data.data || data.cars || [];
    console.log('[contact.js] Total cars from DB:', allCars.length);

    // Filter available only, client-side
    const cars = allCars.filter(car => car.available !== false);
    console.log('[contact.js] Available cars:', cars.length);

    if (cars.length) {
      // ✅ Real MongoDB _id values — safe to send to backend
      select.innerHTML = '<option value="">Choose a car...</option>';
      cars.forEach(car => {
        const opt = document.createElement('option');
        opt.value = car._id;   // ✅ real 24-char ObjectId
        opt.textContent = `${car.name} — €${car.pricePerDay}/day`;
        select.appendChild(opt);
      });
      select.disabled = false;

    } else {
      console.warn('[contact.js] No available cars — using fallback display');
      useFallbackCars(select);
    }

  } catch (err) {
    console.error('[contact.js] Failed to load cars:', err.message);
    useFallbackCars(select);
  }

  // Pre-select from URL param e.g. contact.html?car=Ferrari+F8+Tributo
  const urlParams = new URLSearchParams(window.location.search);
  const carParam  = urlParams.get('car');
  if (carParam) {
    const match = Array.from(select.options).find(o =>
      o.textContent.toLowerCase().includes(carParam.toLowerCase())
    );
    if (match) {
      match.selected = true;
      openPanel('booking-panel');
    }
  }
}

// ── Fallback: visible but submission blocked ──────────────────────────────────
function useFallbackCars(select) {
  select.innerHTML = '<option value="">Choose a car (call us to book)</option>';
  FLEET_FALLBACK.forEach(car => {
    const opt = document.createElement('option');
    opt.value   = '';   // ✅ empty — caught by validation, never hits backend
    opt.textContent = `${car.name} — €${car.pricePerDay}/day`;
    select.appendChild(opt);
  });
  select.disabled = false;

  const notice = document.getElementById('booking-api-notice');
  if (notice) notice.style.display = 'block';
}

// ── Panel accordion ───────────────────────────────────────────────────────────
function openPanel(panelId) {
  const header = document.querySelector(`#${panelId} .form-panel-header`);
  const body   = document.querySelector(`#${panelId} .form-panel-body`);
  if (header && body) {
    header.classList.add('open');
    body.classList.add('open');
  }
}

function initPanels() {
  document.querySelectorAll('.form-panel-header').forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      header.classList.toggle('open');
      body.classList.toggle('open');
    });
  });
  openPanel('booking-panel');
}

// ── Set min dates ─────────────────────────────────────────────────────────────
function initDateInputs() {
  const today       = new Date().toISOString().split('T')[0];
  const pickupInput = document.getElementById('pickup-date');
  const returnInput = document.getElementById('return-date');

  if (pickupInput) {
    pickupInput.min = today;
    pickupInput.addEventListener('change', () => {
      if (returnInput) {
        returnInput.min = pickupInput.value;
        if (returnInput.value && returnInput.value <= pickupInput.value) {
          returnInput.value = '';
        }
      }
    });
  }
  if (returnInput) returnInput.min = today;
}

// ── Booking form submit ───────────────────────────────────────────────────────
async function handleBookingSubmit(e) {
  e.preventDefault();
  const form      = e.target;
  const btn       = form.querySelector('[type="submit"]');
  const successEl = document.getElementById('booking-success');

  const name       = document.getElementById('b-name').value.trim();
  const email      = document.getElementById('b-email').value.trim();
  const phone      = document.getElementById('b-phone').value.trim();
  const carId      = document.getElementById('car-select').value;
  const pickupDate = document.getElementById('pickup-date').value;
  const returnDate = document.getElementById('return-date').value;
  const hours = document.getElementById('b-hours').value.trim();
  const message    = document.getElementById('b-message').value.trim();

  console.log('[contact.js] Booking submit — carId:', carId);

  // ── Validation ────────────────────────────────────────────
  if (!name)  { showToast('Please enter your full name.', 'error'); return; }
  if (!email) { showToast('Please enter your email.', 'error'); return; }
  if (!phone) { showToast('Please enter your phone number.', 'error'); return; }

  if (!carId) {
    showToast('Please select a vehicle. If unavailable, call us directly.', 'error');
    return;
  }

  // ✅ ObjectId guard — 24 hex chars — prevents Cast to ObjectId failed
  if (!carId.match(/^[a-f\d]{24}$/i)) {
    console.error('[contact.js] carId is not a valid ObjectId:', carId);
    showToast('Invalid vehicle selection. Please refresh the page and try again.', 'error');
    return;
  }

  if (!pickupDate) { showToast('Please select a pickup date.', 'error'); return; }
  if (!returnDate) { showToast('Please select a return date.', 'error'); return; }
  if (new Date(pickupDate) >= new Date(returnDate)) {
    showToast('Return date must be after pickup date.', 'error'); return;
  }

  // ── Payload matches Booking model exactly ─────────────────
  const payload = { name, email, phone, car: carId, pickupDate, returnDate,hours, message };
  console.log('[contact.js] Payload:', payload);

  btn.disabled  = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';

  try {
    const result = await apiFetch('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    console.log('[contact.js] Booking success:', result);
    if (successEl) successEl.classList.add('show');
    showToast("Booking submitted! We'll contact you shortly.", 'success');
    form.reset();
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('pickup-date').min = today;
    document.getElementById('return-date').min = today;
  } catch (err) {
    console.error('[contact.js] Booking failed:', err);
    showToast(err.message || 'Booking failed. Please try again.', 'error');
  } finally {
    btn.disabled  = false;
    btn.innerHTML = '<i class="fas fa-calendar-check"></i> Submit Booking';
  }
}

// ── Inquiry form submit ───────────────────────────────────────────────────────
async function handleInquirySubmit(e) {
  e.preventDefault();
  const form      = e.target;
  const btn       = form.querySelector('[type="submit"]');
  const successEl = document.getElementById('inquiry-success');

  const name    = document.getElementById('i-name').value.trim();
  const email   = document.getElementById('i-email').value.trim();
  const phone   = document.getElementById('i-phone').value.trim();
  const message = document.getElementById('i-message').value.trim();

  if (!name)    { showToast('Please enter your full name.', 'error'); return; }
  if (!email)   { showToast('Please enter your email.', 'error'); return; }
  if (!message) { showToast('Please enter a message.', 'error'); return; }

  const payload = { name, email, phone, message };

  btn.disabled  = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  try {
    await apiFetch('/inquiries', { method: 'POST', body: JSON.stringify(payload) });
    if (successEl) successEl.classList.add('show');
    showToast("Message sent! We'll get back to you soon.", 'success');
    form.reset();
  } catch (err) {
    showToast(err.message || 'Message failed. Please try again.', 'error');
  } finally {
    btn.disabled  = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
  }
}

// ── Boot ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadCarsForSelect();
  initPanels();
  initDateInputs();
  document.getElementById('booking-form')?.addEventListener('submit', handleBookingSubmit);
  document.getElementById('inquiry-form')?.addEventListener('submit', handleInquirySubmit);

 // ── Handle ?panel=inquiry redirect from fleet modal ──────────────────
  const params = new URLSearchParams(window.location.search);

  if (params.get('panel') === 'inquiry') {
    // Close booking panel, open inquiry panel
    const bookingHeader = document.querySelector('#booking-panel .form-panel-header');
    const bookingBody   = document.querySelector('#booking-panel .form-panel-body');
    if (bookingHeader) bookingHeader.classList.remove('open');
    if (bookingBody)   bookingBody.classList.remove('open');

    openPanel('inquiry-panel');

    // Pre-fill message with car name
    const carName = params.get('car');
    if (carName) {
      const msgField = document.getElementById('i-message');
      if (msgField) msgField.value = `I'm interested in the ${decodeURIComponent(carName)}. Could you provide more details?`;
    }

    // Scroll inquiry panel into view
    setTimeout(() => {
      document.getElementById('inquiry-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  }

});