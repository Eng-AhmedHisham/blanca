// إخفاء شاشة التحميل بسرعة وفخامة (1.35 ثانية) ثم إنزال الهيدر بحركة سينمائية
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('blancaPreloader');
    const header = document.getElementById('mainHeader');
    if (preloader) {
      preloader.classList.add('preloader-hidden');
    }
    if (header) {
      setTimeout(() => header.classList.add('header-entered'), 180);
    }
  }, 1350);
});

// تفاعل الهيدر مع التمرير (Scroll)
window.addEventListener('scroll', () => {
  const header = document.getElementById('mainHeader');
  if (!header) return;
  if (window.scrollY > 24) {
    header.classList.add('header-scrolled');
  } else {
    header.classList.remove('header-scrolled');
  }
}, { passive: true });

// فتح وقفل قائمة الموبايل بحركة الطبقات
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('is-open'));
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.remove('is-open'));
  });
}

// نهاية الفوتر 
// بداية الهيرو 
const heroModes = {
  'real-estate': {
    kicker: 'التسويق العقاري — بلانكا',
    title: 'فخامة تُرى..',
    accent: 'وقرار يُعاش',
    desc: 'وحدات سكنية وتجارية مختارة بعناية في مواقع حيوية مع متابعة تعاقدية واضحة.',
    cta: 'احجز معاينة عقارية',
    href: '#real-estate',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    wa: 'أهلاً بلانكا، أرغب في حجز معاينة عقارية.'
  },
  finishing: {
    kicker: 'أعمال التشطيبات — بلانكا',
    title: 'هندسة تسبق..',
    accent: 'التفاصيل',
    desc: 'باقات تشطيب متكاملة من المحارة حتى التسليم الفندقي بإشراف هندسي ومواعيد محددة.',
    cta: 'اطلب مقايسة تشطيب',
    href: '#finishing',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    wa: 'أهلاً بلانكا، أرغب في طلب مقايسة تشطيب.'
  },
  cars: {
    kicker: 'أسطول السيارات — بلانكا',
    title: 'انطلاقة هادئة..',
    accent: 'بمعايير VIP',
    desc: 'سيارات مفحوصة ومجهزة للحجز اليومي والشهري والانتقالات الخاصة بكل راحة.',
    cta: 'احجز سيارة الآن',
    href: '#cars',
    img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85',
    wa: 'أهلاً بلانكا، أرغب في حجز سيارة.'
  }
};

const heroTabs = Array.from(document.querySelectorAll('.hero-tab-btn'));
const heroPanel = document.getElementById('heroTabsPanel');
const HERO_INTERVAL_MS = 5500;
let heroIndex = 0;
let heroTimer = null;

function applyHeroMode(modeKey) {
  const mode = heroModes[modeKey];
  if (!mode) return;

  heroTabs.forEach((t) => {
    const isMatch = t.dataset.heroMode === modeKey;
    t.classList.toggle('is-active', isMatch);
    if (isMatch) {
      const bar = t.querySelector('.hero-tab-progress');
      if (bar) {
        bar.classList.remove('hero-tab-progress');
        void bar.offsetWidth;
        bar.classList.add('hero-tab-progress');
      }
    }
  });

  const kicker = document.getElementById('heroKicker');
  const title = document.getElementById('heroTitle');
  const desc = document.getElementById('heroDesc');
  const ctaLabel = document.getElementById('heroCtaLabel');
  const sectionLink = document.getElementById('heroSectionLink');
  const waBtn = document.getElementById('heroWaBtn');
  const stageImg = document.getElementById('heroStageImg');

  if (kicker) kicker.textContent = mode.kicker;
  if (title) {
    title.innerHTML = `${mode.title}<span class="block text-transparent bg-clip-text bg-gradient-to-l from-cyanGlow via-sky-200 to-iceWhite mt-1">${mode.accent}</span>`;
  }
  if (desc) desc.textContent = mode.desc;
  if (ctaLabel) ctaLabel.textContent = mode.cta;
  if (sectionLink) sectionLink.setAttribute('href', mode.href);
  if (waBtn) {
    waBtn.setAttribute('href', `https://wa.me/201126610007?text=${encodeURIComponent(mode.wa)}`);
  }
  if (stageImg) {
    stageImg.style.opacity = '0.35';
    stageImg.src = mode.img;
    stageImg.onload = () => { stageImg.style.opacity = '1'; };
  }
}

function startHeroAutoRotate() {
  stopHeroAutoRotate();
  if (heroTabs.length < 2) return;
  heroTimer = setInterval(() => {
    heroIndex = (heroIndex + 1) % heroTabs.length;
    applyHeroMode(heroTabs[heroIndex].dataset.heroMode);
  }, HERO_INTERVAL_MS);
}

function stopHeroAutoRotate() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

if (heroTabs.length) {
  heroTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      heroIndex = idx;
      applyHeroMode(btn.dataset.heroMode);
      startHeroAutoRotate();
    });
  });

  if (heroPanel) {
    heroPanel.addEventListener('mouseenter', stopHeroAutoRotate);
    heroPanel.addEventListener('mouseleave', startHeroAutoRotate);
  }

  startHeroAutoRotate();
}
// نهاية الهيرو 
// =========================================================================
// قسم العقارات السينمائي الكامل (صور متعددة + فيديو + نقاط + تقليب تلقائي + جاهز للداشبورد)
// =========================================================================
const propertiesData = [
  {
    id: 'BL-101',
    title: 'شقة مودرن فاخرة بإطلالة مفتوحة',
    type: 'sale',
    typeLabel: 'تمليك',
    status: 'available',
    location: 'زهراء مدينة نصر — شارع السلاب',
    area: '185 م²',
    rooms: '3 غرف • 2 حمام',
    price: '4,850,000 ج.م',
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85' },
      { type: 'video', src: 'https://www.w3schools.com/html/mov_bbb.mp4', poster: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80' }
    ]
  },
  {
    id: 'BL-102',
    title: 'شقة مفروشة بالكامل تشطيب فندقي',
    type: 'rent',
    typeLabel: 'إيجار',
    status: 'reserved',
    location: 'مدينة نصر — المنطقة السادسة',
    area: '150 م²',
    rooms: '2 غرفة • 2 حمام',
    price: '28,000 ج.م / شهرياً',
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1100&q=85' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1100&q=85' }
    ]
  },
  {
    id: 'BL-103',
    title: 'مقر إداري مجهز على شارع رئيسي',
    type: 'commercial',
    typeLabel: 'تجاري / إداري',
    status: 'sold',
    location: 'زهراء مدينة نصر — محور رئيسي',
    area: '210 م²',
    rooms: '4 مكاتب • استقبال',
    price: '6,200,000 ج.م',
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1100&q=85' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85' }
    ]
  }
];

const statusMap = {
  available: { label: 'متاح', cls: 'status-badge-available' },
  reserved: { label: 'محجوز', cls: 'status-badge-reserved' },
  sold: { label: 'تم البيع', cls: 'status-badge-sold' }
};

let cardAutoTimers = [];
let activeModalMedia = [];
let activeModalIndex = 0;

function clearCardAutoTimers() {
  cardAutoTimers.forEach((t) => clearInterval(t));
  cardAutoTimers = [];
}

function sanitizeUrl(url, fallback) {
  if (typeof url !== 'string' || !url.trim()) return fallback;
  const trimmed = url.trim();
  return /^(https?:\/\/|\/|\.\/|\.\.\/)/i.test(trimmed) ? trimmed : fallback;
}

function renderModalSlide() {
  const stage = document.getElementById('modalStage');
  const counter = document.getElementById('modalCounter');
  const item = activeModalMedia[activeModalIndex];
  if (!stage || !item) return;

  if (item.type === 'video') {
    const src = sanitizeUrl(item.src, '');
    const poster = sanitizeUrl(item.poster, '');
    stage.innerHTML = `<video src="${src}" poster="${poster}" controls autoplay playsinline class="w-full h-full object-contain bg-black"></video>`;
  } else {
    const src = sanitizeUrl(item.src, 'https://placehold.co/1100x700/0A1424/38BDF8?text=BLANCA');
    stage.innerHTML = `<img src="${src}" alt="معاينة الوحدة" class="w-full h-full object-contain" />`;
  }
  if (counter) counter.textContent = `${activeModalIndex + 1} / ${activeModalMedia.length}`;
}

function openMediaModal(propertyId, startIndex = 0) {
  const prop = propertiesData.find((p) => p.id === propertyId);
  const modal = document.getElementById('mediaModal');
  const title = document.getElementById('modalTitle');
  if (!prop || !modal) return;
  activeModalMedia = prop.media || [];
  activeModalIndex = startIndex;
  if (title) title.textContent = `${prop.id} — ${prop.title}`;
  renderModalSlide();
  modal.classList.add('is-open');
}

function closeMediaModalFn() {
  const modal = document.getElementById('mediaModal');
  const stage = document.getElementById('modalStage');
  if (modal) modal.classList.remove('is-open');
  if (stage) stage.innerHTML = '';
}

document.getElementById('closeMediaModal')?.addEventListener('click', closeMediaModalFn);
document.getElementById('mediaModal')?.addEventListener('click', (e) => {
  if (e.target.id === 'mediaModal') closeMediaModalFn();
});
document.getElementById('modalPrev')?.addEventListener('click', () => {
  if (!activeModalMedia.length) return;
  activeModalIndex = (activeModalIndex - 1 + activeModalMedia.length) % activeModalMedia.length;
  renderModalSlide();
});
document.getElementById('modalNext')?.addEventListener('click', () => {
  if (!activeModalMedia.length) return;
  activeModalIndex = (activeModalIndex + 1) % activeModalMedia.length;
  renderModalSlide();
});

document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('mediaModal');
  if (!modal || !modal.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeMediaModalFn();
  if (e.key === 'ArrowLeft' && activeModalMedia.length) {
    activeModalIndex = (activeModalIndex + 1) % activeModalMedia.length;
    renderModalSlide();
  }
  if (e.key === 'ArrowRight' && activeModalMedia.length) {
    activeModalIndex = (activeModalIndex - 1 + activeModalMedia.length) % activeModalMedia.length;
    renderModalSlide();
  }
});

function updateResultsCounter(count, filter) {
  const counterEl = document.getElementById('propertiesCount');
  if (!counterEl) return;
  const labelMap = {
    all: 'إجمالي الوحدات',
    sale: 'وحدات تمليك',
    rent: 'وحدات إيجار',
    commercial: 'وحدات تجارية / إدارية'
  };
  counterEl.textContent = `${labelMap[filter] || 'الوحدات'}: ${count}`;
}

function renderProperties(filter = 'all') {
  const grid = document.getElementById('propertiesGrid');
  if (!grid) return;
  clearCardAutoTimers();

  const filtered = filter === 'all' ? propertiesData : propertiesData.filter((item) => item.type === filter);
  updateResultsCounter(filtered.length, filter);

  if (!filtered.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-14 px-6 rounded-3xl border border-white/10 bg-navyCard/60 text-slateSoft text-sm font-bold">لا توجد وحدات متاحة حالياً في هذا التصنيف.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((item, idx) => {
    const mediaList = Array.isArray(item.media) && item.media.length ? item.media : [{ type: 'image', src: 'https://placehold.co/900x600/0A1424/38BDF8?text=BLANCA' }];
    const first = mediaList[0];
    const hasVideo = mediaList.some((m) => m.type === 'video');
    const statusKey = item.status || 'available';
    const st = statusMap[statusKey] || statusMap.available;
    const isSold = statusKey === 'sold';
    const waText = isSold
      ? `أهلاً بلانكا، الوحدة ${item.id} (${item.title}) مباعة؛ أرجو إبلاغي بوحدات مشابهة.`
      : `أهلاً بلانكا، أستفسر عن الوحدة رقم ${item.id} (${item.title}) — ${item.location}.`;
    const waLink = `https://wa.me/201126610007?text=${encodeURIComponent(waText)}`;
    const firstImgSrc = sanitizeUrl(first.type === 'video' ? first.poster : first.src, 'https://placehold.co/900x600/0A1424/38BDF8?text=BLANCA+REAL+ESTATE');

    return `
      <article class="property-card reveal-cinema is-visible flex flex-col" style="transition-delay:${idx * 100}ms" data-prop-id="${item.id}" data-slide="0">
        <div class="relative h-60 overflow-hidden cursor-pointer js-open-modal">
          <img src="${firstImgSrc}" alt="${item.title}" loading="lazy" class="js-card-img w-full h-full object-cover block transition-opacity duration-300" onerror="this.onerror=null;this.src='https://placehold.co/900x600/0A1424/38BDF8?text=BLANCA+REAL+ESTATE';" />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-navyDeep/95 via-navyDeep/15 to-transparent"></div>
          <div class="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <span class="px-3 py-1 rounded-full bg-navyDeep/80 backdrop-blur-md border border-cyanGlow/40 text-cyanGlow text-[11px] font-black">${item.typeLabel}</span>
            <span class="px-2.5 py-1 rounded-full backdrop-blur-md text-[10px] font-black ${st.cls}">${st.label}</span>
          </div>
          <div class="js-video-icon ${first.type === 'video' ? '' : 'hidden'} card-video-play">▶</div>
          <button type="button" class="js-copy-code absolute bottom-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-navyDeep/85 border border-white/15 hover:border-cyanGlow/60 text-iceWhite text-[11px] font-bold transition">${item.id}</button>
          ${mediaList.length > 1 ? `
            <div class="card-dots">${mediaList.map((_, dIdx) => `<button type="button" class="card-dot ${dIdx === 0 ? 'is-active' : ''}" data-dot-idx="${dIdx}"></button>`).join('')}</div>
            <button type="button" class="card-media-nav right-2 js-prev-slide">→</button>
            <button type="button" class="card-media-nav left-2 js-next-slide">←</button>
          ` : ''}
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between gap-4 text-right">
          <div class="space-y-2">
            <h3 class="text-lg font-black text-iceWhite leading-snug">${item.title}</h3>
            <p class="text-xs text-slateSoft">${item.location}</p>
            <div class="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold text-slateSoft">
              <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">${item.area}</span>
              <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">${item.rooms}</span>
              ${hasVideo ? `<span class="px-2.5 py-1 rounded-lg bg-cyanGlow/10 border border-cyanGlow/30 text-cyanGlow">يوجد فيديو</span>` : ''}
            </div>
          </div>
          <div class="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <div>
              <span class="block text-[10px] text-slateSoft">السعر / الإيجار</span>
              <span class="block text-base font-black text-cyanGlow">${item.price}</span>
            </div>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full text-xs font-black btn-blanca-cyan whitespace-nowrap">
              ${isSold ? 'تنبيه بمشابهة' : 'استفسر الآن'}
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.property-card').forEach((card, cardIdx) => {
    const id = card.dataset.propId;
    const prop = propertiesData.find((p) => p.id === id);
    if (!prop || !Array.isArray(prop.media) || !prop.media.length) return;

    const imgEl = card.querySelector('.js-card-img');
    const videoIcon = card.querySelector('.js-video-icon');
    const dots = card.querySelectorAll('.card-dot');
    const copyBtn = card.querySelector('.js-copy-code');
    let isHovered = false;

    const updateCardSlide = (newIdx) => {
      const total = prop.media.length;
      const wrapped = (newIdx + total) % total;
      card.dataset.slide = String(wrapped);
      const m = prop.media[wrapped];
      if (imgEl) {
        imgEl.style.opacity = '0.35';
        imgEl.src = sanitizeUrl(m.type === 'video' ? m.poster : m.src, 'https://placehold.co/900x600/0A1424/38BDF8?text=BLANCA+REAL+ESTATE');
        imgEl.onload = () => { imgEl.style.opacity = '1'; };
      }
      if (videoIcon) videoIcon.classList.toggle('hidden', m.type !== 'video');
      dots.forEach((d, i) => d.classList.toggle('is-active', i === wrapped));
    };

    copyBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      navigator.clipboard?.writeText(prop.id).then(() => {
        const old = copyBtn.textContent;
        copyBtn.textContent = 'تم النسخ ✓';
        setTimeout(() => { copyBtn.textContent = old; }, 1400);
      }).catch(() => {});
    });

    card.querySelector('.js-prev-slide')?.addEventListener('click', (e) => { e.stopPropagation(); updateCardSlide(Number(card.dataset.slide) - 1); });
    card.querySelector('.js-next-slide')?.addEventListener('click', (e) => { e.stopPropagation(); updateCardSlide(Number(card.dataset.slide) + 1); });
    dots.forEach((dot) => dot.addEventListener('click', (e) => { e.stopPropagation(); updateCardSlide(Number(dot.dataset.dotIdx)); }));
    card.querySelector('.js-open-modal')?.addEventListener('click', () => openMediaModal(id, Number(card.dataset.slide)));

    if (prop.media.length > 1) {
      card.addEventListener('mouseenter', () => { isHovered = true; });
      card.addEventListener('mouseleave', () => { isHovered = false; });
      const timer = setInterval(() => {
        if (isHovered) return;
        const nextIdx = (Number(card.dataset.slide) + 1) % prop.media.length;
        if (prop.media[nextIdx].type === 'image') updateCardSlide(nextIdx);
      }, 4200 + cardIdx * 900);
      cardAutoTimers.push(timer);
    }
  });
}

document.querySelectorAll('#propertyFilters .filter-pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#propertyFilters .filter-pill-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderProperties(btn.dataset.filter);
  });
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => renderProperties('all'));
} else {
  renderProperties('all');
}
// ===============================================================================================================
// ===============================================================================================================
// ===============================================================================================================
// قسم التشطيبات
const blancaFinishingData = [
  {
    id: 'FN-201',
    title: 'باقة تسليم مفتاح — الترا مودرن',
    type: 'turnkey',
    typeLabel: 'تسليم مفتاح',
    status: 'available',
    location: 'دمياط الجديدة — الحي المتميز',
    area: '120 - 250 م²',
    rooms: '60 - 90 يوم',
    price: 'من 4,200 ج.م / م²',
    featured: true,
    highlights: ['تأسيس كهرباء وسباكة معتمد', 'أرضيات بورسلين مستورد', 'إضاءة مخفية وجبس بورد'],
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85' },
      { type: 'video', src: 'https://www.w3schools.com/html/mov_bbb.mp4', poster: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80' }
    ]
  },
  {
    id: 'FN-202',
    title: 'باقة نصف تشطيب هندسي متكامل',
    type: 'semi',
    typeLabel: 'نصف تشطيب',
    status: 'available',
    location: 'شارع السلاب الرئيسي',
    area: '100 - 300 م²',
    rooms: '35 - 50 يوم',
    price: 'من 2,400 ج.م / م²',
    featured: false,
    highlights: ['محارة ليزر معالجة', 'عزل حراري ومائي', 'حلوق خشب وتأسيس تكييف'],
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1100&q=85' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1100&q=85' }
    ]
  },
  {
    id: 'FN-203',
    title: 'تصميم وتنفيذ واجهات ومقرات إدارية',
    type: 'commercial',
    typeLabel: 'تجاري / إداري',
    status: 'available',
    location: 'محاور رئيسية — دمياط الجديدة',
    area: '150 - 500 م²',
    rooms: '45 - 75 يوم',
    price: 'حسب المعاينة',
    featured: true,
    highlights: ['مخطط 3D تفصيلي', 'إشراف هندسي يومي', 'خامات مقاومة للاستخدام الكثيف'],
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1100&q=85' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85' }
    ]
  }
];

const blancaTimelineSteps = [
  { step: '01', title: 'معاينة ورفع مقاسات', desc: 'نزول مهندس مختص لتقييم الموقع وتحديد المساحات الفعلية.' },
  { step: '02', title: 'تصميم 3D ومقايسة', desc: 'توزيع فراغات عملي ومقايسة واضحة قبل بدء أي بند.' },
  { step: '03', title: 'توريد وإشراف يومي', desc: 'خامات مطابقة للمواصفات مع تقارير متابعة مستمرة.' },
  { step: '04', title: 'استلام نهائي بضمان', desc: 'فحص كامل للتشطيب والكهرباء والسباكة قبل التسليم.' }
];

const blancaGuarantees = [
  { title: 'عقد وجدول زمني واضح', desc: 'بنود محددة ومواعيد تسليم موثقة بدون مفاجآت.' },
  { title: 'خامات أصلية معتمدة', desc: 'توريد مباشر من موردين معروفين مع مطابقة العينات.' },
  { title: 'إشراف هندسي متواصل', desc: 'تقارير صور وفيديو دورية لمراحل التنفيذ حتى الاستلام.' }
];

let finishingTimers = [];
let activeFinishingFilter = 'all';

function clearFinishingTimers() {
  finishingTimers.forEach((t) => clearInterval(t));
  finishingTimers = [];
}

function openFinishingModal(pkgId, startIndex = 0) {
  const pkg = blancaFinishingData.find((p) => p.id === pkgId);
  const modal = document.getElementById('mediaModal');
  const title = document.getElementById('modalTitle');
  if (!pkg || !modal) return;
  const mediaList = Array.isArray(pkg.media) ? pkg.media : [];
  const safeIdx = mediaList.length
    ? (((Number(startIndex) || 0) % mediaList.length) + mediaList.length) % mediaList.length
    : 0;
  activeModalMedia = mediaList;
  activeModalIndex = safeIdx;
  if (title) title.textContent = `${pkg.id} — ${pkg.title}`;
  renderModalSlide();
  modal.classList.add('is-open');
}

function renderFinishingTimeline() {
  const el = document.getElementById('finishingTimeline');
  if (!el) return;
  el.innerHTML = blancaTimelineSteps.map((s, i) => `
    <div class="fn-reveal is-revealed fn-step-card rounded-3xl p-4 text-right space-y-1.5" style="transition-delay:${i * 80}ms">
      <span class="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-cyanGlow/15 border border-cyanGlow/35 text-cyanGlow text-[11px] font-black">${s.step}</span>
      <h4 class="text-sm sm:text-base font-black text-iceWhite">${s.title}</h4>
      <p class="text-xs text-slateSoft leading-relaxed">${s.desc}</p>
    </div>
  `).join('');
}

function renderFinishingGuarantees() {
  const el = document.getElementById('finishingGuarantees');
  if (!el) return;
  const waUrl = `https://wa.me/201126610007?text=${encodeURIComponent('أهلاً بلانكا، أرغب في حجز معاينة هندسية مجانية لتشطيب وحدتي.')}`;
  el.innerHTML = `
    <div class="fn-estimator rounded-[28px] p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="text-right">
          <span class="text-[11px] font-black text-cyanGlow">التزام بلانكا الهندسي</span>
          <h3 class="text-lg sm:text-xl font-black text-iceWhite">ضمانات واضحة قبل بدء التنفيذ</h3>
        </div>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full text-xs font-black btn-blanca-cyan text-center whitespace-nowrap">احجز معاينة هندسية</a>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        ${blancaGuarantees.map((g) => `
          <div class="rounded-2xl bg-navyDeep/65 border border-white/10 p-4 text-right space-y-1">
            <h4 class="text-sm font-black text-cyanGlow">${g.title}</h4>
            <p class="text-xs text-slateSoft leading-relaxed">${g.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderFinishing(filter = 'all') {
  activeFinishingFilter = filter;
  const grid = document.getElementById('finishingGrid');
  if (!grid) return;
  clearFinishingTimers();

  const filtered = filter === 'all' ? blancaFinishingData : blancaFinishingData.filter((i) => i.type === filter);
  const countEl = document.getElementById('finishingCount');
  if (countEl) {
    const labelMap = {
      all: 'إجمالي الباقات',
      turnkey: 'تسليم مفتاح',
      semi: 'نصف تشطيب',
      commercial: 'تجاري / إداري'
    };
    countEl.textContent = `${labelMap[filter] || 'الباقات'}: ${filtered.length}`;
  }
  if (!filtered.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 rounded-3xl border border-white/10 bg-navyCard/60 text-slateSoft text-sm font-bold">لا توجد باقات متاحة حالياً.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((item, idx) => {
    const mediaList = Array.isArray(item.media) && item.media.length ? item.media : [{ type: 'image', src: 'https://placehold.co/1000x700/0A1424/38BDF8?text=BLANCA+FINISHING' }];
    const first = mediaList[0];
    const hasVideo = mediaList.some((m) => m.type === 'video');
    const firstImgSrc = sanitizeUrl(first.type === 'video' ? first.poster : first.src, 'https://placehold.co/1000x700/0A1424/38BDF8?text=BLANCA+FINISHING');
    const waLink = `https://wa.me/201126610007?text=${encodeURIComponent(`أهلاً بلانكا، أرغب في معاينة وطلب عرض سعر لـ (${item.title}) — ${item.location}.`)}`;

    return `
      <article class="property-card reveal-cinema is-visible ${item.featured ? 'is-featured' : ''} flex flex-col" style="transition-delay:${idx * 100}ms" data-fn-id="${item.id}" data-slide="0">
        <div class="relative h-60 overflow-hidden cursor-pointer js-open-modal">
          <img src="${firstImgSrc}" alt="${item.title}" loading="lazy" class="js-card-img w-full h-full object-cover block transition-opacity duration-300" onerror="this.onerror=null;this.src='https://placehold.co/1000x700/0A1424/38BDF8?text=BLANCA+FINISHING';" />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-navyDeep/95 via-navyDeep/15 to-transparent"></div>
          <div class="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <span class="px-3 py-1 rounded-full bg-navyDeep/80 backdrop-blur-md border border-cyanGlow/40 text-cyanGlow text-[11px] font-black">${item.typeLabel}</span>
            ${item.featured ? `<span class="px-2.5 py-1 rounded-full bg-cyanGlow text-navyDeep text-[10px] font-black">الأكثر طلباً</span>` : ''}
          </div>
          <div class="js-video-icon ${first.type === 'video' ? '' : 'hidden'} card-video-play">▶</div>
          <button type="button" class="js-copy-code absolute bottom-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-navyDeep/85 border border-white/15 hover:border-cyanGlow/60 text-iceWhite text-[11px] font-bold transition">${item.id}</button>
          ${mediaList.length > 1 ? `
            <div class="card-dots">${mediaList.map((_, dIdx) => `<button type="button" class="card-dot ${dIdx === 0 ? 'is-active' : ''}" data-dot-idx="${dIdx}"></button>`).join('')}</div>
            <button type="button" class="card-media-nav right-2 js-prev-slide">→</button>
            <button type="button" class="card-media-nav left-2 js-next-slide">←</button>
          ` : ''}
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between gap-4 text-right">
          <div class="space-y-2">
            <h3 class="text-lg font-black text-iceWhite leading-snug">${item.title}</h3>
            <p class="text-xs text-slateSoft">${item.location}</p>
            <div class="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold text-slateSoft">
              <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">${item.area}</span>
              <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">${item.rooms}</span>
              ${hasVideo ? `<span class="px-2.5 py-1 rounded-lg bg-cyanGlow/10 border border-cyanGlow/30 text-cyanGlow">يوجد فيديو</span>` : ''}
            </div>
            <ul class="space-y-1 pt-1 text-xs text-iceWhite/85">
              ${(item.highlights || []).map((h) => `<li>• ${h}</li>`).join('')}
            </ul>
          </div>
          <div class="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <div>
              <span class="block text-[10px] text-slateSoft">التكلفة التقديرية</span>
              <span class="block text-base font-black text-cyanGlow">${item.price}</span>
            </div>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full text-xs font-black btn-blanca-cyan whitespace-nowrap">اطلب معاينة</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.property-card').forEach((card, cardIdx) => {
    const id = card.dataset.fnId;
    const pkg = blancaFinishingData.find((p) => p.id === id);
    if (!pkg || !Array.isArray(pkg.media) || !pkg.media.length) return;

    const imgEl = card.querySelector('.js-card-img');
    const videoIcon = card.querySelector('.js-video-icon');
    const dots = card.querySelectorAll('.card-dot');
    const copyBtn = card.querySelector('.js-copy-code');
    let isHovered = false;

    const updateCardSlide = (newIdx) => {
      const total = pkg.media.length;
      const wrapped = (newIdx + total) % total;
      card.dataset.slide = String(wrapped);
      const m = pkg.media[wrapped];
      if (imgEl) {
        imgEl.style.opacity = '0.35';
        imgEl.src = sanitizeUrl(m.type === 'video' ? m.poster : m.src, 'https://placehold.co/1000x700/0A1424/38BDF8?text=BLANCA+FINISHING');
        imgEl.onload = () => { imgEl.style.opacity = '1'; };
      }
      if (videoIcon) videoIcon.classList.toggle('hidden', m.type !== 'video');
      dots.forEach((d, i) => d.classList.toggle('is-active', i === wrapped));
    };

    copyBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      navigator.clipboard?.writeText(pkg.id).then(() => {
        const old = copyBtn.textContent;
        copyBtn.textContent = 'تم النسخ ✓';
        setTimeout(() => { copyBtn.textContent = old; }, 1400);
      }).catch(() => {});
    });

    card.querySelector('.js-prev-slide')?.addEventListener('click', (e) => { e.stopPropagation(); updateCardSlide(Number(card.dataset.slide) - 1); });
    card.querySelector('.js-next-slide')?.addEventListener('click', (e) => { e.stopPropagation(); updateCardSlide(Number(card.dataset.slide) + 1); });
    dots.forEach((dot) => dot.addEventListener('click', (e) => { e.stopPropagation(); updateCardSlide(Number(dot.dataset.dotIdx)); }));
    card.querySelector('.js-open-modal')?.addEventListener('click', () => openFinishingModal(id, Number(card.dataset.slide)));

    if (pkg.media.length > 1) {
      card.addEventListener('mouseenter', () => { isHovered = true; });
      card.addEventListener('mouseleave', () => { isHovered = false; });
      const timer = setInterval(() => {
        if (isHovered) return;
        const nextIdx = (Number(card.dataset.slide) + 1) % pkg.media.length;
        if (pkg.media[nextIdx].type === 'image') updateCardSlide(nextIdx);
      }, 4200 + cardIdx * 900);
      finishingTimers.push(timer);
    }
  });
}

document.querySelectorAll('#finishingFilters .filter-pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#finishingFilters .filter-pill-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderFinishing(btn.dataset.filter);
  });
});

renderFinishingTimeline();
renderFinishingGuarantees();
renderFinishing('all');

window.refreshBlancaFinishing = (nextData) => {
  if (Array.isArray(nextData)) {
    blancaFinishingData.splice(0, blancaFinishingData.length, ...nextData);
  }
  renderFinishingTimeline();
  renderFinishingGuarantees();
  renderFinishing(activeFinishingFilter);
};
// =====================================================================================
// =====================================================================================
// =====================================================================================
// =====================================================================================
// قسم السيارات 
const blancaCarsData = [
  {
    id: 'CR-301',
    title: 'سيدان فاخرة — راحة يومية',
    type: 'daily',
    typeLabel: 'يومي',
    status: 'available',
    location: 'استلام فوري — زهراء مدينة نصر',
    area: 'أوتوماتيك',
    rooms: '5 ركاب • تأمين شامل',
    price: '1,850 ج.م / يوم',
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1100&q=85' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1100&q=85' }
    ]
  },
  {
    id: 'CR-302',
    title: 'SUV عائلية — عقود شهرية',
    type: 'monthly',
    typeLabel: 'شهري',
    status: 'reserved',
    location: 'تسليم للمقر أو المطار',
    area: 'دفع رباعي',
    rooms: '7 ركاب • صيانة دورية',
    price: '36,000 ج.م / شهر',
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1100&q=85' },
      { type: 'video', src: 'https://www.w3schools.com/html/mov_bbb.mp4', poster: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80' }
    ]
  },
  {
    id: 'CR-303',
    title: 'VIP بسائق خاص — انتقالات ومناسبات',
    type: 'vip',
    typeLabel: 'VIP / مناسبات',
    status: 'available',
    location: 'تغطية القاهرة الكبرى والمدن الجديدة',
    area: 'سائق خاص',
    rooms: 'مقصورة جلد • واي فاي',
    price: 'حسب المسار والمدة',
    media: [
      { type: 'image', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1100&q=85' }
    ]
  }
];

let carsTimers = [];
let activeCarFilter = 'all';

function clearCarsTimers() {
  carsTimers.forEach((t) => clearInterval(t));
  carsTimers = [];
}

function openCarModal(carId, startIndex = 0) {
  const car = blancaCarsData.find((c) => c.id === carId);
  const modal = document.getElementById('mediaModal');
  const title = document.getElementById('modalTitle');
  if (!car || !modal) return;

  const mediaList = Array.isArray(car.media) ? car.media : [];
  const safeIdx = mediaList.length
    ? (((Number(startIndex) || 0) % mediaList.length) + mediaList.length) % mediaList.length
    : 0;

  activeModalMedia = mediaList;
  activeModalIndex = safeIdx;
  if (title) title.textContent = `${car.id} — ${car.title}`;
  renderModalSlide();
  modal.classList.add('is-open');
}

function updateCarsCounter(count, filter) {
  const el = document.getElementById('carsCount');
  if (!el) return;
  const map = { all: 'إجمالي السيارات', daily: 'حجز يومي', monthly: 'حجز شهري', vip: 'VIP / مناسبات' };
  el.textContent = `${map[filter] || 'السيارات'}: ${count}`;
}

function renderCars(filter = 'all') {
  activeCarFilter = filter;
  const grid = document.getElementById('carsGrid');
  if (!grid) return;
  clearCarsTimers();

  const filtered = filter === 'all' ? blancaCarsData : blancaCarsData.filter((c) => c.type === filter);
  updateCarsCounter(filtered.length, filter);

  if (!filtered.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 rounded-3xl border border-white/10 bg-navyCard/60 text-slateSoft text-sm font-bold">لا توجد سيارات متاحة حالياً.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((item, idx) => {
    const mediaList = item.media?.length ? item.media : [{ type: 'image', src: 'https://placehold.co/1000x700/0A1424/38BDF8?text=BLANCA+CARS' }];
    const first = mediaList[0];
    const hasVideo = mediaList.some((m) => m.type === 'video');
    const st = statusMap[item.status] || statusMap.available;
    const firstSrc = sanitizeUrl(first.type === 'video' ? first.poster : first.src, 'https://placehold.co/1000x700/0A1424/38BDF8?text=BLANCA+CARS');
    const waLink = `https://wa.me/201126610007?text=${encodeURIComponent(`أهلاً بلانكا، أرغب في حجز السيارة (${item.id} - ${item.title}).`)}`;

    return `
      <article class="property-card reveal-cinema is-visible flex flex-col" style="transition-delay:${idx * 100}ms" data-car-id="${item.id}" data-slide="0">
        <div class="relative h-60 overflow-hidden cursor-pointer js-open-modal">
          <img src="${firstSrc}" alt="${item.title}" loading="lazy" class="js-card-img w-full h-full object-cover block transition-opacity duration-300" onerror="this.onerror=null;this.src='https://placehold.co/1000x700/0A1424/38BDF8?text=BLANCA+CARS';" />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-navyDeep/95 via-navyDeep/15 to-transparent"></div>
          <div class="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <span class="px-3 py-1 rounded-full bg-navyDeep/80 border border-cyanGlow/40 text-cyanGlow text-[11px] font-black">${item.typeLabel}</span>
            <span class="px-2.5 py-1 rounded-full text-[10px] font-black ${st.cls}">${st.label}</span>
          </div>
          <div class="js-video-icon ${first.type === 'video' ? '' : 'hidden'} card-video-play">▶</div>
          ${mediaList.length > 1 ? `
            <div class="card-dots">${mediaList.map((_, dIdx) => `<button type="button" class="card-dot ${dIdx === 0 ? 'is-active' : ''}" data-dot-idx="${dIdx}"></button>`).join('')}</div>
            <button type="button" class="card-media-nav right-2 js-prev-slide">→</button>
            <button type="button" class="card-media-nav left-2 js-next-slide">←</button>
          ` : ''}
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between gap-4 text-right">
          <div class="space-y-2">
            <h3 class="text-lg font-black text-iceWhite leading-snug">${item.title}</h3>
            <p class="text-xs text-slateSoft">${item.location}</p>
            <div class="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold text-slateSoft">
              <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">${item.area}</span>
              <span class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">${item.rooms}</span>
              ${hasVideo ? `<span class="px-2.5 py-1 rounded-lg bg-cyanGlow/10 border border-cyanGlow/30 text-cyanGlow">يوجد فيديو</span>` : ''}
            </div>
          </div>
          <div class="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <div>
              <span class="block text-[10px] text-slateSoft">سعر الحجز</span>
              <span class="block text-base font-black text-cyanGlow">${item.price}</span>
            </div>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full text-xs font-black btn-blanca-cyan whitespace-nowrap">احجز الآن</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.property-card').forEach((card, cardIdx) => {
    const car = blancaCarsData.find((c) => c.id === card.dataset.carId);
    if (!car?.media?.length) return;
    const imgEl = card.querySelector('.js-card-img');
    const videoIcon = card.querySelector('.js-video-icon');
    const dots = card.querySelectorAll('.card-dot');
    let isHovered = false;

    const updateSlide = (nextIdx) => {
      const wrapped = (nextIdx + car.media.length) % car.media.length;
      card.dataset.slide = String(wrapped);
      const m = car.media[wrapped];
      if (imgEl) {
        imgEl.style.opacity = '0.35';
        imgEl.src = sanitizeUrl(m.type === 'video' ? m.poster : m.src, 'https://placehold.co/1000x700/0A1424/38BDF8?text=BLANCA+CARS');
        imgEl.onload = () => { imgEl.style.opacity = '1'; };
      }
      if (videoIcon) videoIcon.classList.toggle('hidden', m.type !== 'video');
      dots.forEach((d, i) => d.classList.toggle('is-active', i === wrapped));
    };

    card.querySelector('.js-prev-slide')?.addEventListener('click', (e) => { e.stopPropagation(); updateSlide(Number(card.dataset.slide) - 1); });
    card.querySelector('.js-next-slide')?.addEventListener('click', (e) => { e.stopPropagation(); updateSlide(Number(card.dataset.slide) + 1); });
    dots.forEach((dot) => dot.addEventListener('click', (e) => { e.stopPropagation(); updateSlide(Number(dot.dataset.dotIdx)); }));
    card.querySelector('.js-open-modal')?.addEventListener('click', () => openCarModal(car.id, Number(card.dataset.slide)));

    if (car.media.length > 1) {
      card.addEventListener('mouseenter', () => { isHovered = true; });
      card.addEventListener('mouseleave', () => { isHovered = false; });
      const timer = setInterval(() => {
        if (isHovered) return;
        const nextIdx = (Number(card.dataset.slide) + 1) % car.media.length;
        if (car.media[nextIdx].type === 'image') updateSlide(nextIdx);
      }, 4200 + cardIdx * 900);
      carsTimers.push(timer);
    }
  });
}

document.querySelectorAll('#carsFilters .filter-pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#carsFilters .filter-pill-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderCars(btn.dataset.filter);
  });
});

renderCars('all');
// =============================================================================
// =============================================================================
// =============================================================================
// =============================================================================
// =============================================================================
// قسم معايير 
(() => {
  const blancaStandards = [
    { num: '01', title: 'مراجعة قانونية وملكية', desc: 'فحص المستندات والبيانات الأساسية قبل طرح أي وحدة أو عقد.' },
    { num: '02', title: 'إشراف هندسي موثق', desc: 'مراحل تنفيذ واضحة مع تقارير صور وفيديو لمتابعة الجودة.' },
    { num: '03', title: 'أسطول مفحوص ومؤمّن', desc: 'صيانة دورية وتسليم منضبط للسيارات اليومية والشهرية وVIP.' },
    { num: '04', title: 'استجابة مباشرة', desc: 'تواصل فوري لحجز المعاينات وتحديد المواعيد بدون تعقيد.' }
  ];

  const grid = document.getElementById('standardsGrid');
  if (!grid) return;

  grid.innerHTML = blancaStandards.map((item) => `
    <article class="standard-card p-5 text-right space-y-2.5">
      <span class="inline-flex items-center justify-center px-3 py-1 rounded-full bg-cyanGlow/15 border border-cyanGlow/35 text-cyanGlow text-xs font-black">${item.num}</span>
      <h3 class="text-base sm:text-lg font-black text-iceWhite">${item.title}</h3>
      <p class="text-xs sm:text-sm text-slateSoft leading-relaxed">${item.desc}</p>
    </article>
  `).join('');
})();
// ===================================================================================
// ===================================================================================
// ===================================================================================
// ===================================================================================
(() => {
  const yearEl = document.getElementById('blancaFooterYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
// ===================================================================================
// ===================================================================================
// ===================================================================================
// ===================================================================================
(() => {
  'use strict';

  // منع المتصفح من استرجاع مكان التمرير القديم عند إعادة التحميل
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      window.scrollTo(0, 0);
    }
  });

  const initCinemaScrollReveal = () => {
    const targets = document.querySelectorAll(
      '#real-estate section, #real-estate .property-card, #finishing .fn-step-card, #finishing .property-card, #management .hq-card, #management .hq-reveal, #mainFooter'
    );

    targets.forEach((el, idx) => {
      if (!el.classList.contains('blanca-scroll-reveal')) {
        el.classList.add('blanca-scroll-reveal');
        el.style.transitionDelay = `${Math.min((idx % 4) * 75, 225)}ms`;
      }
    });

    const revealVisibleNow = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.92) {
          el.classList.add('is-inview');
        }
      });
    };

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-inview'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    requestAnimationFrame(revealVisibleNow);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCinemaScrollReveal);
  } else {
    initCinemaScrollReveal();
  }
})();
// ==============================================================
// ==============================================================
// ==============================================================
// ==============================================================


