/* ==========================================================================
   Alabama's Cortes — Interatividade, Combo WhatsApp, Galeria & Lightbox
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_BASE = 'https://api.whatsapp.com/send?phone=5519992198625';

  // Atualiza ano atual no rodapé
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ==================== 1. MENU MOBILE ====================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  function toggleMobileMenu(forceClose = false) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    const isOpen = !mobileDrawer.classList.contains('hidden');
    const nextState = forceClose ? false : !isOpen;

    mobileDrawer.classList.toggle('hidden', !nextState);
    iconOpen?.classList.toggle('hidden', nextState);
    iconClose?.classList.toggle('hidden', !nextState);
    mobileMenuBtn.setAttribute('aria-expanded', String(nextState));
  }

  mobileMenuBtn?.addEventListener('click', () => toggleMobileMenu());

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  // ==================== 2. MONTE SEU COMBO ====================
  const comboCheckboxes = document.querySelectorAll('.combo-checkbox');
  const comboSummaryText = document.getElementById('combo-summary-text');
  const comboTotalPrice = document.getElementById('combo-total-price');
  const comboWhatsappBtn = document.getElementById('combo-whatsapp-btn');

  function updateCombo() {
    if (!comboSummaryText || !comboTotalPrice || !comboWhatsappBtn) return;

    const selected = [];
    let total = 0;

    comboCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        selected.push(checkbox.dataset.name);
        total += Number(checkbox.dataset.price || 0);
      }
    });

    if (selected.length === 0) {
      comboSummaryText.textContent = 'Selecione pelo menos um serviço acima';
      comboTotalPrice.textContent = 'R$ 0';
      comboWhatsappBtn.href = WHATSAPP_BASE;
    } else {
      const joined = selected.join(' + ');
      comboSummaryText.textContent = joined;
      comboTotalPrice.textContent = `R$ ${total}`;
      const message = `Olá! Gostaria de agendar meu combo na Alabama's Cortes: ${joined} (Total: R$ ${total}).`;
      comboWhatsappBtn.href = `${WHATSAPP_BASE}&text=${encodeURIComponent(message)}`;
    }
  }

  comboCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', updateCombo);
  });
  updateCombo();

  // ==================== 3. GALERIA DE CORTES (assets/) ====================
  const galleryItems = [
    { src: 'assets/adulto-1.jpg', category: 'adulto', label: 'Adulto', alt: "Corte masculino adulto estilo 1 - Alabama's Cortes" },
    { src: 'assets/adulto-2.jpg', category: 'adulto', label: 'Adulto', alt: "Corte masculino adulto estilo 2 - Alabama's Cortes" },
    { src: 'assets/infantil-1.jpg', category: 'infantil', label: 'Infantil', alt: "Corte infantil estilo 1 - Alabama's Cortes" },
    { src: 'assets/adulto-3.jpg', category: 'adulto', label: 'Adulto', alt: "Corte masculino adulto estilo 3 - Alabama's Cortes" },
    { src: 'assets/infantil-2.jpg', category: 'infantil', label: 'Infantil', alt: "Corte infantil estilo 2 - Alabama's Cortes" },
    { src: 'assets/adulto-4.jpg', category: 'adulto', label: 'Adulto', alt: "Corte masculino adulto estilo 4 - Alabama's Cortes" },
    { src: 'assets/infantil-3.jpg', category: 'infantil', label: 'Infantil', alt: "Corte infantil estilo 3 - Alabama's Cortes" },
    { src: 'assets/adulto-5.jpg', category: 'adulto', label: 'Adulto', alt: "Corte masculino adulto estilo 5 - Alabama's Cortes" },
    { src: 'assets/infantil-4.jpg', category: 'infantil', label: 'Infantil', alt: "Corte infantil estilo 4 - Alabama's Cortes" },
    { src: 'assets/adulto-6.jpg', category: 'adulto', label: 'Adulto', alt: "Corte masculino adulto estilo 6 - Alabama's Cortes" }
  ];

  const galleryGrid = document.getElementById('gallery-grid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  let currentFilter = 'todos';
  let currentLightboxIndex = 0;

  function getFilteredItems() {
    if (currentFilter === 'todos') return galleryItems;
    return galleryItems.filter((item) => item.category === currentFilter);
  }

  function renderGallery() {
    if (!galleryGrid) return;

    const items = getFilteredItems();
    galleryGrid.innerHTML = '';

    items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-card group relative aspect-[4/5] rounded-2xl overflow-hidden bg-charcoal border border-gold/30 hover:border-gold focus:outline-none focus:ring-2 focus:ring-gold text-left shadow-sm';
      btn.setAttribute('aria-label', `Ampliar ${item.alt}`);

      const badgeClass = item.category === 'infantil'
        ? 'bg-gold text-obsidian'
        : 'bg-obsidian/85 text-gold border border-gold/40';

      btn.innerHTML = `
        <img
          src="${item.src}"
          alt="${item.alt}"
          loading="lazy"
          class="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
        <div class="absolute top-3 left-3">
          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${badgeClass}">
            ${item.label}
          </span>
        </div>
        <div class="absolute bottom-3 inset-x-3 flex items-center justify-between text-white">
          <span class="text-xs font-medium opacity-90">Ver detalhe</span>
          <span class="w-7 h-7 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-obsidian transition-colors">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16zm0-11v6m-3-3h6" />
            </svg>
          </span>
        </div>
      `;

      btn.addEventListener('click', () => openLightbox(idx));
      galleryGrid.appendChild(btn);
    });
  }

  function applyFilter(filterName) {
    currentFilter = filterName;
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === filterName;
      tab.setAttribute('aria-selected', String(active));
      tab.className = active
        ? 'filter-tab px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all bg-obsidian text-gold shadow-sm'
        : 'filter-tab px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-neutral-700 hover:text-obsidian transition-all';
    });
    renderGallery();
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
  });

  // Sincroniza cliques nos links "Galeria" e "Infantil" da navegação
  document.querySelectorAll('[data-nav-filter]').forEach((navLink) => {
    navLink.addEventListener('click', () => {
      applyFilter(navLink.dataset.navFilter);
    });
  });

  renderGallery();

  // ==================== 4. LIGHTBOX / MODAL ====================
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxBadge = document.getElementById('lightbox-badge');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  function updateLightboxContent() {
    const items = getFilteredItems();
    if (items.length === 0) return;

    currentLightboxIndex = (currentLightboxIndex + items.length) % items.length;
    const current = items[currentLightboxIndex];

    if (!lightboxImg) return;

    lightboxImg.src = current.src;
    lightboxImg.alt = current.alt;

    if (lightboxBadge) {
      lightboxBadge.textContent = `Corte ${current.label} • ${currentLightboxIndex + 1} de ${items.length}`;
    }

    if (lightboxCaption) {
      lightboxCaption.textContent = "Acabamento Alabama's Cortes — Indaiatuba, SP";
    }
  }

  function openLightbox(index) {
    if (!lightboxModal) return;
    currentLightboxIndex = index;
    updateLightboxContent();
    lightboxModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function navigateLightbox(step) {
    const items = getFilteredItems();
    if (items.length === 0) return;

    currentLightboxIndex = (currentLightboxIndex + step + items.length) % items.length;
    updateLightboxContent();
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => navigateLightbox(-1));
  lightboxNext?.addEventListener('click', () => navigateLightbox(1));

  lightboxModal?.addEventListener('click', (event) => {
    if (event.target === lightboxModal) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') navigateLightbox(-1);
    if (event.key === 'ArrowRight') navigateLightbox(1);
  });

  // ==================== 5. ANIMAÇÃO SUAVE NO SCROLL ====================
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-ready');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    document.querySelectorAll('.reveal-item').forEach((element) => {
      observer.observe(element);
    });
  }
});