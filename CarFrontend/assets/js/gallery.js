/* ===== DATA ===== */
    const galleryImages = [
      { name: 'Lamborghini Aventador', brand: 'Lamborghini', img: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=700&h=500&fit=crop' },
      { name: 'Lamborghini Urus',      brand: 'Lamborghini', img: 'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=700&h=900&fit=crop' },
      { name: 'Ferrari F8 Tributo',    brand: 'Ferrari',     img: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=700&h=500&fit=crop' },
      { name: 'Ferrari Purosangue',    brand: 'Ferrari',     img: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=700&h=500&fit=crop' },
      { name: 'Rolls-Royce Ghost',     brand: 'Rolls-Royce', img: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=700&h=900&fit=crop' },
      { name: 'Porsche 911 Turbo S',   brand: 'Porsche',     img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&h=500&fit=crop' },
      { name: 'Bentley Continental GT',brand: 'Bentley',     img: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=700&h=500&fit=crop' },
      { name: 'Bentley Bentayga',      brand: 'Bentley',     img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWJEZiOvTFuMbXy9SlUwwlRq5L1j1DuTBRnw&s' },
      { name: 'Aston Martin DB11',     brand: 'Aston Martin',img: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=700&h=500&fit=crop' },
      { name: 'Maserati GranTurismo',  brand: 'Maserati',    img: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=700&h=500&fit=crop' },
      { name: 'Range Rover',           brand: 'Land Rover',  img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrDUslfVcgQEQ7I9SRKwfyVQUmXvBixn5YoA&s' },
      { name: 'Mercedes-Maybach',      brand: 'Mercedes',    img: 'data:image/jpeg;base64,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' },
      { name: 'Lamborghini Huracán',   brand: 'Lamborghini', img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700&h=500&fit=crop' },
      { name: 'Ferrari 488',           brand: 'Ferrari',     img: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=700&h=900&fit=crop' },
      { name: 'Rolls-Royce Phantom',   brand: 'Rolls-Royce', img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=700&h=500&fit=crop' },
      { name: 'Porsche Taycan',        brand: 'Porsche',     img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&h=450&fit=crop' }
    ];

    /* ===== STATE ===== */
    let filteredImages = [...galleryImages];
    let lightboxIndex  = 0;

    /* ===== ELEMENTS ===== */
    const galleryGrid   = document.getElementById('gallery-grid');
    const lightbox      = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxImg   = document.getElementById('lightboxImg');
    const lightboxName  = document.getElementById('lightboxName');
    const lightboxBrand = document.getElementById('lightboxBrand');
    const lightboxPrev  = document.getElementById('lightboxPrev');
    const lightboxNext  = document.getElementById('lightboxNext');

    /* ===== RENDER GALLERY ===== */
    function renderGallery(filter) {
      filteredImages = filter === 'all'
        ? [...galleryImages]
        : galleryImages.filter(g => g.brand === filter);

      galleryGrid.innerHTML = filteredImages.map((g, i) => `
        <div class="gallery-item" data-idx="${i}">
          <img src="${g.img}" alt="${g.name}" loading="lazy">
          <div class="gallery-item-overlay">
            <div>
              <div class="gallery-item-brand">${g.brand}</div>
              <div class="gallery-item-label">${g.name}</div>
            </div>
          </div>
        </div>
      `).join('');

      document.querySelectorAll('.gallery-item').forEach(item =>
        item.addEventListener('click', () => openLightbox(+item.dataset.idx))
      );
    }

    /* ===== LIGHTBOX ===== */
    function openLightbox(idx) {
      lightboxIndex = idx;
      updateLightboxImage();
      lightbox.classList.add('show');
    }
    function updateLightboxImage() {
      const g = filteredImages[lightboxIndex];
      lightboxImg.src           = g.img;
      lightboxImg.alt           = g.name;
      lightboxName.textContent  = g.name;
      lightboxBrand.textContent = g.brand;
    }
    function closeLightbox() { lightbox.classList.remove('show'); }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    lightboxPrev.addEventListener('click', () => {
      lightboxIndex = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
      updateLightboxImage();
    });
    lightboxNext.addEventListener('click', () => {
      lightboxIndex = (lightboxIndex + 1) % filteredImages.length;
      updateLightboxImage();
    });
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('show')) return;
      if (e.key === 'ArrowLeft')  { lightboxIndex = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length; updateLightboxImage(); }
      if (e.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % filteredImages.length; updateLightboxImage(); }
      if (e.key === 'Escape') closeLightbox();
    });

    /* ===== FILTER TABS ===== */
    document.querySelectorAll('.gallery-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderGallery(tab.dataset.filter);
      });
    });

    /* ===== INIT ===== */
    renderGallery('all');