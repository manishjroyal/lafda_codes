/* ============================================================
   LAFDA CODE — project.js
   Reads ?slug=xxx from URL, finds project in DB, renders page.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const slug   = params.get('slug');
  const root   = document.getElementById('projectRoot');

  // ── 404 ────────────────────────────────────────────────
  if (!slug) { renderNotFound(root); return; }
  const project = getProjectBySlug(slug);
  if (!project) { renderNotFound(root); return; }

  // ── Update <title> & meta dynamically ─────────────────
  document.title = `${project.title} — Lafda Code`;
  document.querySelector('meta[name="description"]')
    ?.setAttribute('content', project.description);

  // ── Render ─────────────────────────────────────────────
  renderProjectPage(root, project);
});

// ──────────────────────────────────────────────────────────
//  Main render function
// ──────────────────────────────────────────────────────────
function renderProjectPage(root, p) {
  const catLabel  = p.category === 'python' ? 'Python' : 'Web Development';
  const catHref   = p.category === 'python' ? 'python.html' : 'web.html';
  const catEmoji  = p.category === 'python' ? '🐍' : '🌐';
  const diffClass = p.difficulty.toLowerCase();

  // Banner
  const bannerHtml = p.banner
    ? `<img class="project-banner-img" src="${p.banner}"
          alt="${p.title}"
          onerror="this.outerHTML='<div class=\\'project-banner-placeholder\\'>${catEmoji}</div>'">`
    : `<div class="project-banner-placeholder">${catEmoji}</div>`;

  // Tags
  const tagsHtml = (p.tags || []).map(t =>
    `<span class="badge badge-tag">${t}</span>`
  ).join('');

  // Required skills
  const skillsHtml = (p.requiredSkills || []).map(s =>
    `<span class="badge badge-lang">${s}</span>`
  ).join('');

  // Features list
  const featuresHtml = (p.features || []).map(f =>
    `<li>${f}</li>`
  ).join('');

  // Links (only show if they have a real value)
  const linkItems = [
    { href: p.download, icon: '⬇', label: 'Download Source Code', cls: 'btn-primary' },
    { href: p.github,   icon: '⬡', label: 'View on GitHub',       cls: 'btn-ghost' },
    { href: p.demo,     icon: '▶', label: 'Live Demo',             cls: 'btn-ghost' },
    { href: p.youtube,  icon: '▶', label: 'YouTube Tutorial',      cls: 'btn-ghost' },
  ].filter(l => l.href && l.href !== '#' && l.href !== '');

  const linksHtml = linkItems.map(l =>
    `<a href="${l.href}" target="_blank" rel="noopener" class="btn ${l.cls}">${l.icon} ${l.label}</a>`
  ).join('');

  // Related projects (same category, different slug, max 3)
  const allInCat  = p.category === 'python' ? DB.python : DB.web;
  const related   = allInCat.filter(r => r.slug !== p.slug).slice(0, 3);
  const relatedHtml = related.length
    ? `<section class="section" style="border-top:1px solid var(--border);padding-top:56px;">
        <div class="container">
          <h2 style="font-size:1.5rem;margin-bottom:28px;">More ${catLabel} Projects</h2>
          <div class="projects-grid" id="relatedGrid"></div>
        </div>
      </section>`
    : '';

  root.innerHTML = `
    <!-- Page Header / Breadcrumb -->
    <div class="page-header">
      <div class="container">
        <nav class="breadcrumb">
          <a href="index.html">Home</a>
          <span class="sep">/</span>
          <a href="${catHref}">${catLabel}</a>
          <span class="sep">/</span>
          <span>${p.title}</span>
        </nav>
      </div>
    </div>

    <!-- Main content -->
    <div class="container">
      <div class="project-layout">

        <!-- LEFT COLUMN -->
        <div class="project-main">
          ${bannerHtml}

          <!-- Title & meta -->
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
            <span class="badge badge-${diffClass}">${p.difficulty}</span>
            <span class="badge badge-lang">${catEmoji} ${catLabel}</span>
            ${p.estimatedTime ? `<span class="badge" style="background:rgba(255,255,255,0.06);color:var(--text-muted);border:1px solid var(--border);">⏱ ${p.estimatedTime}</span>` : ''}
          </div>

          <h1 class="project-title">${p.title}</h1>
          <p class="project-desc">${p.longDescription || p.description}</p>

          <div class="project-tags">${tagsHtml}</div>

          <!-- Features -->
          ${p.features?.length ? `
          <div class="info-block">
            <h4>✨ Features</h4>
            <ul class="features-list">${featuresHtml}</ul>
          </div>` : ''}

          <!-- Required Skills -->
          ${p.requiredSkills?.length ? `
          <div class="info-block">
            <h4>🎯 Required Skills</h4>
            <div class="skills-list">${skillsHtml}</div>
          </div>` : ''}

          <!-- ── Code Section ───────────────────────────── -->
          <div class="code-section">
            <h2 class="code-section-title">📄 Source Code</h2>
            <div id="codeViewer"></div>
          </div>
        </div>

        <!-- RIGHT SIDEBAR -->
        <aside class="project-sidebar">

          <!-- Quick Info -->
          <div class="info-block" style="position:sticky;top:84px;">
            <h4>📋 Project Info</h4>
            <div class="info-row">
              <span class="label">Difficulty</span>
              <span class="val"><span class="badge badge-${diffClass}">${p.difficulty}</span></span>
            </div>
            ${p.estimatedTime ? `
            <div class="info-row">
              <span class="label">Est. Time</span>
              <span class="val">${p.estimatedTime}</span>
            </div>` : ''}
            <div class="info-row">
              <span class="label">Category</span>
              <span class="val">${catLabel}</span>
            </div>
            <div class="info-row">
              <span class="label">Language</span>
              <span class="val">${p.category === 'python' ? 'Python 3' : 'HTML / CSS / JS'}</span>
            </div>

            <!-- Action Links -->
            <div class="project-links" style="margin-top:20px;">
              ${linksHtml || '<p style="color:var(--text-muted);font-size:.85rem;">Links coming soon.</p>'}
            </div>
          </div>

        </aside>
      </div>
    </div>

    <!-- Related Projects -->
    ${relatedHtml}
  `;

  // ── Render code viewer ───────────────────────────────
  if (p.code?.files) {
    if (p.code.type === 'web') {
      // Multi-tab: HTML / CSS / JavaScript
      renderCodeTabs('codeViewer', p.code.files);
    } else {
      // Python: single file
      const fileName = Object.keys(p.code.files)[0];
      const code     = p.code.files[fileName];
      renderCodeTabs('codeViewer', p.code.files);
    }
  } else {
    document.getElementById('codeViewer').innerHTML =
      `<div class="info-block" style="color:var(--text-muted);text-align:center;padding:40px;">
         Source code coming soon.
       </div>`;
  }

  // ── Render related projects ──────────────────────────
  if (related.length) {
    renderProjectGrid('relatedGrid', related);
  }
}

// ──────────────────────────────────────────────────────────
//  404 state
// ──────────────────────────────────────────────────────────
function renderNotFound(root) {
  root.innerHTML = `
    <div class="container" style="text-align:center;padding:120px 20px;">
      <div style="font-size:4rem;margin-bottom:20px;">🔍</div>
      <h1 style="font-size:2rem;margin-bottom:12px;">Project Not Found</h1>
      <p style="color:var(--text-muted);margin-bottom:32px;">
        The project you're looking for doesn't exist or may have been moved.
      </p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="index.html" class="btn btn-primary">← Go Home</a>
        <a href="search.html" class="btn btn-outline">Search Projects</a>
      </div>
    </div>
  `;
}
