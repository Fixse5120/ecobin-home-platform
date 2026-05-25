/* EcoBin Home Platform — Mock data & interactions */

const CATEGORIE = [
  { id: 'organico', nome: 'Organico / Umido', bidone: 'Marrone', colore: '#6D4C41', icona: '🍎' },
  { id: 'plastica', nome: 'Plastica e Metalli', bidone: 'Giallo', colore: '#F9A825', icona: '🥤' },
  { id: 'carta', nome: 'Carta e Cartone', bidone: 'Blu', colore: '#1976D2', icona: '📦' },
  { id: 'vetro', nome: 'Vetro', bidone: 'Verde', colore: '#2E7D32', icona: '🍾' },
  { id: 'indifferenziato', nome: 'Indifferenziato / Secco', bidone: 'Grigio', colore: '#9E9E9E', icona: '🗑️' }
];

const prodotti = [
  { id: 1, nome: 'Bottiglia di plastica', categoria: 'Plastica', bidone: 'Giallo', catId: 'plastica' },
  { id: 2, nome: 'Scatola di cartone', categoria: 'Carta', bidone: 'Bianco', catId: 'carta' },
  { id: 3, nome: 'Barattolo di vetro', categoria: 'Vetro e Latta', bidone: 'Verde', catId: 'vetro' },
  { id: 4, nome: 'Lattina di alluminio', categoria: 'Vetro e Latta', bidone: 'Verde', catId: 'vetro' },
  { id: 5, nome: 'Buccia di mela', categoria: 'Organico', bidone: 'Marrone', catId: 'organico' },
  { id: 6, nome: 'Cartone pizza', categoria: 'Carta', bidone: 'Bianco', catId: 'carta' },
  { id: 7, nome: 'Sacchetto plastica', categoria: 'Plastica', bidone: 'Giallo', catId: 'plastica' },
  { id: 8, nome: 'Pannolino', categoria: 'Indifferenziato', bidone: 'Grigio', catId: 'indifferenziato' },
  { id: 9, nome: 'Vasetto di yogurt', categoria: 'Plastica', bidone: 'Giallo', catId: 'plastica' },
  { id: 10, nome: 'Giornale', categoria: 'Carta', bidone: 'Bianco', catId: 'carta' }
];

const ultimiConferimenti = [
  { nome: 'Bottiglia di plastica', tempo: 'Oggi, 10:24', icona: '🥤', iconBg: '#E8F5E9' },
  { nome: 'Scatola di cartone', tempo: 'Oggi, 08:15', icona: '📦', iconBg: '#E3F2FD' },
  { nome: 'Barattolo di vetro', tempo: 'Ieri, 18:30', icona: '🍾', iconBg: '#E8F5E9' },
  { nome: 'Buccia di mela', tempo: 'Ieri, 14:05', icona: '🍎', iconBg: '#EFEBE9' },
  { nome: 'Lattina di alluminio', tempo: 'Ieri, 11:20', icona: '🥫', iconBg: '#E8F5E9' }
];

const dashboardStats = [
  { value: 126, label: 'Conferimenti totali', suffix: '', icon: '♻️', accent: true },
  { value: 78, label: 'Differenziata corretta', suffix: '%', icon: '🍃', accent: true },
  { value: 12, label: 'Tipologie di rifiuti', suffix: '', icon: '📊', accent: false },
  { value: 8.4, label: 'CO₂ risparmiata', suffix: ' kg', icon: '🌳', accent: false, decimal: true }
];

const donutLegend = [
  { label: 'Plastica e Metalli', count: 70, percent: 55, color: '#F9A825' },
  { label: 'Carta e Cartone', count: 30, percent: 24, color: '#1976D2' },
  { label: 'Vetro', count: 18, percent: 14, color: '#2E7D32' },
  { label: 'Organico', count: 8, percent: 7, color: '#6D4C41' }
];

const metricCards = [
  { title: 'CO₂ risparmiata', value: 8.4, suffix: ' kg', note: 'Rispetto al mese scorso +2.1 kg', icon: '♻️', decimal: true },
  { title: 'Differenziata corretta', value: 78, suffix: '%', note: 'Ottimo lavoro!', icon: '🍃' },
  { title: 'Obiettivo mensile', value: 85, suffix: '%', note: 'Sei a buon punto!', icon: '🎯' }
];

const impactData = [
  { icon: '🌳', value: 24, suffix: '', label: 'alberi salvati' },
  { icon: '💧', value: 120, suffix: '', label: 'litri d’acqua risparmiati' },
  { icon: '⚡', value: 15, suffix: '', label: 'di energia risparmiata' },
  { icon: '☁️', value: 8.4, suffix: ' kg', label: 'di CO₂ evitata', decimal: true }
];

const chartColors = {
  organico: '#6D4C41',
  plastica: '#F9A825',
  carta: '#1976D2',
  vetro: '#2E7D32',
  indifferenziato: '#9E9E9E'
};

let charts = {};
let filtroCategoria = null;
let dashboardChartsReady = false;

const CHART_ANIM = {
  duration: 1100,
  easing: 'easeOutQuart'
};

function getBinClass(catId) {
  return catId || 'indifferenziato';
}

function renderDashboardStats() {
  const el = document.getElementById('dashboard-stats');
  if (!el) return;
  el.innerHTML = dashboardStats.map((s, i) => `
    <article class="stat-card animate-on-scroll" data-delay="${i}">
      <div class="stat-card-body">
        <div class="stat-value${s.accent ? ' stat-value--accent' : ''}"
             data-count="${s.value}"
             data-suffix="${s.suffix}"
             data-decimal="${s.decimal ? '1' : '0'}">0${s.suffix}</div>
        <div class="stat-label">${s.label}</div>
      </div>
      <div class="stat-card-icon${s.accent ? '' : ' stat-card-icon--muted'}" aria-hidden="true">${s.icon}</div>
    </article>
  `).join('');
}

function renderDonutLegend() {
  const el = document.getElementById('donut-legend');
  if (!el) return;
  el.innerHTML = donutLegend.map(item => `
    <li>
      <span class="legend-dot" style="background:${item.color}"></span>
      <div>
        <strong>${item.label}</strong>
        <span>${item.count} conferimenti (${item.percent}%)</span>
      </div>
    </li>
  `).join('');
}

function renderUltimiConferimenti() {
  const el = document.getElementById('ultimi-conferimenti');
  if (!el) return;
  el.innerHTML = ultimiConferimenti.map(c => `
    <li>
      <span class="activity-icon" style="background:${c.iconBg}">${c.icona}</span>
      <div class="activity-info">
        <strong>${c.nome}</strong>
      </div>
      <span class="activity-time">${c.tempo}</span>
    </li>
  `).join('');
}

function formatCounterValue(value, suffix, decimals) {
  const num = decimals ? value.toFixed(1) : Math.round(value);
  return `${num}${suffix}`;
}

function animateCounter(el) {
  if (!el || el.dataset.animated === 'true') return;
  const end = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const decimals = parseInt(el.dataset.decimal, 10) || 0;
  const duration = 1000;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || Number.isNaN(end)) {
    el.textContent = formatCounterValue(end, suffix, decimals);
    el.dataset.animated = 'true';
    return;
  }

  el.dataset.animated = 'true';
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = end * eased;
    el.textContent = formatCounterValue(current, suffix, decimals);
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function renderMetricCards() {
  const el = document.getElementById('metric-cards');
  if (!el) return;

  el.innerHTML = metricCards.map(m => `
    <article class="card metric-card">
      <div>
        <h3>${m.title}</h3>
        <div class="metric-value">
          <span data-count="${m.value}" data-suffix="${m.suffix}" data-decimal="${m.decimal ? '1' : '0'}">0${m.suffix}</span>
        </div>
        <p class="metric-note ${m.note.includes('+') ? 'positive' : ''}">${m.note}</p>
      </div>
      <div class="metric-icon" aria-hidden="true">${m.icon}</div>
    </article>
  `).join('');
}

function renderImpactGrid() {
  const el = document.getElementById('impact-grid');
  if (!el) return;

  el.innerHTML = impactData.map(i => `
    <div class="impact-item">
      <div class="impact-icon">${i.icon}</div>
      <div>
        <div class="impact-value">
          <span data-count="${i.value}" data-suffix="${i.suffix}" data-decimal="${i.decimal ? '1' : '0'}">0${i.suffix}</span>
        </div>
        <div class="impact-label">${i.label}</div>
      </div>
    </div>
  `).join('');
}

function getCategoryExamples(catId) {
  const examples = {
    plastica: 'Esempi: bottiglie, vaschette, flaconi, lattine...',
    carta: 'Esempi: giornali, scatole, cartoni, quaderni...',
    vetro: 'Esempi: bottiglie, barattoli, vasetti, bicchieri...',
    organico: 'Esempi: avanzi di cibo, bucce, fondi di caffè...',
    indifferenziato: 'Esempi: pannolini, ceramica, posate di plastica...'
  };

  return examples[catId] || '';
} 

function renderCategoryPills() {
  const el = document.getElementById('category-pills');
  if (!el) return;

  el.innerHTML = CATEGORIE.map((c, i) => `
    <button type="button" class="guida-category-card" data-cat="${c.id}" aria-pressed="false" style="--delay:${i * 0.08}s">
      <span class="guida-category-icon">${c.icona}</span>
      <strong>${c.nome.split(' / ')[0].replace(' e Metalli', '')}</strong>
      <small>${getCategoryExamples(c.id)}</small>
    </button>
  `).join('');

  el.querySelectorAll('.guida-category-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;

      if (filtroCategoria === cat) {
        filtroCategoria = null;
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      } else {
        filtroCategoria = cat;
        el.querySelectorAll('.guida-category-card').forEach(b => {
          b.classList.toggle('active', b.dataset.cat === cat);
          b.setAttribute('aria-pressed', b.dataset.cat === cat ? 'true' : 'false');
        });
      }

      renderProductList(document.getElementById('search-prodotto')?.value || '');
    });
  });
}

function getProductIcon(catId) {
  const icons = {
    plastica: '🧴',
    carta: '📦',
    vetro: '🍾',
    organico: '🍎',
    indifferenziato: '🗑️'
  };

  return icons[catId] || '♻️';
}

function renderProductList(query = '') {
  const el = document.getElementById('product-list');
  const noResults = document.getElementById('no-results');
  if (!el) return;

  const q = query.trim().toLowerCase();
  let filtered = prodotti;

  if (filtroCategoria) {
    filtered = filtered.filter(p => p.catId === filtroCategoria);
  }

  if (q) {
    filtered = filtered.filter(p =>
      p.nome.toLowerCase().includes(q) ||
      p.categoria.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    el.innerHTML = '';
    noResults?.classList.remove('hidden');
    return;
  }

  noResults?.classList.add('hidden');

  el.innerHTML = filtered.slice(0, 5).map((p, i) => `
    <li class="guida-product-item" style="--delay:${i * 0.07}s">
      <span class="product-icon">${getProductIcon(p.catId)}</span>

      <div class="product-info">
        <span class="product-name">${p.nome}</span>
      </div>

      <span class="product-category ${p.catId}">${p.categoria}</span>
      <span class="bin-badge ${getBinClass(p.catId)}">Bidone ${p.bidone.toUpperCase()}</span>
      <span class="product-arrow">›</span>
    </li>
  `).join('');
}

function initDashboardCharts() {
  if (dashboardChartsReady || typeof Chart === 'undefined') return;
  dashboardChartsReady = true;

  const baseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: CHART_ANIM,
    plugins: { legend: { display: false } }
  };

  const ctxCat = document.getElementById('chart-categorie');
  if (ctxCat) {
    charts.categorie = new Chart(ctxCat, {
      type: 'doughnut',
      data: {
        labels: donutLegend.map(d => d.label),
        datasets: [{
          data: donutLegend.map(d => d.count),
          backgroundColor: donutLegend.map(d => d.color),
          borderWidth: 2,
          borderColor: '#fff',
          hoverOffset: 6
        }]
      },
      options: {
        ...baseOptions,
        cutout: '62%',
        animation: {
          ...CHART_ANIM,
          animateRotate: true,
          animateScale: true
        }
      }
    });
  }

  const ctxWeek = document.getElementById('chart-settimanale');
  if (ctxWeek) {
    charts.settimanale = new Chart(ctxWeek, {
      type: 'line',
      data: {
        labels: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'],
        datasets: [{
          label: 'Conferimenti',
          data: [12, 19, 14, 22, 18, 10, 8],
          borderColor: '#3F8F5A',
          backgroundColor: 'rgba(63, 143, 90, 0.12)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#3F8F5A',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7
        }]
      },
      options: {
        ...baseOptions,
        animations: {
          x: { duration: 1200, easing: 'easeOutQuart' },
          y: { duration: 1200, easing: 'easeOutQuart' }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 40,
            ticks: { stepSize: 10, font: { family: 'Heebo', size: 11 } },
            grid: { color: 'rgba(0,0,0,0.06)' }
          },
          x: {
            grid: { display: false },
            ticks: { font: { family: 'Heebo', size: 11 } }
          }
        }
      }
    });
  }
}

function initCharts() {
  if (typeof Chart === 'undefined') return;

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: CHART_ANIM,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { font: { family: 'Heebo' }, padding: 16 }
      }
    }
  };

    const ctxMat = document.getElementById('chart-materiali');
  if (ctxMat) {
    charts.materiali = new Chart(ctxMat, {
      type: 'pie',
      data: {
        labels: ['Plastica', 'Carta', 'Vetro', 'Organico'],
        datasets: [{
          data: [55, 24, 14, 7],
          backgroundColor: [
          chartColors.plastica,
          chartColors.carta,
          chartColors.vetro,
          chartColors.organico
          ],
          borderWidth: 2,
          borderColor: '#fff',
          hoverOffset: 14,
          offset: ctx => ctx.active ? 8 : 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 1200,
          easing: 'easeOutQuart',
          delay: ctx => ctx.dataIndex * 120
        },
        plugins: {
          legend: {
            position: 'right',
            labels: {
              font: { family: 'Heebo', size: 15 },
              padding: 24,
              usePointStyle: true,
              pointStyle: 'circle'
            }
          },
          tooltip: {
            backgroundColor: 'rgba(31, 42, 36, 0.92)',
            padding: 12,
            cornerRadius: 10,
            displayColors: true
          }
        },
        hover: {
          mode: 'nearest',
          intersect: true
        }
      }
    });
  }

  const ctxMonth = document.getElementById('chart-mensile');
  if (ctxMonth) {
    charts.mensile = new Chart(ctxMonth, {
      type: 'bar',
      data: {
        labels: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu'],
        datasets: [{
          label: 'Kg raccolti',
          data: [33, 28, 41, 30, 43, 36],
          backgroundColor: '#2f9b4b',
          hoverBackgroundColor: '#45b962',
          borderRadius: 4,
          barThickness: 38
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 1100,
          easing: 'easeOutQuart',
          delay: ctx => ctx.dataIndex * 110
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(31, 42, 36, 0.92)',
            padding: 12,
            cornerRadius: 10,
            displayColors: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 50,
            ticks: { stepSize: 10 },
            grid: { color: 'rgba(0,0,0,0.08)' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }
}

function initApiDemo() {
  const btn = document.getElementById('btn-api-send');
  const output = document.getElementById('api-response');

  if (!btn || !output) return;

  btn.addEventListener('click', () => {
    btn.disabled = true;

    setTimeout(() => {
      const json = prodotti.map(({ id, nome, categoria, bidone }) => ({
        id,
        nome,
        categoria,
        bidone
      }));

      output.textContent = JSON.stringify(json, null, 2);

      btn.disabled = false;
    }, 600);
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const oggetto = form.oggetto.value.trim();
    const messaggio = form.messaggio.value.trim();

    feedback.classList.remove('hidden', 'error');

    if (!nome || !email || !oggetto || !messaggio) {
      feedback.textContent = 'Compila tutti i campi obbligatori.';
      feedback.classList.add('error');
      return;
    }

    feedback.textContent = 'Messaggio inviato con successo! (demo — nessun invio reale)';
    feedback.classList.remove('error');
    form.reset();
  });
}

function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initSearch() {
  const input = document.getElementById('search-prodotto');
  if (!input) return;
  input.addEventListener('input', () => renderProductList(input.value));
}

function initScanDemo() {
  const btn = document.getElementById('btn-scan-demo');
  const input = document.getElementById('search-prodotto');
  if (!btn || !input) return;

  btn.addEventListener('click', () => {
    input.value = 'bottiglia';
    renderProductList('bottiglia');
    document.getElementById('guida')?.scrollIntoView({ behavior: 'smooth' });
  });
}

function updateNavIndicator(activeLink) {
  const indicator = document.querySelector('.nav-indicator');
  const nav = document.querySelector('.main-nav');
  if (!indicator || !activeLink || !nav || window.innerWidth <= 768) return;
  indicator.style.width = `${activeLink.offsetWidth}px`;
  indicator.style.left = `${activeLink.offsetLeft}px`;
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.main-nav a');

  const setActive = (id) => {
    let activeLink = null;
    links.forEach(a => {
      const isActive = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('active', isActive);
      if (isActive) activeLink = a;
    });
    updateNavIndicator(activeLink);
  };

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        setActive(entry.target.id);
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach(s => observer.observe(s));
  setActive('home');

  window.addEventListener('load', () => {
    updateNavIndicator(document.querySelector('.main-nav a.active'));
  });

  window.addEventListener('resize', () => {
    const active = document.querySelector('.main-nav a.active');
    updateNavIndicator(active);
  });
}

function initScrollAnimations() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    if (reduce) {
      el.classList.add('is-visible');
      el.querySelectorAll('[data-count]').forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.querySelectorAll('[data-count]').forEach(animateCounter);
      observer.unobserve(entry.target);
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });

    observer.observe(el);
  });

  const activityList = document.getElementById('ultimi-conferimenti');
  if (activityList) {
    if (reduce) {
      activityList.classList.add('is-animated');
    } else {
      const listObs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          activityList.classList.add('is-animated');
          listObs.unobserve(activityList);
        }
      }, { threshold: 0.2 });
      listObs.observe(activityList);
    }
  }

  const dashboard = document.getElementById('dashboard');
  if (dashboard && !reduce) {
    const chartObs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        initDashboardCharts();
        chartObs.unobserve(dashboard);
      }
    }, { threshold: 0.12 });
    chartObs.observe(dashboard);
  } else if (dashboard) {
    initDashboardCharts();
  }
}

function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('main > section').forEach(s => s.classList.add('parallax-section'));

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      document.querySelectorAll('.parallax-section').forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (rect.top - window.innerHeight * 0.4) * 0.025;
          section.style.transform = `translateY(${offset}px)`;
        }
      });
      ticking = false;
    });
  }, { passive: true });
}

function initStatisticheAnimations() {
  const section = document.getElementById('statistiche');
  if (!section) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;

    section.classList.add('is-visible');

    section.querySelectorAll('[data-count]').forEach(animateCounter);

    setTimeout(() => {
  if (charts.materiali) charts.materiali.update();
  if (charts.mensile) charts.mensile.update();
}, 180);

    observer.unobserve(section);
  }, {
    threshold: 0.18,
    rootMargin: '0px 0px -8% 0px'
  });

  observer.observe(section);
}

function initHomeParallax() {
  const hero = document.querySelector('.hero-banner');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {
      const y = window.scrollY * 0.08;
      hero.style.backgroundPosition = `center calc(40% + ${y}px)`;
      ticking = false;
    });
  }, { passive: true });
}

function initGuidaAnimations() {
  const section = document.getElementById('guida');
  if (!section) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    section.classList.add('is-visible');
    observer.unobserve(section);
  }, {
    threshold: 0.16,
    rootMargin: '0px 0px -8% 0px'
  });

  observer.observe(section);
}

function initContattiAnimations() {
  const section = document.getElementById('contatti');
  if (!section) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    section.classList.add('is-visible');
    observer.unobserve(section);
  }, {
    threshold: 0.16,
    rootMargin: '0px 0px -8% 0px'
  });

  observer.observe(section);
}

function initWebserviceAnimations() {
  const section = document.getElementById('webservice');
  if (!section) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    section.classList.add('is-visible');
    observer.unobserve(section);
  }, {
    threshold: 0.16,
    rootMargin: '0px 0px -8% 0px'
  });

  observer.observe(section);
}

document.addEventListener('DOMContentLoaded', () => {
  renderDashboardStats();
  renderDonutLegend();
  renderUltimiConferimenti();
  renderMetricCards();
  renderImpactGrid();
  renderCategoryPills();
  renderProductList();
  initCharts();
  initScrollAnimations();
  initParallax();
  initApiDemo();
  initContactForm();
  initNav();
  initSearch();
  initScanDemo();
  initScrollSpy();
  initStatisticheAnimations();
  initHomeParallax();
  initGuidaAnimations();
  initContattiAnimations();
  initWebserviceAnimations();
});
