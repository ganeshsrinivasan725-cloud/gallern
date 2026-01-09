// Gallery: filtering, lightbox navigation, and image filters
(() => {
  const gallery = document.getElementById('gallery');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const filterSelect = document.getElementById('filterSelect');
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox.querySelector('.lb-content img');
  const lbCaption = lightbox.querySelector('.lb-caption');
  const lbClose = document.querySelector('.lb-close');
  const lbPrev = document.querySelector('.lb-prev');
  const lbNext = document.querySelector('.lb-next');

  let currentIndexes = [];
  let current = -1;

  function getVisibleItems() {
    return Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
  }

  // Category filter
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.gallery-item').forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) item.classList.remove('hidden');
        else item.classList.add('hidden');
      });
    });
  });

  // Image filter selector
  filterSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    gallery.classList.remove('filter-grayscale','filter-sepia','filter-contrast');
    if (val === 'grayscale') gallery.classList.add('filter-grayscale');
    if (val === 'sepia') gallery.classList.add('filter-sepia');
    if (val === 'contrast') gallery.classList.add('filter-contrast');
  });

  // Open lightbox
  gallery.addEventListener('click', (e) => {
    const fig = e.target.closest('.gallery-item');
    if (!fig) return;
    openLightboxAt(fig);
  });

  function openLightboxAt(figure) {
    const visible = getVisibleItems();
    currentIndexes = visible;
    current = visible.indexOf(figure);
    if (current < 0) return;
    showCurrent();
    lightbox.setAttribute('aria-hidden','false');
  }

  function showCurrent() {
    const fig = currentIndexes[current];
    const img = fig.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt || '';
    lbCaption.textContent = fig.querySelector('figcaption')?.textContent || '';
  }

  function closeLightbox(){
    lightbox.setAttribute('aria-hidden','true');
    lbImg.src = '';
    current = -1;
  }

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lbPrev.addEventListener('click', () => {
    if (!currentIndexes.length) return;
    current = (current - 1 + currentIndexes.length) % currentIndexes.length;
    showCurrent();
  });

  lbNext.addEventListener('click', () => {
    if (!currentIndexes.length) return;
    current = (current + 1) % currentIndexes.length;
    showCurrent();
  });

  // keyboard nav
  document.addEventListener('keydown', (e) => {
    if (lightbox.getAttribute('aria-hidden') === 'false'){
      if (e.key === 'ArrowLeft') lbPrev.click();
      if (e.key === 'ArrowRight') lbNext.click();
      if (e.key === 'Escape') closeLightbox();
    }
  });

  // Make gallery items focusable for keyboard users
  document.querySelectorAll('.gallery-item').forEach(item => item.setAttribute('tabindex', '0'));

  // Allow Enter/Space to open focused item
  document.addEventListener('keyup', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.classList.contains('gallery-item')){
      openLightboxAt(document.activeElement);
    }
  });

})();
