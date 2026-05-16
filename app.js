document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  renderTabs();
  const savedTab = localStorage.getItem('activeTab') || 'plugins';
  switchTab(savedTab);
  initSearch();
  initScrollTop();
  initIntersectionObserver();
});

function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const particleCount = 50;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }

    draw() {
      ctx.fillStyle = `rgba(74, 222, 128, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

function renderTabs() {
  const tabsContainer = document.getElementById('tabs');
  TABS.forEach(tab => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn';
    btn.textContent = tab.label;
    btn.dataset.tab = tab.id;
    btn.style.setProperty('--tab-color', tab.color);
    btn.style.color = tab.color;
    btn.addEventListener('click', () => switchTab(tab.id));
    tabsContainer.appendChild(btn);
  });
}

function switchTab(tabId) {
  localStorage.setItem('activeTab', tabId);
  
  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(btn => {
    const isActive = btn.dataset.tab === tabId;
    btn.classList.toggle('active', isActive);
    if (isActive) {
      btn.style.background = TABS.find(t => t.id === tabId).color;
      btn.style.color = '#07070f';
      btn.style.borderColor = TABS.find(t => t.id === tabId).color;
    } else {
      btn.style.background = 'rgba(255, 255, 255, 0.03)';
      btn.style.color = TABS.find(t => t.id === btn.dataset.tab).color;
      btn.style.borderColor = 'rgba(255, 255, 255, 0.08)';
    }
  });

  renderContent(tabId);
}

function renderContent(tabId) {
  const content = document.getElementById('content');
  content.innerHTML = '';

  switch(tabId) {
    case 'plugins':
      renderPlugins(content);
      break;
    case 'overworld':
      renderDimList(content, OVERWORLD, '🌍 Overworld Datapacks', '#60a5fa', 'Must install BEFORE world generates!', '💡 Best combo: Terratonic + Terralith (95+ biomes + epic terrain.', true);
      break;
    case 'caves':
      renderDimList(content, CAVES, '🕳️ Cave Datapacks', '#a8a29e', 'Explore far beneath the surface!', '💡 Infinity Cave goes BELOW bedrock to -128! It adds its own mob AI and loot system.', true);
      break;
    case 'nether':
      renderDimList(content, NETHER, '🔥 Nether Datapacks', '#f87171', 'Make the Nether worth exploring!', '⚠️ Amplified Nether and Incendium are NOT compatible — pick ONE!', true);
      break;
    case 'end':
      renderDimList(content, END, '🌌 End Datapacks', '#a78bfa', 'Transform The End completely!', '✅ Use the Stellarity × Nullscape compat pack to run both together!', true);
      break;
    case 'structures':
      renderStructures(content);
      break;
    case 'weather':
      renderWeather(content);
      break;
    case 'enchants':
      renderEnchants(content);
      break;
    case 'mobs':
      renderMobs(content);
      break;
    case 'bosses':
      renderBosses(content);
      break;
    case 'vanillaplus':
      renderVanillaPlus(content);
      break;
    case 'qol':
      renderQoL(content);
      break;
    case 'ores':
      renderOres(content);
      break;
    case 'tooltrims':
      renderToolTrims(content);
      break;
    case 'anticheat':
      renderAntiCheat(content);
      break;
    case 'install':
      renderInstall(content);
      break;
  }

  initIntersectionObserver();
}

function createHeader(icon, title, sub, color) {
  const div = document.createElement('div');
  div.className = 'section-header';
  div.innerHTML = `
    <h2 style="color: ${color}">${icon} ${title}</h2>
    <p>${sub}</p>
    <div class="section-line" style="--section-color: ${color};"></div>
  `;
  return div;
}

function createInfoBox(text, color) {
  const div = document.createElement('div');
  div.className = 'info-box';
  div.style.setProperty('--box-color', color);
  div.textContent = text;
  return div;
}

function createCard(item, idPrefix, index, showNote = false) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.name = item.name.toLowerCase();
  card.style.setProperty('--card-color', item.color);

  let tagsHtml = '';
  if (item.tags) {
    tagsHtml = item.tags.map(t => `<span class="tag ${t === 'Must Have' ? 'hot' : ''}">${t}</span>`).join('');
  }
  if (item.hot) {
    tagsHtml += '<span class="tag hot">🔥 HOT</span>';
  }
  if (item.version) {
    tagsHtml += `<span class="version-tag">${item.version}</span>`;
  }
  if (item.type) {
    tagsHtml += `<span class="type-tag">${item.type}</span>`;
  }

  let extraHtml = '';
  if (item.tip) {
    extraHtml += `<div class="card-tip">💡 ${item.tip}</div>`;
  }
  if (showNote && item.note) {
    extraHtml += `<div class="card-note">${item.note}</div>`;
  }
  if (item.features && item.features.length) {
    extraHtml += `<div class="feat-tags">${item.features.map(f => `<span class="feat-tag">${f}</span>`).join('')}</div>`;
  }

  card.innerHTML = `
    <div class="card-content">
      <span class="card-emoji ${item.emoji.length > 2 ? 'card-emoji-lg' : ''}" style="background: color-mix(in srgb, ${item.color} 6%, transparent);">${item.emoji}</span>
      <div class="card-details">
        <div class="card-title-row">
          <strong class="card-name" style="color: ${item.color}">${item.name}</strong>
          ${tagsHtml}
        </div>
        <p class="card-desc">${item.desc}</p>
        ${extraHtml}
      </div>
      <div class="card-actions">
        <button class="copy-btn" data-link="${item.link}">📋 COPY</button>
        <a href="${item.link}" target="_blank" rel="noreferrer" class="get-btn" style="--card-color: ${item.color}">↗ GET</a>
      </div>
    </div>
  `;

  const copyBtn = card.querySelector('.copy-btn');
  copyBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(item.link);
      copyBtn.textContent = '✅ COPIED';
      setTimeout(() => copyBtn.textContent = '📋 COPY', 2000);
    } catch (err) {
      copyBtn.textContent = '❌ FAILED';
      setTimeout(() => copyBtn.textContent = '📋 COPY', 2000);
    }
  });

  return card;
}

function renderPlugins(container) {
  container.appendChild(createHeader('🔌', 'Plugins', `${PLUGINS.length} plugins for Paper 26.1.2`, '#4ade80'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  PLUGINS.forEach((p, i) => grid.appendChild(createCard(p, 'pl', i)));
  container.appendChild(grid);
}

function renderDimList(container, items, title, color, sub, info, showNote) {
  const [icon, ...rest] = title.split(' ');
  container.appendChild(createHeader(icon, rest.join(' '), sub, color));
  container.appendChild(createInfoBox(info, color));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  items.forEach((p, i) => grid.appendChild(createCard(p, 'dm', i, showNote)));
  container.appendChild(grid);
}

function renderStructures(container) {
  container.appendChild(createHeader('🏰', 'Structures — All 3 Dimensions!', 'Dungeons & Taverns covers Overworld + Nether + End in one pack!', '#fbbf24'));
  container.appendChild(createInfoBox('💡 Pro tip: Dungeons & Taverns is the best all-in-one structure pack — it generates structures in ALL THREE dimensions!', '#fbbf24'));

  STRUCTURES.forEach(section => {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'dim-section';
    const dimTitle = document.createElement('div');
    dimTitle.className = 'dim-title';
    dimTitle.textContent = section.dim;
    sectionDiv.appendChild(dimTitle);

    const grid = document.createElement('div');
    grid.className = 'cards-grid';
    section.packs.forEach((p, i) => grid.appendChild(createCard(p, 'st', i)));
    sectionDiv.appendChild(grid);
    container.appendChild(sectionDiv);
  });
}

function renderWeather(container) {
  container.appendChild(createHeader('⛈️', 'Weather Datapacks', 'Weather for every dimension!', '#38bdf8'));
  container.appendChild(createInfoBox('⚠️ PAPER REQUIRED SETTING: In config/paper-world-defaults.yml set allow-non-player-entities-on-scoreboards: true — otherwise weather datapacks won\'t work on Paper servers!', '#38bdf8'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  WEATHER.forEach((p, i) => grid.appendChild(createCard(p, 'wt', i, true)));
  container.appendChild(grid);
}

function renderEnchants(container) {
  container.appendChild(createHeader('✨', 'Enchantment Plugins & Datapacks', 'Tons of new enchants for your SMP!', '#e879f9'));
  container.appendChild(createInfoBox('💡 Best combo: ExcellentEnchants (vanilla-feel) + CrazyEnchantments (OP scrolls). Both can run together!', '#e879f9'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  ENCHANTS.forEach((p, i) => grid.appendChild(createCard(p, 'en', i)));
  container.appendChild(grid);
}

function renderMobs(container) {
  container.appendChild(createHeader('🧟', 'Mob Tweaks', 'Make combat actually scary and fun!', '#f97316'));
  container.appendChild(createInfoBox('⚠️ Better Vanilla Mobs breaks auto-farms — use the Totem of Weakness (craftable in-game) near any farm to fix it!', '#f97316'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  MOBS.forEach((p, i) => grid.appendChild(createCard(p, 'mb', i, true)));
  container.appendChild(grid);
}

function renderBosses(container) {
  container.appendChild(createHeader('💀', 'Boss Drops — OP Loot!', 'Warden, Dragon, Wither finally drop worthy loot!', '#dc2626'));
  container.appendChild(createInfoBox('💡 Stack Warden With Loot + Warfre\'s Mob Drops + Stronger Wither/Dragon for the ultimate boss experience — hard to kill AND insane to loot!', '#dc2626'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  BOSSES.forEach((p, i) => grid.appendChild(createCard(p, 'bs', i)));
  container.appendChild(grid);
}

function renderVanillaPlus(container) {
  container.appendChild(createHeader('⚔️', 'Vanilla+ Datapacks', 'New content that feels like real Minecraft DLC!', '#fb923c'));
  container.appendChild(createInfoBox('🎮 Install order: Vanilla+ first → Vanilla++ second. Both need the Vanilla+ Resource Pack uploaded as your server resource pack!', '#fb923c'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  VANILLAPLUS.forEach((p, i) => grid.appendChild(createCard(p, 'vp', i, true)));
  container.appendChild(grid);
}

function renderQoL(container) {
  container.appendChild(createHeader('🛠️', 'QoL Datapacks', 'Small tweaks, huge quality of life!', '#34d399'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  QOL.forEach((p, i) => grid.appendChild(createCard(p, 'qo', i)));
  container.appendChild(grid);
}

function renderOres(container) {
  container.appendChild(createHeader('💎', 'Ore Plus Datapacks', 'More ores — choose your edition!', '#facc15'));
  container.appendChild(createInfoBox('⚠️ Ore Plus MUST be installed before generating your world — it only affects NEW chunks! x4 is the sweet spot for most SMPs.', '#facc15'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  ORES.forEach((p, i) => grid.appendChild(createCard(p, 'or', i, true)));
  container.appendChild(grid);
}

function renderToolTrims(container) {
  container.appendChild(createHeader('🔨', 'Tool Trims', 'Make your tools look as cool as your armor!', '#c084fc'));
  container.appendChild(createInfoBox('💡 Best picks: STK\'s Tool Trims (easiest, vanilla table) or Tool Trims datapack (most combos, ~2000!). Both need the matching resource pack for trims to show visually!', '#c084fc'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  TOOLTRIMS.forEach((p, i) => grid.appendChild(createCard(p, 'tt', i, true)));
  container.appendChild(grid);
}

function renderAntiCheat(container) {
  container.appendChild(createHeader('🔒', 'Anti-Cheat Plugins', 'Keep your SMP fair and hack-free!', '#22d3ee'));
  container.appendChild(createInfoBox('🏆 Recommended setup: Grim Anticheat (free, install first) + LiteBans (ban management). Add Vulcan if you have budget for premium. Together they catch almost every cheater!', '#22d3ee'));
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  ANTICHEAT.forEach((p, i) => grid.appendChild(createCard(p, 'ac', i, true)));
  container.appendChild(grid);
}

function renderInstall(container) {
  container.appendChild(createHeader('📦', 'How to Install', 'Step-by-step guide — follow this order!', '#94a3b8'));

  const stepsGrid = document.createElement('div');
  stepsGrid.className = 'cards-grid';
  INSTALL_STEPS.forEach(s => {
    const stepDiv = document.createElement('div');
    stepDiv.className = 'install-step';
    stepDiv.style.setProperty('--step-color', s.color);
    stepDiv.innerHTML = `
      <div class="step-icon" style="background: color-mix(in srgb, ${s.color} 8%, transparent); border-color: color-mix(in srgb, ${s.color} 25%, transparent);">${s.icon}</div>
      <div>
        <div class="step-header">
          <span class="step-badge" style="background: ${s.color};">STEP ${s.step}</span>
          <strong class="step-title" style="color: ${s.color}">${s.title}</strong>
        </div>
        <p class="step-desc">${s.desc}</p>
      </div>
    `;
    stepsGrid.appendChild(stepDiv);
  });
  container.appendChild(stepsGrid);

  const loadOrderDiv = document.createElement('div');
  loadOrderDiv.className = 'load-order-container';
  loadOrderDiv.innerHTML = '<div class="load-order-title">📋 Full Datapack Load Order (top = loads first):</div>';
  LOAD_ORDER.forEach(([n, name, color, note]) => {
    const item = document.createElement('div');
    item.className = 'load-order-item';
    item.style.setProperty('--order-color', color);
    item.innerHTML = `
      <span class="load-order-num" style="background: color-mix(in srgb, ${color} 9%, transparent); border-color: color-mix(in srgb, ${color} 25%, transparent); color: ${color}">${n}</span>
      <span class="load-order-name">${name}</span>
      <span class="load-order-note">${note}</span>
    `;
    loadOrderDiv.appendChild(item);
  });
  container.appendChild(loadOrderDiv);
}

function initSearch() {
  const input = document.getElementById('search-input');
  input.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      const name = card.dataset.name;
      card.style.display = name.includes(query) ? '' : 'none';
    });
  });
}

function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initIntersectionObserver() {
  const cards = document.querySelectorAll('.card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1
  });
  cards.forEach(card => observer.observe(card));
}