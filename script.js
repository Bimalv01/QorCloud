'use strict';

const HERO_MODES = {
  cloud: {
    labels: ['ENVIRONMENT', 'SERVERS', 'FOCUS'],
    values: ['Cloud & Hybrid', 'Linux & Windows', 'Cost Optimized']
  },
  sec: {
    labels: ['HARDENING', 'PERIMETER', 'MONITORING'],
    values: ['Server & App', 'Firewall & SSL/TLS', '24/7 Auditing']
  },
  dev: {
    labels: ['PIPELINES', 'CONTAINERS', 'GITOPS'],
    values: ['Jenkins & CI/CD', 'Docker & K8s', 'Argo CD & IaC']
  }
};

const SERVICES = {
  cloud: {
    tag: '01 • CLOUD SOLUTIONS',
    title: 'Scalable Cloud Infrastructure, Migration & Cost Optimization',
    desc: 'Design, migrate, and manage public and hybrid cloud environments tailored to your workload needs — keeping infrastructure reliable and cloud spend under control.',
    bullets: [
      'Cloud Infrastructure Setup & Management',
      'Cloud Migration & Hybrid Cloud Solutions',
      'Cloud Storage, Backup & Cloud Cost Optimization'
    ],
    stats: [
      { value: 'Multi-Cloud', label: 'AWS • Azure • GCP' },
      { value: 'Hybrid', label: 'Cloud + On-Prem' },
      { value: 'Cost-First', label: 'Right-Sized Spend' }
    ],
    filename: 'cloud/infrastructure.tf',
    code: `module "qorcloud_foundation" {
  source             = "qorcloud/cloud-core"
  providers          = ["aws", "azure", "gcp"]
  hybrid_connect     = true
  automated_backups  = "daily-encrypted"
  cost_optimization  = "right_sized_instances"
}`
  },
  hosting: {
    tag: '02 • HOSTING & SERVER MANAGEMENT',
    title: 'Managed Hosting, VPS/Dedicated Servers & Web Stack Ops',
    desc: 'End-to-end administration for Linux and Windows servers, web proxies, databases, SSL certificates, DNS routing, and proactive uptime monitoring.',
    bullets: [
      'Website & Application Hosting + VPS & Dedicated Server Management',
      'Linux & Windows Server Administration with Nginx & Apache Configuration',
      'Database Management, SSL/DNS/Domain Setup & Server Monitoring'
    ],
    stats: [
      { value: 'Linux / Win', label: 'OS Administration' },
      { value: 'Nginx/Apache', label: 'Web Server Tuning' },
      { value: 'SSL + DNS', label: 'End-to-End Setup' }
    ],
    filename: 'hosting/nginx-ssl.conf',
    code: `server {
  listen 443 ssl http2;
  server_name app.clientdomain.com;
  ssl_protocols TLSv1.2 TLSv1.3;
  location / {
    proxy_pass http://app_upstream;
    proxy_set_header X-Forwarded-Proto https;
  }
}`
  },
  onprem: {
    tag: '03 • ON-PREMISES INFRASTRUCTURE',
    title: 'On-Premises Servers, Virtualization, Storage & Network Ops',
    desc: 'Reliable local server infrastructure, virtual machine clusters, local storage and backup systems, network management, and smooth infrastructure migrations.',
    bullets: [
      'On-Premises Server Setup, Configuration & Network Management',
      'Virtual Machine & Virtualization Setup + Storage & Backup Configuration',
      'Infrastructure Migration, Optimization & Ongoing Technical Support'
    ],
    stats: [
      { value: 'VM Clusters', label: 'Virtualization Ready' },
      { value: 'LAN / WAN', label: 'Network Management' },
      { value: 'Local Backup', label: 'Disaster Recovery' }
    ],
    filename: 'onprem/virtualization.yaml',
    code: `cluster: "onprem-datacenter-01"
hypervisor: "kvm-proxmox"
storage_pool: "redundant-raid-zfs"
backups:
  schedule: "0 2 * * *"
  offsite_sync: true
support: "proactive-maintenance"`
  },
  cybersec: {
    tag: '04 • CYBERSECURITY',
    title: 'Server Hardening, Firewalls, Vulnerability Audits & App Security',
    desc: 'Protect your servers, databases, and applications with disciplined hardening, strict firewall and access controls, SSL/TLS enforcement, and continuous auditing.',
    bullets: [
      'Server Hardening, Firewall Configuration & Access Control Management',
      'Vulnerability Assessment, SSL/TLS Security & Database/App Security',
      'Continuous Security Monitoring & Auditing across Infrastructure'
    ],
    stats: [
      { value: 'Hardened', label: 'OS & Firewall Rules' },
      { value: 'VAPT', label: 'Vulnerability Audits' },
      { value: 'SSL/TLS', label: 'Encrypted Traffic' }
    ],
    filename: 'security/hardening-policy.yaml',
    code: `policy: "qorcloud-security-baseline"
controls:
  ssh_password_auth: false
  firewall: "strict-allowlist"
  tls_min_version: "1.3"
  vulnerability_scan: "scheduled"
  audit_logging: "centralized"`
  },
  devops: {
    tag: '05 • DEVOPS & AUTOMATION',
    title: 'CI/CD Pipelines, Docker, Kubernetes, Jenkins & Argo CD GitOps',
    desc: 'Automate builds, containerization, and infrastructure provisioning using modern CI/CD, GitOps workflows, Infrastructure as Code, and centralized observability.',
    bullets: [
      'CI/CD Pipeline Implementation, Jenkins Automation & GitOps with Argo CD',
      'Docker Containerization & Kubernetes Deployment & Management',
      'Infrastructure as Code (IaC) & Centralized Monitoring and Logging'
    ],
    stats: [
      { value: 'CI / CD', label: 'Jenkins & GitOps' },
      { value: 'Docker/K8s', label: 'Container Platforms' },
      { value: 'IaC + Logs', label: 'Repeatable Ops' }
    ],
    filename: 'devops/argocd-pipeline.yaml',
    code: `pipeline: "qorcloud-gitops-delivery"
ci_engine: "jenkins-and-github-actions"
containers:
  runtime: "docker"
  orchestrator: "kubernetes"
cd_sync: "argocd-automated"
observability: ["metrics", "central-logs"]`
  },
  software: {
    tag: '06 • SOFTWARE & APPLICATION DEVELOPMENT',
    title: 'Custom Web Apps, Business Websites, APIs & Dashboards',
    desc: 'Clean, maintainable software tailored to real business workflows — from corporate websites and full-stack web apps to APIs, database design, and reporting dashboards.',
    bullets: [
      'Business Website & Custom Web Application Development',
      'Frontend & Backend Engineering, API Integration & Database Design',
      'Business Dashboards, Reporting & Full Deployment + Maintenance'
    ],
    stats: [
      { value: 'Full-Stack', label: 'Frontend & Backend' },
      { value: 'REST APIs', label: 'Clean Integrations' },
      { value: 'Dashboards', label: 'Business Reporting' }
    ],
    filename: 'software/app-architecture.ts',
    code: `export const businessPlatform = {
  frontend: "Responsive Web & Dashboards",
  backend: "Modular APIs & Auth",
  database: "Normalized Relational Schema",
  deployment: "Automated CI/CD + Monitoring",
  maintenance: "Ongoing Updates & Support"
};`
  }
};

const ISO_LAYERS = {
  cybersec: {
    title: 'Layer 03 — Cybersecurity & Access Control',
    text: 'Hardens servers, firewalls, databases, and applications with vulnerability assessments, SSL/TLS, access control, and ongoing security auditing.'
  },
  infra: {
    title: 'Layer 02 — Cloud, Hosting, On-Premises & DevOps',
    text: 'Unifies cloud infrastructure, VPS/dedicated/on-prem servers, virtualization, Docker/Kubernetes, Jenkins, Argo CD GitOps, and monitoring.'
  },
  software: {
    title: 'Layer 01 — Software & Application Development',
    text: 'Delivers business websites, custom web applications, frontend & backend APIs, database design, and reporting dashboards.'
  }
};

const APPROACH_PHASES = [
  { badge: 'STEP 01 • DISCOVERY', metric: 'Understand customer requirements', color: '#ff3358' },
  { badge: 'STEP 02 • ANALYSIS', metric: 'Analyze existing infra & business needs', color: '#ffffff' },
  { badge: 'STEP 03 • SELECTION', metric: 'Identify suitable technology & solution', color: '#ff3358' },
  { badge: 'STEP 04 • PLANNING', metric: 'Propose cost-effective implementation plan', color: '#ffffff' },
  { badge: 'STEP 05 • DELIVERY', metric: 'Implement, deploy and test thoroughly', color: '#ff3358' },
  { badge: 'STEP 06 • SUPPORT', metric: 'Provide ongoing support & maintenance', color: '#ffffff' }
];

const scrollState = { target: window.scrollY, current: window.scrollY };

document.addEventListener('DOMContentLoaded', () => {
  initHeroModes();
  initHero3D();
  initSpotlightCards();
  initServiceCardsJump();
  initServiceTabs();
  initIsoStack();
  initTerminalSimulator();
  initFaqAccordion();
  initCopyButtons();
  initMobileMenu();
  initProjectModal();
  initCommandPalette();
  initVoyageJumpButtons();
  initScrollReveals();
  initPrismAmbientCanvas();
  initScrollChoreography();
});

/* ==========================================================================
   Toast Feedback
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toastEl');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* ==========================================================================
   Hero Mode Switcher & 3D Parallax
   ========================================================================== */
function initHeroModes() {
  const buttons = document.querySelectorAll('[data-hero-mode]');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = HERO_MODES[btn.dataset.heroMode];
      if (!mode) return;

      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      for (let i = 0; i < 3; i++) {
        const lbl = document.getElementById(`heroTelLabel${i + 1}`);
        const val = document.getElementById(`heroTelVal${i + 1}`);
        if (lbl) lbl.textContent = mode.labels[i];
        if (val) val.textContent = mode.values[i];
      }
    });
  });
}

function initHero3D() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  const scene = document.getElementById('heroScene3D');
  const rig = document.getElementById('heroRig3D');
  if (!scene || !rig) return;

  scene.addEventListener('pointermove', (e) => {
    const rect = scene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rig.style.setProperty('--hero-rx', `${(-y * 10).toFixed(2)}deg`);
    rig.style.setProperty('--hero-ry', `${(x * 12).toFixed(2)}deg`);
  });

  scene.addEventListener('pointerleave', () => {
    rig.style.setProperty('--hero-rx', '3deg');
    rig.style.setProperty('--hero-ry', '-5deg');
  });
}

/* ==========================================================================
   Mouse-Tracking Spotlight Border System
   ========================================================================== */
function initSpotlightCards() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--sx', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--sy', `${(e.clientY - rect.top).toFixed(1)}px`);
      card.style.setProperty('--spot-alpha', '1');
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--spot-alpha', '0');
    });
  });
}

/* ==========================================================================
   Service Bento Cards -> Deep-Dive Tab Jump
   ========================================================================== */
function initServiceCardsJump() {
  const buttons = document.querySelectorAll('[data-select-service]');
  const capabilities = document.getElementById('capabilities');
  if (!buttons.length || !capabilities) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceKey = btn.dataset.selectService;
      const tabBtn = document.querySelector(`.tab-btn[data-tab="${serviceKey}"]`);
      if (tabBtn) tabBtn.click();
      capabilities.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ==========================================================================
   Scroll Laser, Header Elevation & Pinned 6-Step Approach Choreography
   ========================================================================== */
function isApproachSticky() {
  return window.innerWidth > 1024 && window.innerHeight > 700;
}

function applyApproachPhase(phase, p) {
  const cube = document.getElementById('prismCube');
  const gyro1 = document.getElementById('gyro1');
  const gyro2 = document.getElementById('gyro2');
  const voyageBar = document.getElementById('voyageProgressBar');
  const voyageSteps = document.querySelectorAll('.voyage-step');
  const holoBadge = document.getElementById('holoBadge');
  const holoMetric = document.getElementById('holoMetric');

  if (cube) {
    const rotY = 20 - p * 270;
    const rotX = -14 + Math.sin(p * Math.PI * 2) * 10;
    const rotZ = Math.sin(p * Math.PI) * 6;
    const floatZ = Math.sin(p * Math.PI) * 24;
    cube.style.transform = `translateZ(${floatZ.toFixed(1)}px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg)`;
  }
  if (gyro1) gyro1.style.transform = `rotateX(70deg) rotateZ(${(p * 320).toFixed(1)}deg)`;
  if (gyro2) gyro2.style.transform = `rotateY(65deg) rotateZ(${(-p * 260).toFixed(1)}deg)`;
  if (voyageBar) voyageBar.style.transform = `scaleX(${Math.max(0.06, p).toFixed(3)})`;

  voyageSteps.forEach((step, idx) => step.classList.toggle('active', idx === phase));
  const info = APPROACH_PHASES[phase];
  if (holoBadge && holoMetric && info) {
    holoBadge.textContent = info.badge;
    holoBadge.style.color = info.color;
    holoMetric.textContent = info.metric;
  }
}

function initScrollChoreography() {
  const beam = document.getElementById('scrollBeam');
  const header = document.getElementById('top');
  const voyage = document.getElementById('approach');
  let activePhase = -1;

  window.addEventListener('scroll', () => {
    scrollState.target = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }
  }, { passive: true });

  const tick = () => {
    scrollState.current += (scrollState.target - scrollState.current) * 0.22;
    if (Math.abs(scrollState.target - scrollState.current) < 0.2) {
      scrollState.current = scrollState.target;
    }

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const totalProgress = clamp(scrollState.current / maxScroll, 0, 1);

    if (beam) beam.style.transform = `scaleX(${totalProgress.toFixed(4)})`;

    const vh = window.innerHeight || 800;
    if (voyage && isApproachSticky()) {
      const stickyTop = 68;
      const travel = Math.max(1, voyage.offsetHeight - (vh - stickyTop));
      const p = clamp((stickyTop - voyage.getBoundingClientRect().top) / travel, 0, 1);
      const phase = Math.min(5, Math.floor(p * 6));
      applyApproachPhase(phase, p);
      activePhase = phase;
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

function initScrollReveals() {
  const sections = document.querySelectorAll('.reveal-section');
  if (!sections.length) return;

  if (!('IntersectionObserver' in window)) {
    sections.forEach((s) => s.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach((s) => observer.observe(s));
}

function initVoyageJumpButtons() {
  const voyage = document.getElementById('approach');
  const steps = document.querySelectorAll('.voyage-step');
  if (voyage && steps.length) {
    steps.forEach((btn) => {
      btn.addEventListener('click', () => {
        const phase = Number(btn.dataset.phase || 0);
        const targetProgress = (phase + 0.35) / 6;
        if (isApproachSticky()) {
          const stickyTop = 68;
          const travel = Math.max(1, voyage.offsetHeight - (window.innerHeight - stickyTop));
          const top = (voyage.offsetTop - stickyTop) + travel * clamp(targetProgress, 0.04, 0.96);
          window.scrollTo({ top, behavior: 'smooth' });
        } else {
          applyApproachPhase(phase, clamp(targetProgress, 0.06, 1));
        }
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ==========================================================================
   Subtle Neural Constellation Canvas (Strict Red & White Palette)
   ========================================================================== */
function initPrismAmbientCanvas() {
  const canvas = document.getElementById('prismCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const palette = ['225, 29, 72', '255, 255, 255', '185, 14, 43'];
  let width = 0;
  let height = 0;
  let nodes = [];
  let pointer = { x: -9999, y: -9999 };
  const targetCount = () => (window.innerWidth < 720 ? 22 : 44);

  const createNode = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.26,
    vy: (Math.random() - 0.5) * 0.26,
    r: Math.random() * 1.4 + 0.8,
    color: palette[Math.floor(Math.random() * palette.length)]
  });

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const desired = targetCount();
    if (nodes.length !== desired) {
      nodes = Array.from({ length: desired }, createNode);
    }
  };

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

  resize();

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!prefersReduced) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      ctx.fillStyle = `rgba(${n.color}, 0.5)`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * 0.12;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      const pd = Math.hypot(n.x - pointer.x, n.y - pointer.y);
      if (pd < 180) {
        const pAlpha = (1 - pd / 180) * 0.28;
        ctx.strokeStyle = `rgba(225, 29, 72, ${pAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
    }

    if (!prefersReduced) {
      requestAnimationFrame(render);
    }
  };

  requestAnimationFrame(render);
}

/* ==========================================================================
   6-Service Tabs + Safe Syntax Highlighting
   ========================================================================== */
function renderHighlightedCode(container, rawCode) {
  container.innerHTML = '';
  const tokenRegex = /(".*?"|\b(?:export|const|module|server|location|listen|true|false)\b|\b\d+\b|^[a-zA-Z_][a-zA-Z0-9_]*(?=\s*:|\s*=))/gm;
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(rawCode)) !== null) {
    if (match.index > lastIndex) {
      container.appendChild(document.createTextNode(rawCode.slice(lastIndex, match.index)));
    }
    const token = match[0];
    const span = document.createElement('span');
    if (token.startsWith('"')) {
      span.className = 'tok-s';
    } else if (/^\d+$/.test(token)) {
      span.className = 'tok-n';
    } else if (/^(export|const|module|server|location|listen|true|false)$/.test(token)) {
      span.className = 'tok-k';
    } else {
      span.className = 'tok-p';
    }
    span.textContent = token;
    container.appendChild(span);
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < rawCode.length) {
    container.appendChild(document.createTextNode(rawCode.slice(lastIndex)));
  }
}

function initServiceTabs() {
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const tagEl = document.getElementById('panelTag');
  const titleEl = document.getElementById('panelTitle');
  const descEl = document.getElementById('panelDesc');
  const bulletsEl = document.getElementById('panelBullets');
  const statsEl = document.getElementById('panelStats');
  const filenameEl = document.getElementById('codeFilename');
  const codeEl = document.getElementById('disciplineCode');

  if (!tabButtons.length || !codeEl) return;

  const activateTab = (btn, shouldScrollTab = false) => {
    const key = btn.dataset.tab;
    const data = SERVICES[key];
    if (!data) return;

    tabButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    if (shouldScrollTab) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    tagEl.textContent = data.tag;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    filenameEl.textContent = data.filename;
    renderHighlightedCode(codeEl, data.code);

    bulletsEl.innerHTML = '';
    data.bullets.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      bulletsEl.appendChild(li);
    });

    statsEl.innerHTML = '';
    data.stats.forEach((stat) => {
      const box = document.createElement('div');
      box.className = 'mini-stat';
      const strong = document.createElement('strong');
      strong.textContent = stat.value;
      const span = document.createElement('span');
      span.textContent = stat.label;
      box.append(strong, span);
      statsEl.appendChild(box);
    });
  };

  // Populate initial active tab cleanly
  activateTab(tabButtons[0]);

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => activateTab(btn, true));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = tabButtons[(idx + dir + tabButtons.length) % tabButtons.length];
        next.focus();
        activateTab(next, true);
      }
    });
  });
}

/* ==========================================================================
   Isometric Stack & Live Terminal Simulator
   ========================================================================== */
function initIsoStack() {
  const plates = document.querySelectorAll('.iso-plate');
  const titleEl = document.getElementById('isoDetailTitle');
  const textEl = document.getElementById('isoDetailText');
  if (!plates.length || !titleEl || !textEl) return;

  plates.forEach((plate) => {
    plate.addEventListener('click', () => {
      const info = ISO_LAYERS[plate.dataset.layer];
      if (!info) return;
      plates.forEach((p) => p.classList.remove('active'));
      plate.classList.add('active');
      titleEl.textContent = info.title;
      textEl.textContent = info.text;
    });
  });
}

function initTerminalSimulator() {
  const btn = document.getElementById('runSimBtn');
  const out = document.getElementById('terminalOutput');
  if (!btn || !out) return;

  const lines = [
    { ok: true, text: 'Web app, APIs & database health verified' },
    { ok: true, text: 'Docker / Kubernetes workloads healthy & monitored' },
    { ok: true, text: 'Firewall, SSL/TLS & automated backups active' },
    { ok: false, text: 'Reliable technology delivered at minimum practical cost.' }
  ];

  let timers = [];

  btn.addEventListener('click', () => {
    timers.forEach(clearTimeout);
    timers = [];
    out.innerHTML = '<div class="out-line dim">Running QorCloud verification suite...</div>';

    lines.forEach((line, idx) => {
      const t = setTimeout(() => {
        if (idx === 0) out.innerHTML = '';
        const div = document.createElement('div');
        div.className = line.ok ? 'out-line' : 'out-line dim';
        if (line.ok) {
          const check = document.createElement('span');
          check.className = 'ok';
          check.textContent = '✓';
          div.appendChild(check);
          div.appendChild(document.createTextNode(' ' + line.text));
        } else {
          div.textContent = line.text;
        }
        out.appendChild(div);
      }, 280 * (idx + 1));
      timers.push(t);
    });
  });
}

/* ==========================================================================
   FAQ Accordion, Copy, Mobile Drawer
   ========================================================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        const ot = other.querySelector('.faq-trigger');
        const op = other.querySelector('.faq-panel');
        if (ot) ot.setAttribute('aria-expanded', 'false');
        if (op) op.hidden = true;
      });

      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });
}

function initCopyButtons() {
  document.querySelectorAll('.copy-btn[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetEl = document.getElementById(btn.dataset.copyTarget);
      if (!targetEl) return;
      try {
        await navigator.clipboard.writeText(targetEl.textContent.trim());
        showToast('Copied to clipboard');
      } catch {
        showToast('Unable to copy automatically');
      }
    });
  });

  const emailBtn = document.getElementById('copyEmailBtn');
  if (emailBtn) {
    emailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('info@qorcloud.com');
        showToast('Copied info@qorcloud.com');
      } catch {
        window.location.href = 'mailto:info@qorcloud.com';
      }
    });
  }
}

function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const header = document.getElementById('top');
  if (!menuBtn || !drawer) return;

  const toggleDrawer = (open) => {
    drawer.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  };

  menuBtn.addEventListener('click', () => {
    toggleDrawer(menuBtn.getAttribute('aria-expanded') !== 'true');
  });

  drawer.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => toggleDrawer(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) toggleDrawer(false);
  });

  document.addEventListener('click', (e) => {
    if (!drawer.hidden && header && !header.contains(e.target)) {
      toggleDrawer(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && !drawer.hidden) toggleDrawer(false);
  });
}

/* ==========================================================================
   Lead Capture Modal
   ========================================================================== */
function initProjectModal() {
  const modal = document.getElementById('accessModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const doneBtn = document.getElementById('doneModalBtn');
  const formState = document.getElementById('modalFormState');
  const successState = document.getElementById('modalSuccessState');
  const form = document.getElementById('leadForm');
  const errorEl = document.getElementById('formError');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const disciplineSelect = document.getElementById('leadDiscipline');
  const successMsg = document.getElementById('successMsg');

  if (!modal || !form) return;

  window.openQorModal = (mode) => {
    formState.hidden = false;
    successState.hidden = true;
    errorEl.hidden = true;
    form.reset();

    if (mode === 'audit') {
      modalEyebrow.textContent = 'Cybersecurity';
      modalTitle.textContent = 'Request a Security Assessment';
      modalDesc.textContent = 'Tell us about your servers, applications, or infrastructure and we will propose a practical hardening plan.';
      disciplineSelect.value = 'cybersec';
    } else {
      modalEyebrow.textContent = "Let's Talk";
      modalTitle.textContent = 'Talk to QorCloud Engineering';
      modalDesc.textContent = 'Tell us your requirements first — we will identify the right solution at the minimum practical cost.';
      disciplineSelect.value = 'endtoend';
    }

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.getElementById('leadName').focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => window.openQorModal(trigger.dataset.openModal));
  });

  closeBtn.addEventListener('click', closeModal);
  doneBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('leadName').value.trim();
    const email = document.getElementById('leadEmail').value.trim();
    const selectedText = disciplineSelect.options[disciplineSelect.selectedIndex].text;

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = 'Please enter your name and a valid work email address.';
      errorEl.hidden = false;
      return;
    }

    errorEl.hidden = true;
    successMsg.textContent = `Thanks, ${name}! Our ${selectedText} team will reach out to ${email} to discuss your requirements.`;
    formState.hidden = true;
    successState.hidden = false;
  });
}

/* ==========================================================================
   ⌘K / Ctrl+K Command Palette
   ========================================================================== */
function initCommandPalette() {
  const modal = document.getElementById('cmdModal');
  const input = document.getElementById('cmdInput');
  const list = document.getElementById('cmdList');
  const openBtn = document.getElementById('cmdOpenBtn');
  if (!modal || !input || !list) return;

  const actions = [
    { label: 'Talk to QorCloud Engineering', hint: 'Enquiry', run: () => window.openQorModal('project') },
    { label: 'Request Cybersecurity Assessment', hint: 'Audit', run: () => window.openQorModal('audit') },
    { label: '01 • Cloud Solutions', hint: 'Service', run: () => selectServiceTab('cloud') },
    { label: '02 • Hosting & Server Management', hint: 'Service', run: () => selectServiceTab('hosting') },
    { label: '03 • On-Premises Infrastructure', hint: 'Service', run: () => selectServiceTab('onprem') },
    { label: '04 • Cybersecurity', hint: 'Service', run: () => selectServiceTab('cybersec') },
    { label: '05 • DevOps & Automation', hint: 'Service', run: () => selectServiceTab('devops') },
    { label: '06 • Software & Application Development', hint: 'Service', run: () => selectServiceTab('software') },
    { label: 'Our 6-Step Approach & Our Promise', hint: 'Section', run: () => scrollToSel('#approach') },
    { label: 'Unified Infrastructure Architecture', hint: 'Section', run: () => scrollToSel('#delivery') },
    { label: 'Copy Contact Email (info@qorcloud.com)', hint: 'Clipboard', run: () => copyText('info@qorcloud.com') }
  ];

  let selectedIndex = 0;
  let filtered = [...actions];

  function scrollToSel(sel) {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function selectServiceTab(tabKey) {
    scrollToSel('#capabilities');
    const btn = document.querySelector(`.tab-btn[data-tab="${tabKey}"]`);
    if (btn) btn.click();
  }

  async function copyText(str) {
    try {
      await navigator.clipboard.writeText(str);
      showToast(`Copied ${str}`);
    } catch {
      showToast(str);
    }
  }

  const renderList = () => {
    list.innerHTML = '';
    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'cmd-item';
      empty.textContent = 'No matching commands';
      list.appendChild(empty);
      return;
    }

    filtered.forEach((act, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item' + (idx === selectedIndex ? ' selected' : '');
      const span = document.createElement('span');
      span.textContent = act.label;
      const small = document.createElement('small');
      small.textContent = act.hint;
      btn.append(span, small);
      btn.addEventListener('click', () => {
        closeCmd();
        act.run();
      });
      list.appendChild(btn);
    });
  };

  const openCmd = () => {
    input.value = '';
    filtered = [...actions];
    selectedIndex = 0;
    renderList();
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    input.focus();
  };

  const closeCmd = () => {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  };

  if (openBtn) openBtn.addEventListener('click', openCmd);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCmd();
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    filtered = actions.filter((a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q));
    selectedIndex = 0;
    renderList();
  });

  input.addEventListener('keydown', (e) => {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % filtered.length;
      renderList();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
      renderList();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[selectedIndex];
      if (target) {
        closeCmd();
        target.run();
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.hidden) openCmd();
      else closeCmd();
    } else if (e.key === 'Escape' && !modal.hidden) {
      closeCmd();
    }
  });
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}
