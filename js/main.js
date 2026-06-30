/* ============================================================
   LAFDA CODE — main.js
   Shared logic used on every page.
   ============================================================ */

// ── Navbar ────────────────────────────────────────────────
function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });
    // Close when clicking a link
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.textContent = '☰';
      });
    });
  }

  // Highlight active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
}

// ── Toast Notification ────────────────────────────────────
function showToast(msg, type = 'success') {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = (type === 'success' ? '✓ ' : '✕ ') + msg;
  toast.className = `toast ${type}`;
  void toast.offsetWidth; // force reflow
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Scroll to Top ─────────────────────────────────────────
function initScrollTop() {
  const btn = document.createElement('button');
  btn.className = 'scroll-top';
  btn.textContent = '↑';
  btn.title = 'Back to top';
  btn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── Syntax Highlighter ────────────────────────────────────
// Lightweight tokeniser — no dependencies, covers Python, HTML, CSS, JS
const LANGS = {
  python: {
    keywords: /\b(def|class|import|from|return|if|elif|else|for|while|in|not|and|or|try|except|finally|with|as|pass|break|continue|lambda|yield|global|nonlocal|del|raise|assert|True|False|None)\b/g,
    strings: /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,
    comments: /(#.*)/g,
    numbers: /\b(\d+\.?\d*)\b/g,
    functions: /\b([a-zA-Z_]\w*)\s*(?=\()/g,
  },
  javascript: {
    keywords: /\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|this|typeof|instanceof|class|extends|import|export|default|async|await|try|catch|finally|throw|of|in|null|undefined|true|false)\b/g,
    strings: /(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,
    comments: /(\/\/.*|\/\*[\s\S]*?\*\/)/g,
    numbers: /\b(\d+\.?\d*)\b/g,
    functions: /\b([a-zA-Z_]\w*)\s*(?=\()/g,
  },
  html: {
    tags: /(&lt;\/?[a-zA-Z][^&]*?&gt;|&lt;!--[\s\S]*?--&gt;)/g,
    attrs: /\b([a-zA-Z\-:]+)(?==)/g,
    values: /=(&quot;[^&]*&quot;|'[^']*')/g,
    doctype: /(&lt;!DOCTYPE[^&]*&gt;)/gi,
  },
  css: {
    selectors: /^([^{:]+)(?=\s*\{)/gm,
    properties: /\b([\w\-]+)\s*(?=:)/g,
    values: /:\s*([^;{]+)/g,
    comments: /(\/\*[\s\S]*?\*\/)/g,
    strings: /("[^"]*"|'[^']*')/g,
  },
};

function highlight(code, lang) {
  // Escape HTML first
  let h = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  if (lang === 'python') {
    h = h.replace(LANGS.python.comments, '<span class="tok-comment">$1</span>');
    h = h.replace(LANGS.python.strings, '<span class="tok-string">$1</span>');
    h = h.replace(LANGS.python.keywords, '<span class="tok-keyword">$1</span>');
    h = h.replace(LANGS.python.functions, '<span class="tok-function">$1</span>');
    h = h.replace(LANGS.python.numbers, '<span class="tok-number">$1</span>');
  } else if (lang === 'javascript' || lang === 'js') {
    h = h.replace(LANGS.javascript.comments, '<span class="tok-comment">$1</span>');
    h = h.replace(LANGS.javascript.strings, '<span class="tok-string">$1</span>');
    h = h.replace(LANGS.javascript.keywords, '<span class="tok-keyword">$1</span>');
    h = h.replace(LANGS.javascript.functions, '<span class="tok-function">$1</span>');
    h = h.replace(LANGS.javascript.numbers, '<span class="tok-number">$1</span>');
  } else if (lang === 'html') {
    h = h.replace(LANGS.html.values, (m, v) => '=<span class="tok-value">' + v + '</span>');
    h = h.replace(LANGS.html.attrs, '<span class="tok-attr">$1</span>');
    h = h.replace(LANGS.html.tags, '<span class="tok-tag">$1</span>');
    h = h.replace(LANGS.html.doctype, '<span class="tok-keyword">$1</span>');
  } else if (lang === 'css') {
    h = h.replace(LANGS.css.comments, '<span class="tok-comment">$1</span>');
    h = h.replace(LANGS.css.strings, '<span class="tok-string">$1</span>');
    h = h.replace(LANGS.css.properties, '<span class="tok-property">$1</span>');
    h = h.replace(LANGS.css.selectors, '<span class="tok-selector">$1</span>');
  }
  return h;
}

// ── Code Viewer ───────────────────────────────────────────
function renderCodeViewer(containerId, codeStr, lang) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const highlighted = highlight(codeStr, lang);
  const lines = highlighted.split('\n');

  container.innerHTML = `
    <div class="code-tabs-nav" id="${containerId}_tabs"></div>
    <div class="code-wrapper">
      <div class="code-toolbar">
        <div class="code-lang-badge">⬛ ${lang.toUpperCase()}</div>
        <div class="code-toolbar-right">
          <input class="code-search-input" id="${containerId}_search" placeholder="Search in code..." type="text">
          <button class="copy-btn" id="${containerId}_copy">⧉ Copy</button>
        </div>
      </div>
      <div class="code-scroll">
        <div class="code-block" id="${containerId}_block">
          ${lines.map((line, i) => `
            <div class="code-line" data-line="${i + 1}">
              <span class="line-num">${i + 1}</span>
              <span class="line-code">${line || ' '}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  // Copy button
  document.getElementById(`${containerId}_copy`).addEventListener('click', function () {
    navigator.clipboard.writeText(codeStr).then(() => {
      this.textContent = '✓ Copied!';
      this.classList.add('copied');
      showToast('Code copied to clipboard!');
      setTimeout(() => { this.textContent = '⧉ Copy'; this.classList.remove('copied'); }, 2000);
    });
  });

  // Search inside code
  document.getElementById(`${containerId}_search`).addEventListener('input', function () {
    const q = this.value.trim().toLowerCase();
    document.querySelectorAll(`#${containerId} .code-line`).forEach(row => {
      const text = row.querySelector('.line-code').textContent.toLowerCase();
      row.classList.toggle('highlight-line', q.length > 0 && text.includes(q));
    });
  });
}

// ── Code Tabs (HTML/CSS/JS) ───────────────────────────────
function renderCodeTabs(containerId, files) {
  // files = { "HTML": "...", "CSS": "...", "JavaScript": "..." }
  const container = document.getElementById(containerId);
  if (!container || !files) return;

  const fileNames = Object.keys(files);
  const langMap = { 'HTML': 'html', 'CSS': 'css', 'JavaScript': 'javascript', 'main.py': 'python', 'bot.py': 'python' };

  let activeTab = fileNames[0];

  function renderTab(name) {
    activeTab = name;
    const code = files[name];
    const lang = langMap[name] || 'javascript';
    const highlighted = highlight(code, lang);
    const lines = highlighted.split('\n');

    const tabsHtml = fileNames.map(f => `
      <button class="code-tab-btn ${f === name ? 'active' : ''}" data-tab="${f}">${f}</button>
    `).join('');

    container.innerHTML = `
      <div class="code-tabs-nav">${tabsHtml}</div>
      <div class="code-wrapper">
        <div class="code-toolbar">
          <div class="code-lang-badge">⬛ ${lang.toUpperCase()}</div>
          <div class="code-toolbar-right">
            <input class="code-search-input" id="${containerId}_search" placeholder="Search in code..." type="text">
            <button class="copy-btn" id="${containerId}_copy">⧉ Copy</button>
          </div>
        </div>
        <div class="code-scroll">
          <div class="code-block" id="${containerId}_block">
            ${lines.map((line, i) => `
              <div class="code-line" data-line="${i + 1}">
                <span class="line-num">${i + 1}</span>
                <span class="line-code">${line || ' '}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Tab clicks
    container.querySelectorAll('.code-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => renderTab(btn.dataset.tab));
    });

    // Copy
    document.getElementById(`${containerId}_copy`).addEventListener('click', function () {
      navigator.clipboard.writeText(code).then(() => {
        this.textContent = '✓ Copied!';
        this.classList.add('copied');
        showToast(`${name} code copied!`);
        setTimeout(() => { this.textContent = '⧉ Copy'; this.classList.remove('copied'); }, 2000);
      });
    });

    // Search
    document.getElementById(`${containerId}_search`).addEventListener('input', function () {
      const q = this.value.trim().toLowerCase();
      container.querySelectorAll('.code-line').forEach(row => {
        const text = row.querySelector('.line-code').textContent.toLowerCase();
        row.classList.toggle('highlight-line', q.length > 0 && text.includes(q));
      });
    });
  }

  renderTab(activeTab);
}

// ── Project Card Builder ──────────────────────────────────
function buildProjectCard(project) {
  const diffClass = project.difficulty.toLowerCase().replace(' ', '-');
  const categoryEmoji = project.category === 'python' ? '' : '🌐';

  const bannerHtml = project.banner
    ? `<img src="q2.png" width="100" alt="${project.title}" onerror="this.parentElement.innerHTML='<div class=\\'card-banner-placeholder\\'>${categoryEmoji}</div>'">`
    : `<div class="card-banner-placeholder">${categoryEmoji}</div>`;

  const tagsHtml = (project.tags || []).slice(0, 3).map(t =>
    `<span class="badge badge-tag">${t}</span>`
  ).join('');

  return `
    <article class="project-card" onclick="window.location.href='project.html?slug=${project.slug}'">
      <div class="card-banner">${bannerHtml}</div>
      <div class="card-body">
        <div class="card-meta">
          <span class="badge badge-${diffClass}">${project.difficulty}</span>
          <span class="badge badge-lang">${project.category === 'python' ? 'Python' : 'Web'}</span>
        </div>
        <h3 class="card-title">${project.title}</h3>
        <p class="card-desc">${project.description}</p>
        <div class="card-tags">${tagsHtml}</div>
        <div class="card-footer">
          <a href="project.html?slug=${project.slug}" class="btn btn-primary btn-sm" onclick="event.stopPropagation()">
            Open Project →
          </a>
        </div>
      </div>
    </article>
  `;
}

// ── Render Project Grid ───────────────────────────────────
function renderProjectGrid(containerId, projects) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!projects.length) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><h3>No projects yet</h3><p>Check back soon!</p></div>`;
    return;
  }
  el.innerHTML = projects.map(buildProjectCard).join('');
}

// ── Navbar HTML (injected into every page) ────────────────
function injectNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.innerHTML = `
    <nav class="navbar">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo">Lafda <span>Code</span></a>
        <ul class="nav-links" id="navLinks">
          <li><a href="index.html">Home</a></li>
          <li><a href="python.html">Python</a></li>
          <li><a href="coming_soon.html">Web Dev</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li class="nav-icon"><a href="${DB.site.github}" target="_blank" rel="noopener">⬡ GitHub</a></li>
          <li class="nav-icon"><a href="${DB.site.youtube}" target="_blank" rel="noopener">▶ YouTube</a></li>
        </ul>
        <div class="nav-right">
          <button class="nav-search-btn" onclick="window.location.href='search.html'" aria-label="Search">
            ⌕ Search
          </button>
          <button class="hamburger" id="hamburger" aria-label="Menu">☰</button>
        </div>
      </div>
    </nav>
  `;
}

// ── Footer HTML ───────────────────────────────────────────
function injectFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;
  footer.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h3>Lafda <span>Code</span></h3>
            <p>Learn programming by building real projects. No fluff, just code.</p>
          </div>
          <div class="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><a href="python.html">Python Projects</a></li>
              <li><a href="coming_soon.html">Web Dev Projects</a></li>
              <li><a href="search.html">Search All</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Pages</h4>
            <ul>
              <li><a href="about.html">About</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="${DB.site.github}" target="_blank">GitHub</a></li>
              <li><a href="${DB.site.youtube}" target="_blank">YouTube</a></li>
              <li><a href="${DB.site.instagram}" target="_blank">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Lafda Code. Made with ❤️</span>
          <div class="footer-socials">
            <a href="${DB.site.github}" target="_blank">GitHub</a>
            <a href="${DB.site.youtube}" target="_blank">YouTube</a>
            <a href="${DB.site.instagram}" target="_blank">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectNavbar();
  injectFooter();
  initNavbar();
  initScrollTop();
});
