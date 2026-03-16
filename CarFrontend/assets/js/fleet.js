/* ===================================================================
   FLEET.JS  —  Premium Filter, Sort & URL-param pre-filtering
   Reads ?type=sports  OR  ?brand=Ferrari  from the URL
   =================================================================== */

/* ─── State ────────────────────────────────────────────────────────── */
let allCars        = [];
let activeCategory = 'all';
let searchTerm     = '';
let selectedBrands = new Set();
let activeSortKey  = 'default';

const SORT_OPTIONS = [
  { key: 'default',    label: 'Default Order' },
  { key: 'price-asc',  label: 'Price: Low → High' },
  { key: 'price-desc', label: 'Price: High → Low' },
  { key: 'name-asc',   label: 'Name: A → Z' },
];

function getUrlParam(key) {
  return new URLSearchParams(window.location.search).get(key) || '';
}

function capitalize(str) {
  return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function getCatLabel(cat) {
  return (window.CATEGORY_META && window.CATEGORY_META[cat])
    ? window.CATEGORY_META[cat].label
    : (cat === 'all' ? 'All Cars' : capitalize(cat));
}

function showLoadingGrid(el) {
  el.innerHTML = `
    <div class="fleet-loading" style="grid-column:1/-1">
      <div class="loading-spinner"></div>
    </div>`;
}

/* ─── Smart Dropdown ────────────────────────────────────────────────── */
function openDropdownSmart(dropdown) {
  const trigger = dropdown.querySelector('.custom-dropdown-trigger, [id$="-trigger"]');
  const menu    = dropdown.querySelector('.custom-dropdown-menu');
  if (!trigger || !menu) return;
  menu.style.visibility = 'hidden';
  menu.style.display    = 'block';
  const menuHeight      = menu.offsetHeight || 280;
  menu.style.visibility = '';
  menu.style.display    = '';
  const rect       = trigger.getBoundingClientRect();
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;
  if (spaceBelow < menuHeight + 12 && spaceAbove >= spaceBelow) {
    dropdown.classList.add('open-up');
  } else {
    dropdown.classList.remove('open-up');
  }
  dropdown.classList.add('open');
}

function closeAllFilterDropdowns() {
  document.querySelectorAll('.custom-dropdown.open').forEach(dd => {
    dd.classList.remove('open', 'open-up');
    dd.querySelector('[aria-expanded]')?.setAttribute('aria-expanded', 'false');
  });
}

/* ─── Load fleet ────────────────────────────────────────────────────── */
async function loadFleet() {
  const grid = document.getElementById('fleet-grid');
  if (!grid) return;
  showLoadingGrid(grid);

  const urlType  = getUrlParam('type').toLowerCase();
  const urlBrand = getUrlParam('brand');
  if (urlType)  activeCategory = urlType;
  if (urlBrand) selectedBrands.add(urlBrand);

  try {
    const data = await apiFetch('/cars');
    const cars = data.data || data.cars || [];
    allCars = cars.length ? cars : (window.CARS_DB || []);
  } catch (_) {
    allCars = window.CARS_DB || [];
  }

  buildFilters();
  buildBrandDropdown();
  buildSortDropdown();
  renderActiveFilterBanner();
  renderFleet();
}

/* ─── Active Filter Banner ──────────────────────────────────────────── */
function renderActiveFilterBanner() {
  document.getElementById('active-filter-banner')?.remove();

  const urlType  = getUrlParam('type');
  const urlBrand = getUrlParam('brand');
  if (!urlType && !urlBrand) return;

  const icon  = urlBrand ? 'fas fa-tag' : (window.CATEGORY_META?.[urlType]?.icon || 'fas fa-filter');
  const label = urlBrand
    ? `<i class="${icon}"></i> Showing: <strong>${urlBrand}</strong> vehicles`
    : `<i class="${icon}"></i> Showing: <strong>${getCatLabel(urlType)}</strong>`;

  const banner = document.createElement('div');
  banner.id = 'active-filter-banner';
  banner.innerHTML = `
    <div class="afb-inner">
      <span class="afb-label">${label}</span>
      <button class="afb-clear" id="afb-clear-btn">
        <i class="fas fa-times"></i> Clear filter
      </button>
    </div>`;

  const fleetContainer = document.querySelector('.fleet-section .container');
  const filterBar      = document.querySelector('.filter-bar');
  if (fleetContainer && filterBar) {
    fleetContainer.insertBefore(banner, filterBar);
  }

  document.getElementById('afb-clear-btn')?.addEventListener('click', () => {
    window.history.replaceState({}, '', window.location.pathname);
    activeCategory = 'all';
    selectedBrands.clear();
    banner.remove();
    buildFilters();
    buildBrandDropdown();
    renderFleet();
  });
}

/* ─── Category Dropdown ─────────────────────────────────────────────── */
function buildFilters() {
  const container = document.getElementById('filter-pills');
  if (!container) return;

  const existingCats = ['all', ...new Set(allCars.map(c => c.category))];
  const orderedMeta  = Object.keys(window.CATEGORY_META || {});
  const categories   = [
    'all',
    ...orderedMeta.filter(k => k !== 'all' && existingCats.includes(k)),
    ...existingCats.filter(c => c !== 'all' && !orderedMeta.includes(c))
  ];

  container.innerHTML = `
    <div class="custom-dropdown" id="category-dropdown">
      <button class="custom-dropdown-trigger ${activeCategory !== 'all' ? 'has-selection' : ''}"
              id="category-trigger" aria-haspopup="listbox" aria-expanded="false">
        <span class="dropdown-trigger-label" id="category-trigger-label">${getCatLabel(activeCategory)}</span>
        <span class="dropdown-chevron"><i class="fas fa-chevron-down"></i></span>
      </button>
      <div class="custom-dropdown-menu" id="category-menu" role="listbox">
        <div class="dropdown-menu-inner">
          ${categories.map(cat => {
            const meta  = window.CATEGORY_META?.[cat] || {};
            const icon  = meta.icon || 'fas fa-car';
            const count = cat === 'all' ? allCars.length : allCars.filter(c => c.category === cat).length;
            return `
            <button class="dropdown-option ${activeCategory === cat ? 'selected' : ''}"
                    role="option" data-cat="${cat}" aria-selected="${activeCategory === cat}">
              <span class="option-check"><i class="fas fa-check"></i></span>
              <span class="option-icon-inline"><i class="${icon}"></i></span>
              <span class="option-label">${getCatLabel(cat)}</span>
              <span class="option-count">${count}</span>
            </button>`;
          }).join('')}
        </div>
      </div>
    </div>`;

  const dropdown = container.querySelector('#category-dropdown');
  const trigger  = container.querySelector('#category-trigger');
  const menu     = container.querySelector('#category-menu');
  const label    = container.querySelector('#category-trigger-label');

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !dropdown.classList.contains('open');
    closeAllFilterDropdowns();
    if (isOpen) { openDropdownSmart(dropdown); trigger.setAttribute('aria-expanded', 'true'); }
  });

  menu.addEventListener('click', (e) => {
    const option = e.target.closest('.dropdown-option');
    if (!option) return;
    activeCategory = option.dataset.cat;
    menu.querySelectorAll('.dropdown-option').forEach(opt => {
      const active = opt.dataset.cat === activeCategory;
      opt.classList.toggle('selected', active);
      opt.setAttribute('aria-selected', active);
    });
    label.textContent = getCatLabel(activeCategory);
    trigger.classList.toggle('has-selection', activeCategory !== 'all');
    dropdown.classList.remove('open', 'open-up');
    trigger.setAttribute('aria-expanded', 'false');
    renderFleet();
  });
}

/* ─── Brand Dropdown ────────────────────────────────────────────────── */
function buildBrandDropdown() {
  const container = document.getElementById('brand-dropdown');
  if (!container) return;

  const brands = [...new Set(allCars.map(c => c.brand))].sort();

  container.innerHTML = `
    <button class="custom-dropdown-trigger ${selectedBrands.size > 0 ? 'has-selection' : ''}"
            id="brand-trigger" aria-haspopup="listbox" aria-expanded="false">
      <span class="dropdown-trigger-label" id="brand-trigger-label">
        ${selectedBrands.size > 0 ? `Brands (${selectedBrands.size})` : 'All Brands'}
      </span>
      <span class="dropdown-chevron"><i class="fas fa-chevron-down"></i></span>
    </button>
    <div class="custom-dropdown-menu" id="brand-menu" role="listbox" aria-multiselectable="true">
      <div class="dropdown-menu-inner">
        ${brands.map(brand => `
          <button class="dropdown-option ${selectedBrands.has(brand) ? 'selected' : ''}"
                  role="option" data-brand="${brand}" aria-selected="${selectedBrands.has(brand)}">
            <span class="option-check"><i class="fas fa-check"></i></span>
            <span class="option-label">${brand}</span>
            <span class="option-count">${allCars.filter(c => c.brand === brand).length}</span>
          </button>`).join('')}
      </div>
      <div class="dropdown-footer">
        <button class="dropdown-clear-btn" id="brand-clear">Clear all</button>
      </div>
    </div>`;

  const trigger  = container.querySelector('#brand-trigger');
  const menu     = container.querySelector('#brand-menu');
  const label    = container.querySelector('#brand-trigger-label');
  const clearBtn = container.querySelector('#brand-clear');

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !container.classList.contains('open');
    closeAllFilterDropdowns();
    if (isOpen) { openDropdownSmart(container); trigger.setAttribute('aria-expanded', 'true'); }
  });

  menu.addEventListener('click', (e) => {
    const option = e.target.closest('.dropdown-option');
    if (!option) return;
    const brand = option.dataset.brand;
    if (selectedBrands.has(brand)) {
      selectedBrands.delete(brand);
      option.classList.remove('selected');
      option.setAttribute('aria-selected', 'false');
    } else {
      selectedBrands.add(brand);
      option.classList.add('selected');
      option.setAttribute('aria-selected', 'true');
    }
    updateBrandLabel(label, trigger);
    renderFleet();
  });

  clearBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    selectedBrands.clear();
    menu.querySelectorAll('.dropdown-option').forEach(opt => {
      opt.classList.remove('selected');
      opt.setAttribute('aria-selected', 'false');
    });
    updateBrandLabel(label, trigger);
    renderFleet();
  });
}

function updateBrandLabel(labelEl, triggerEl) {
  if (!labelEl) return;
  labelEl.textContent = selectedBrands.size === 0 ? 'All Brands' : `Brands (${selectedBrands.size})`;
  triggerEl?.classList.toggle('has-selection', selectedBrands.size > 0);
}

/* ─── Sort Dropdown ─────────────────────────────────────────────────── */
function buildSortDropdown() {
  const container = document.getElementById('sort-dropdown');
  if (!container) return;

  container.innerHTML = `
    <button class="custom-dropdown-trigger ${activeSortKey !== 'default' ? 'has-selection' : ''}"
            id="sort-trigger" aria-haspopup="listbox" aria-expanded="false">
      <span class="dropdown-trigger-label" id="sort-trigger-label">
        ${SORT_OPTIONS.find(o => o.key === activeSortKey)?.label || 'Sort By'}
      </span>
      <span class="dropdown-chevron"><i class="fas fa-chevron-down"></i></span>
    </button>
    <div class="custom-dropdown-menu" id="sort-menu" role="listbox">
      <div class="dropdown-menu-inner">
        ${SORT_OPTIONS.map(opt => `
          <button class="dropdown-option ${activeSortKey === opt.key ? 'selected' : ''}"
                  role="option" data-sort="${opt.key}" aria-selected="${activeSortKey === opt.key}">
            <span class="option-check"><i class="fas fa-check"></i></span>
            <span class="option-label">${opt.label}</span>
          </button>`).join('')}
      </div>
    </div>`;

  const trigger = container.querySelector('#sort-trigger');
  const menu    = container.querySelector('#sort-menu');
  const label   = container.querySelector('#sort-trigger-label');

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !container.classList.contains('open');
    closeAllFilterDropdowns();
    if (isOpen) { openDropdownSmart(container); trigger.setAttribute('aria-expanded', 'true'); }
  });

  menu.addEventListener('click', (e) => {
    const option = e.target.closest('.dropdown-option');
    if (!option) return;
    activeSortKey = option.dataset.sort;
    menu.querySelectorAll('.dropdown-option').forEach(opt => {
      const active = opt.dataset.sort === activeSortKey;
      opt.classList.toggle('selected', active);
      opt.setAttribute('aria-selected', active);
    });
    label.textContent = SORT_OPTIONS.find(o => o.key === activeSortKey)?.label || 'Sort By';
    trigger.classList.toggle('has-selection', activeSortKey !== 'default');
    container.classList.remove('open', 'open-up');
    trigger.setAttribute('aria-expanded', 'false');
    renderFleet();
  });
}

/* ─── Filter + Sort ─────────────────────────────────────────────────── */
function getFilteredAndSorted() {
  let result = allCars.filter(car =>
    activeCategory === 'all' || car.category === activeCategory
  );
  if (selectedBrands.size > 0) {
    result = result.filter(car => selectedBrands.has(car.brand));
  }
  if (searchTerm) {
    result = result.filter(car =>
      car.name.toLowerCase().includes(searchTerm) ||
      car.brand.toLowerCase().includes(searchTerm) ||
      (car.category || '').toLowerCase().includes(searchTerm)
    );
  }
  result = [...result];
  switch (activeSortKey) {
    case 'price-asc':  result.sort((a,b)=>(a.pricePerDay||0)-(b.pricePerDay||0)); break;
    case 'price-desc': result.sort((a,b)=>(b.pricePerDay||0)-(a.pricePerDay||0)); break;
    case 'name-asc':   result.sort((a,b)=>a.name.localeCompare(b.name)); break;
  }
  return result;
}

/* ─── Render ────────────────────────────────────────────────────────── */
function renderFleet() {
  const grid    = document.getElementById('fleet-grid');
  const countEl = document.getElementById('fleet-count');
  if (!grid) return;

  const filtered = getFilteredAndSorted();

  if (countEl) {
    countEl.innerHTML = `Showing <span>${filtered.length}</span> of ${allCars.length} vehicles`;
  }

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="no-results" style="grid-column:1/-1">
        <i class="fas fa-search"></i>
        <p>No cars match your current filters.</p>
        <button class="btn btn-outline btn-sm" id="reset-filters-btn" style="margin-top:18px">
          <i class="fas fa-undo"></i> Reset Filters
        </button>
      </div>`;
    document.getElementById('reset-filters-btn')?.addEventListener('click', resetAllFilters);
    return;
  }

  grid.innerHTML = filtered.map(car => renderCarCard(car)).join('');
}

/* ─── Car Card click handler ────────────────────────────────────────── */
function handleGridClick(e) {
  const detailsBtn = e.target.closest('.view-car-btn');
  if (detailsBtn) {
    const carId = detailsBtn.dataset.id;
    const car   = allCars.find(c => String(c._id) === String(carId));
    if (car) openFleetModal(car);
    return;
  }
  const bookLink = e.target.closest('.car-actions .btn-primary');
  if (bookLink) {
    e.preventDefault();
    const carId = bookLink.closest('.car-card')?.dataset.id;
    const car   = allCars.find(c => String(c._id) === String(carId));
    if (car) openBookingModal({ carName: car.name, carId: car._id });
    return;
  }
}

/* ─── Fleet Detail Modal ────────────────────────────────────────────── */
function openFleetModal(car) {
  const overlay = document.getElementById('car-modal-overlay');
  if (!overlay) return;

  const available = car.available !== false;

  overlay.querySelector('.modal-img img').src          = car.image;
  overlay.querySelector('.modal-img img').alt          = car.name;
  overlay.querySelector('.modal-car-name').textContent = car.name;
  overlay.querySelector('.modal-car-brand').textContent= car.brand;
  overlay.querySelector('.modal-price').innerHTML      =
    `€${car.pricePerDay || car.price} <small>/ day</small>`;
  overlay.querySelector('.modal-desc').textContent     =
    car.description || 'A handpicked masterpiece from our exclusive luxury fleet.';

  // Availability indicator
  let badge = overlay.querySelector('.modal-availability');
  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'modal-availability';
    overlay.querySelector('.modal-car-brand').after(badge);
  }
  badge.textContent = available ? '✓ Available Now' : '✗ Currently Unavailable';
  badge.className   = `modal-availability ${available ? 'avail-yes' : 'avail-no'}`;

  // Category tag
  let catTag = overlay.querySelector('.modal-cat-badge');
  if (!catTag) {
    catTag = document.createElement('span');
    catTag.className = 'modal-cat-badge';
    overlay.querySelector('.modal-car-name').before(catTag);
  }
  catTag.textContent = getCatLabel(car.category || '');

  // Book Now
  const bookBtn = overlay.querySelector('.modal-book-btn');
  const newBook = bookBtn.cloneNode(true);
  bookBtn.replaceWith(newBook);
  newBook.disabled = !available;
  if (!available) { newBook.style.opacity='0.5'; newBook.title='Currently unavailable'; }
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

function closeModal() {
  document.getElementById('car-modal-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── Reset ─────────────────────────────────────────────────────────── */
function resetAllFilters() {
  activeCategory = 'all';
  searchTerm     = '';
  activeSortKey  = 'default';
  selectedBrands.clear();
  window.history.replaceState({}, '', window.location.pathname);
  document.getElementById('active-filter-banner')?.remove();
  buildFilters();
  buildBrandDropdown();
  buildSortDropdown();
  const searchInput = document.getElementById('fleet-search');
  if (searchInput) searchInput.value = '';
  renderFleet();
}

/* ─── Global click → close filter dropdowns ────────────────────────── */
document.addEventListener('click', (e) => {
  if (!e.target.closest('.custom-dropdown')) closeAllFilterDropdowns();
});

/* ─── Init ──────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadFleet();

  const searchInput = document.getElementById('fleet-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.toLowerCase().trim();
      renderFleet();
    });
  }

  document.getElementById('fleet-grid')?.addEventListener('click', handleGridClick);
  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('car-modal-overlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});
