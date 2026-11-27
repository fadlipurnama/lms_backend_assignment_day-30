/**
 * generate-thumbnails.js
 * Generate course thumbnail PNGs ke public/assets/images/courses/
 *
 * Jalankan: node scripts/generate-thumbnails.js
 * Butuh: npm install canvas
 */

import { createCanvas } from 'canvas';
import { mkdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dir, '../public/assets/images/courses');
mkdirSync(OUT_DIR, { recursive: true });

// ─── Palet per kategori ──────────────────────────────────────────────────────
// Setiap kategori punya warna base, tapi tiap course juga dapat accent unik
// berdasarkan hash nama file → warna tidak pernah sama persis antar course.

const CATEGORY_PALETTES = {
  webdev: {
    // biru – indigo
    bases: [
      ['#0f172a', '#1e3a5f'],
      ['#0a1628', '#1a3550'],
      ['#0d1b35', '#1b3a6b'],
      ['#0c1a30', '#16304f'],
    ],
    accent: ['#60a5fa', '#818cf8', '#38bdf8', '#7dd3fc', '#a5b4fc'],
    tag: 'Web Development',
  },
  devops: {
    // hijau – teal
    bases: [
      ['#042f1e', '#065f46'],
      ['#022c22', '#064e3b'],
      ['#031a0f', '#14532d'],
      ['#041c14', '#0f4c35'],
    ],
    accent: ['#34d399', '#6ee7b7', '#4ade80', '#86efac', '#2dd4bf'],
    tag: 'DevOps',
  },
  data: {
    // ungu – violet
    bases: [
      ['#1e0a3c', '#3b1a6b'],
      ['#180826', '#2d1052'],
      ['#1a0a2e', '#32145a'],
      ['#160720', '#29104a'],
    ],
    accent: ['#c084fc', '#a78bfa', '#e879f9', '#f0abfc', '#d8b4fe'],
    tag: 'Data & AI',
  },
  uiux: {
    // pink – rose
    bases: [
      ['#2d0a1a', '#6b1537'],
      ['#1f0813', '#591230'],
      ['#2a0c1f', '#7c1941'],
      ['#1c0810', '#4f1128'],
    ],
    accent: ['#f472b6', '#fb7185', '#f9a8d4', '#fda4af', '#f43f5e'],
    tag: 'UI/UX Design',
  },
  product: {
    // oranye – amber
    bases: [
      ['#1c0f00', '#451a03'],
      ['#1a0d00', '#3c1402'],
      ['#1f1000', '#4d1d05'],
      ['#160c00', '#3a1402'],
    ],
    accent: ['#fb923c', '#fbbf24', '#f97316', '#fcd34d', '#fdba74'],
    tag: 'Product Management',
  },
};

// ─── Mapping filename → kategori ─────────────────────────────────────────────
const FILE_CATEGORY = {
  // Web Development
  'frontend-reactjs': 'webdev',
  'fullstack-mern': 'webdev',
  'fullstack-nextjs-laravel': 'webdev',
  'typescript-modern-web': 'webdev',
  'nextjs-app-router': 'webdev',
  'tailwind-responsive-ui': 'webdev',
  'nodejs-express-api': 'webdev',
  'postgresql-prisma-db': 'webdev',
  'react-state-fetching': 'webdev',
  'web-accessibility-a11y': 'webdev',
  'frontend-testing-qa': 'webdev',
  'javascript-es2024': 'webdev',
  'react-native-mobile': 'webdev',
  'graphql-apollo': 'webdev',
  'web-security-api': 'webdev',
  'monorepo-microfrontend': 'webdev',

  // DevOps
  'git-github-workflows': 'devops',
  'docker-containerization': 'devops',
  'cicd-github-actions': 'devops',
  'linux-command-line': 'devops',
  'nginx-reverse-proxy-ssl': 'devops',
  'cloud-deployment-aws-vercel': 'devops',
  'application-monitoring-logging': 'devops',
  'kubernetes-basics-developers': 'devops',
  'terraform-infrastructure-code': 'devops',
  'bash-scripting-automation': 'devops',
  'web-performance-seo': 'devops',
  'cdn-caching-edge-networks': 'devops',
  'database-backup-recovery-migration': 'devops',
  'server-security-hardening': 'devops',
  'load-balancing-horizontal-scaling': 'devops',
  'developer-productivity-terminal': 'devops',
  'data-quality-pipeline-monitoring': 'devops',

  // Data & AI
  'python-data-analysis': 'data',
  'sql-business-intelligence': 'data',
  'statistics-probability': 'data',
  'machine-learning-fundamentals': 'data',
  'data-visualization-storytelling': 'data',
  'interactive-dashboards-bi': 'data',
  'etl-pipelines-automation': 'data',
  'natural-language-processing': 'data',
  'ab-testing-experimentation': 'data',
  'cohort-analysis-retention': 'data',
  'feature-engineering-tabular': 'data',
  'llm-applications-rag': 'data',
  'ai-agents-automation': 'data',
  'web-scraping-data-extraction': 'data',
  'advanced-sql-window-cte': 'data',
  'dashboard-data-visualization-ui': 'data',
  'ai-tools-product-managers': 'data',
  'ai-assisted-development': 'data',

  // UI/UX
  'figma-ui-design-fundamentals': 'uiux',
  'uiux-design-systems-figma-complete': 'uiux',
  'design-systems-component-libraries': 'uiux',
  'ux-research-usability-testing': 'uiux',
  'wireframing-information-architecture': 'uiux',
  'design-thinking-problem-discovery': 'uiux',
  'motion-design-ui-animations': 'uiux',
  'design-tokens-multi-brand-libraries': 'uiux',
  'advanced-prototyping-micro-interactions': 'uiux',
  'accessibility-inclusive-design-wcag': 'uiux',
  'ux-writing-microcopy-products': 'uiux',
  'mobile-app-uiux-interactive-prototyping': 'uiux',
  'ecommerce-ux-checkout-optimization': 'uiux',
  'ux-portfolio-case-study-storytelling': 'uiux',
  'pricing-page-onboarding-ux-patterns': 'uiux',
  'onboarding-ux-activation': 'uiux',

  // Product Management
  'product-management-agile': 'product',
  'roadmap-prioritization-frameworks': 'product',
  'product-analytics-funnel-metrics': 'product',
  'scrum-master-certification': 'product',
  'okr-frameworks-goal-setting': 'product',
  'stakeholder-communication-alignment': 'product',
  'design-sprint-facilitation': 'product',
  'design-sprints-rapid-validation': 'product',
  'user-story-mapping-backlog': 'product',
  'growth-hacking-acquisition': 'product',
  'pricing-strategy-monetization': 'product',
  'kanban-knowledge-work': 'product',
  'product-portfolio-building': 'product',
};

// Judul per filename (untuk teks di thumbnail)
const FILE_TITLES = {
  'frontend-reactjs': 'Frontend Developer\nwith React.js',
  'fullstack-mern': 'Full-Stack JavaScript\nMERN Bootcamp',
  'fullstack-nextjs-laravel': 'Full-Stack Next.js\n& Laravel',
  'typescript-modern-web': 'TypeScript for\nModern Web Apps',
  'nextjs-app-router': 'Next.js App Router\n& Full-Stack SSR',
  'tailwind-responsive-ui': 'Tailwind CSS &\nResponsive UI',
  'nodejs-express-api': 'Backend API with\nNode.js & Express',
  'postgresql-prisma-db': 'PostgreSQL &\nPrisma ORM',
  'react-state-fetching': 'State Management\n& Server State',
  'web-accessibility-a11y': 'Semantic HTML &\nWeb Accessibility',
  'frontend-testing-qa': 'Frontend Testing\n& UI Quality',
  'javascript-es2024': 'JavaScript ES2024\nDeep Dive',
  'react-native-mobile': 'React Native\nCross-Platform Apps',
  'graphql-apollo': 'GraphQL API Design\nwith Apollo',
  'web-security-api': 'Web Security &\nAPI Protection',
  'monorepo-microfrontend': 'Monorepo &\nMicrofrontend',
  'git-github-workflows': 'Git, GitHub &\nDeveloper Workflows',
  'docker-containerization': 'Docker &\nContainerization',
  'cicd-github-actions': 'CI/CD Pipelines\nGitHub Actions',
  'linux-command-line': 'Linux Command\nLine Fundamentals',
  'nginx-reverse-proxy-ssl': 'Nginx: Reverse\nProxy & SSL',
  'cloud-deployment-aws-vercel': 'Cloud Deployment\nAWS & Vercel',
  'application-monitoring-logging': 'App Monitoring &\nStructured Logging',
  'kubernetes-basics-developers': 'Kubernetes Basics\nfor Developers',
  'terraform-infrastructure-code': 'Infrastructure as\nCode: Terraform',
  'bash-scripting-automation': 'Bash Scripting\n& Automation',
  'web-performance-seo': 'Web Performance\n& Technical SEO',
  'cdn-caching-edge-networks': 'CDN, Caching &\nEdge Networks',
  'database-backup-recovery-migration': 'Database Backup\n& Migration',
  'server-security-hardening': 'Server Security\nHardening',
  'load-balancing-horizontal-scaling': 'Load Balancing &\nHorizontal Scaling',
  'developer-productivity-terminal': 'Developer\nProductivity Tools',
  'data-quality-pipeline-monitoring': 'Data Quality\nPipeline Monitoring',
  'python-data-analysis': 'Python for Data\nAnalysis & Viz',
  'sql-business-intelligence': 'SQL & Business\nIntelligence',
  'statistics-probability': 'Statistics &\nProbability',
  'machine-learning-fundamentals': 'Machine Learning\nFundamentals',
  'data-visualization-storytelling': 'Data Visualization\n& Storytelling',
  'interactive-dashboards-bi': 'Interactive\nDashboards & BI',
  'etl-pipelines-automation': 'ETL Pipelines &\nData Automation',
  'natural-language-processing': 'Natural Language\nProcessing',
  'ab-testing-experimentation': 'A/B Testing &\nExperimentation',
  'cohort-analysis-retention': 'Cohort Analysis\n& Retention',
  'feature-engineering-tabular': 'Feature Engineering\nfor Tabular Data',
  'llm-applications-rag': 'Building LLM Apps\nwith RAG',
  'ai-agents-automation': 'AI Agents &\nMulti-Step Auto',
  'web-scraping-data-extraction': 'Web Scraping &\nData Extraction',
  'advanced-sql-window-cte': 'Advanced SQL:\nWindow & CTEs',
  'dashboard-data-visualization-ui': 'Dashboard &\nData Viz UI',
  'ai-tools-product-managers': 'AI Tools for\nProduct Managers',
  'ai-assisted-development': 'AI-Assisted\nDevelopment',
  'figma-ui-design-fundamentals': 'Figma UI Design\nFundamentals',
  'uiux-design-systems-figma-complete': 'UI/UX & Design\nSystems: Figma',
  'design-systems-component-libraries': 'Design Systems &\nComponent Libraries',
  'ux-research-usability-testing': 'UX Research &\nUsability Testing',
  'wireframing-information-architecture': 'Wireframing &\nInfo Architecture',
  'design-thinking-problem-discovery': 'Design Thinking\n& Discovery',
  'motion-design-ui-animations': 'Motion Design\n& UI Animations',
  'design-tokens-multi-brand-libraries': 'Design Tokens &\nMulti-Brand Libs',
  'advanced-prototyping-micro-interactions': 'Advanced Prototyping\n& Micro-Interactions',
  'accessibility-inclusive-design-wcag': 'Accessibility &\nInclusive Design',
  'ux-writing-microcopy-products': 'UX Writing &\nMicrocopy',
  'mobile-app-uiux-interactive-prototyping': 'Mobile App UI/UX\n& Prototyping',
  'ecommerce-ux-checkout-optimization': 'E-commerce UX\n& Checkout',
  'ux-portfolio-case-study-storytelling': 'UX Portfolio &\nCase Study',
  'pricing-page-onboarding-ux-patterns': 'Pricing Page &\nOnboarding UX',
  'onboarding-ux-activation': 'Onboarding UX\n& Activation',
  'product-management-agile': 'Product Management\n& Agile',
  'roadmap-prioritization-frameworks': 'Roadmap &\nPrioritization',
  'product-analytics-funnel-metrics': 'Product Analytics\n& Funnel Metrics',
  'scrum-master-certification': 'Scrum Master\nCertification',
  'okr-frameworks-goal-setting': 'OKR Frameworks\n& Goal Setting',
  'stakeholder-communication-alignment': 'Stakeholder Comms\n& Alignment',
  'design-sprint-facilitation': 'Design Sprint\nFacilitation',
  'design-sprints-rapid-validation': 'Design Sprints &\nRapid Validation',
  'user-story-mapping-backlog': 'User Story Mapping\n& Backlog',
  'growth-hacking-acquisition': 'Growth Hacking\n& Acquisition',
  'pricing-strategy-monetization': 'Pricing Strategy\n& Monetization',
  'kanban-knowledge-work': 'Kanban for\nKnowledge Work',
  'product-portfolio-building': 'Product Portfolio\nBuilding',
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Hash sederhana dari string → angka positif */
function strHash(str) {
  let h = 0;
  for (const c of str) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

/** Hex ke {r,g,b} */
function hexRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

/** Gambar ikon geometris unik per course */
function drawIcon(ctx, slug, x, y, size, accentColor) {
  const h = strHash(slug);
  const shape = h % 6; // 0-5 bentuk berbeda
  const alpha = 0.18;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = accentColor;
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 2;

  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = size / 2;

  if (shape === 0) {
    // Lingkaran
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  } else if (shape === 1) {
    // Hexagon
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      const px = cx + r * Math.cos(angle);
      const py = cy + r * Math.sin(angle);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (shape === 2) {
    // Diamond
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fill();
  } else if (shape === 3) {
    // Triangle
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r * 0.866, cy + r * 0.5);
    ctx.lineTo(cx - r * 0.866, cy + r * 0.5);
    ctx.closePath();
    ctx.fill();
  } else if (shape === 4) {
    // Cross / plus
    const t = size * 0.22;
    ctx.fillRect(cx - t / 2, cy - r, t, size);
    ctx.fillRect(cx - r, cy - t / 2, size, t);
  } else {
    // Star 6-pointed
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI / 6) * i - Math.PI / 2;
      const rad = i % 2 === 0 ? r : r * 0.5;
      const px = cx + rad * Math.cos(angle);
      const py = cy + rad * Math.sin(angle);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/** Gambar pola dot grid tipis di background */
function drawDotGrid(ctx, w, h, color) {
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = color;
  const gap = 24;
  for (let x = gap; x < w; x += gap) {
    for (let y = gap; y < h; y += gap) {
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Gambar garis dekoratif diagonal */
function drawLines(ctx, w, h, color) {
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  const gap = 30;
  for (let i = -h; i < w + h; i += gap) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + h, h);
    ctx.stroke();
  }
  ctx.restore();
}

/** Wrap teks agar muat dalam lebar tertentu */
function wrapText(ctx, text, maxWidth) {
  const lines = [];
  for (const paragraph of text.split('\n')) {
    const words = paragraph.split(' ');
    let line = '';
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

// ─── Generate ─────────────────────────────────────────────────────────────────

const W = 800;
const H = 450;

let count = 0;

for (const [slug, categoryKey] of Object.entries(FILE_CATEGORY)) {
  const palette = CATEGORY_PALETTES[categoryKey];
  const h = strHash(slug);

  // Pilih base gradient unik per course
  const baseIdx = h % palette.bases.length;
  const [bg1, bg2] = palette.bases[baseIdx];

  // Pilih accent unik per course
  const accentIdx = (h >> 4) % palette.accent.length;
  const accent = palette.accent[accentIdx];

  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  // ── Background gradient ──
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, bg1);
  grad.addColorStop(1, bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // ── Pola dekoratif ──
  drawDotGrid(ctx, W, H, accent);
  drawLines(ctx, W, H, accent);

  // ── Ikon geometris besar di kanan bawah ──
  const iconSize = 180;
  drawIcon(ctx, slug, W - iconSize - 30, H - iconSize - 20, iconSize, accent);

  // ── Ikon kecil di kiri atas ──
  const iconSize2 = 80;
  drawIcon(ctx, slug + '_2', 20, 20, iconSize2, accent);

  // ── Garis accent horizontal tipis ──
  ctx.save();
  ctx.globalAlpha = 0.5;
  const lineGrad = ctx.createLinearGradient(0, 0, W * 0.6, 0);
  lineGrad.addColorStop(0, accent);
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(48, 100);
  ctx.lineTo(W * 0.55, 100);
  ctx.stroke();
  ctx.restore();

  // ── Tag kategori ──
  ctx.save();
  const { r, g, b } = hexRgb(accent);
  ctx.fillStyle = `rgba(${r},${g},${b},0.15)`;
  ctx.beginPath();
  ctx.roundRect(48, 56, ctx.measureText(palette.tag).width + 48, 32, 6);
  ctx.fill();
  ctx.font = 'bold 13px sans-serif';
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.9;
  ctx.fillText(palette.tag.toUpperCase(), 68, 77);
  ctx.restore();

  // ── Teks judul ──
  const title = FILE_TITLES[slug] || slug.replace(/-/g, ' ');
  ctx.font = 'bold 42px sans-serif';
  ctx.fillStyle = '#ffffff';
  const lines = wrapText(ctx, title, W - 110);
  const lineH = 52;
  const startY = 140;
  lines.forEach((line, i) => {
    ctx.globalAlpha = 1;
    ctx.fillText(line, 48, startY + i * lineH);
  });

  // ── Garis bawah accent ──
  ctx.save();
  ctx.globalAlpha = 0.4;
  const bottomGrad = ctx.createLinearGradient(0, 0, W * 0.4, 0);
  bottomGrad.addColorStop(0, accent);
  bottomGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = bottomGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(48, H - 48);
  ctx.lineTo(W * 0.4, H - 48);
  ctx.stroke();
  ctx.restore();

  // ── Simpan ──
  const outPath = join(OUT_DIR, `${slug}.png`);
  writeFileSync(outPath, canvas.toBuffer('image/png'));
  count++;
  console.log(`✓ ${slug}.png`);
}

console.log(`\nDone! ${count} thumbnails generated → public/assets/images/courses/`);
