/**
 * STUDY WITH ANKIT - SINGLE PAGE APPLICATION (SPA) CONTROLLER
 * Domain: csnotes.ankitlamichhane.com.np
 * 
 * Handles SPA client-side routing, view switching, dynamic chapter rendering,
 * notes reading engine, TOC auto-generation, search modal, dark mode, 
 * 1-click code copying, and interactive reading time calculator.
 * Supports Class 6, Class 7, Class 8, Class 9, and Class 10.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initSearch();
  initScrollProgress();
  initBackToTop();
  
  // SPA Router listener
  window.addEventListener('hashchange', handleRoute);
  handleRoute(); // Initial page load route handler
});

/* --------------------------------------------------------------------------
   1. Theme Toggle (Light/Dark Mode)
   -------------------------------------------------------------------------- */
function initTheme() {
  const savedTheme = localStorage.getItem('study_with_ankit_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('study_with_ankit_theme', newTheme);
      updateThemeIcons();
    });
  });

  updateThemeIcons();
}

function updateThemeIcons() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  
  themeToggleBtns.forEach(btn => {
    btn.innerHTML = isDark 
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  });
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const mobileOverlay = document.querySelector('.mobile-nav-overlay');
  const mobileMenu = document.querySelector('.mobile-nav-menu');

  if (!hamburgerBtn || !mobileMenu) return;

  function closeMenu() {
    mobileMenu.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.remove('open');
  }

  hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    if (mobileOverlay) mobileOverlay.classList.toggle('open');
  });

  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);

  const mobileNavLinks = mobileMenu.querySelectorAll('.nav-link');
  mobileNavLinks.forEach(link => link.addEventListener('click', closeMenu));
}

/* --------------------------------------------------------------------------
   3. SPA Client-Side Router
   -------------------------------------------------------------------------- */
let pdfScrollHandler = null;

function setActiveNavLink(targetHash) {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === targetHash) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function handleRoute() {
  const hash = window.location.hash || '#home';
  const [route, queryString] = hash.split('?');

  // Clean up previous PDF reader scroll sync if leaving reader
  if (pdfScrollHandler) {
    window.removeEventListener('scroll', pdfScrollHandler);
    pdfScrollHandler = null;
  }
  cleanupEmbeddedPdfViewer();

  // Hide all SPA views
  const views = document.querySelectorAll('.spa-view');
  views.forEach(v => v.classList.remove('active-view'));

  setActiveNavLink(route === '' ? '#home' : route);

  // Scroll to top on view change
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Scoped body classes: Home stays 100% untouched; Class & Reader get clean PDF workspace
  if (route === '#home' || route === '') {
    document.body.classList.remove('has-page-bg', 'is-class-view', 'is-reader-view', 'is-reader-fullscreen');
    document.title = 'Study with Ankit | Computer Science Notes Library (Class 6 - 10)';
    showView('view-home');
  } else if (route === '#class-6' || route === '#class-7' || route === '#class-8' || route === '#class-9' || route === '#class-10') {
    document.body.classList.remove('has-page-bg', 'is-reader-view', 'is-reader-fullscreen');
    document.body.classList.add('is-class-view');
    const classNum = route.replace('#class-', '');
    document.title = `Class ${classNum} Computer Science | Study with Ankit`;
    showView(`view-class-${classNum}`);
    renderClassChapters(`class${classNum}`, `class-${classNum}-container`);
  } else if (route === '#about') {
    document.body.classList.remove('has-page-bg', 'is-class-view', 'is-reader-view', 'is-reader-fullscreen');
    document.title = 'About | Study with Ankit';
    showView('view-about');
  } else if (route === '#notes') {
    document.body.classList.remove('has-page-bg', 'is-class-view');
    document.body.classList.add('is-reader-view');
    showView('view-notes');
    const params = new URLSearchParams(queryString);
    const noteId = params.get('id');
    const topicIdx = params.has('topic') ? parseInt(params.get('topic'), 10) : null;
    renderNotesReader(noteId, Number.isNaN(topicIdx) ? null : topicIdx);
  } else {
    document.body.classList.remove('has-page-bg', 'is-class-view', 'is-reader-view', 'is-reader-fullscreen');
    document.title = 'Study with Ankit | Computer Science Notes Library (Class 6 - 10)';
    showView('view-home');
  }
}

function showView(viewId) {
  const targetView = document.getElementById(viewId);
  if (targetView) targetView.classList.add('active-view');
}

/* --------------------------------------------------------------------------
   4. Class Chapters Listing Renderer (Clean Academic Interface)
   -------------------------------------------------------------------------- */
function renderClassChapters(classKey, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !notesData[classKey]) return;

  const className = classKey === 'class6' ? 'Class 6' : classKey === 'class7' ? 'Class 7' : classKey === 'class8' ? 'Class 8' : classKey === 'class9' ? 'Class 9' : 'Class 10';
  const chapters = notesData[classKey].computerScience || [];
  let html = '';

  if (chapters.length === 0) {
    html = `
      <div style="background: var(--surface); border: 1px dashed var(--border); border-radius: var(--radius-lg); padding: 3.5rem 1.5rem; text-align: center; color: var(--text-muted);">
        <p style="font-size: 1.15rem; font-weight: 700; color: var(--text);">Notes for this class will be added soon.</p>
        <p style="font-size: 0.92rem; margin-top: 0.4rem;">Check back later or explore Class 8 for full chapters with solved exercises.</p>
        <a href="#class-8" class="hero-btn primary-hero-btn" style="margin-top: 1.25rem; display: inline-flex;">Explore Class 8 Notes &rarr;</a>
      </div>
    `;
  } else {
    const docIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
    const bookIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
    const searchIcon = `<svg class="class-filter-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;

    html += `
      <div class="class-academic-toolbar">
        <div class="class-meta-pills">
          <span class="class-meta-pill">${bookIcon} ${className} &bull; Computer Science</span>
          <span class="class-meta-pill class-meta-count">${chapters.length} Chapters</span>
        </div>
        <div class="class-filter-wrap">
          ${searchIcon}
          <input type="text" class="class-filter-input" placeholder="Filter ${className} chapters..." aria-label="Filter ${className} chapters" oninput="filterClassChapters(this)">
        </div>
      </div>
      <div class="chapters-grid">
    `;

    chapters.forEach(chapter => {
      const dateFormatted = formatDate(chapter.updated);
      const estReadTime = calculateReadTime(chapter);
      const searchText = `chapter ${chapter.chapterNumber} ${chapter.title} ${chapter.summary || ''}`.toLowerCase().replace(/"/g, '&quot;');

      html += `
        <a href="#notes?id=${chapter.id}" class="chapter-card" data-filter-text="${searchText}">
          <div>
            <div class="chapter-card-top">
              <span class="chapter-num-badge">${docIcon} Chapter ${chapter.chapterNumber}</span>
              <span class="reading-time-tag">${estReadTime} min read</span>
            </div>
            <h3 class="chapter-title">${chapter.title}</h3>
            <p class="class-card-desc">${chapter.summary || 'Open chapter textbook document and exercise solutions.'}</p>
          </div>
          <div class="chapter-card-footer">
            <span class="chapter-date">Updated: ${dateFormatted}</span>
            <span class="chapter-read-btn">Open Document &rarr;</span>
          </div>
        </a>
      `;
    });

    html += `</div>`;
  }

  container.innerHTML = html;
}

function filterClassChapters(input) {
  const q = (input.value || '').trim().toLowerCase();
  const grid = input.closest('.class-academic-toolbar').nextElementSibling;
  if (!grid) return;
  const cards = grid.querySelectorAll('.chapter-card');
  cards.forEach(card => {
    const hay = card.getAttribute('data-filter-text') || '';
    card.style.display = (!q || hay.includes(q)) ? '' : 'none';
  });
}

/* --------------------------------------------------------------------------
   5. PDF-Style Dynamic Notes Reader Engine
   -------------------------------------------------------------------------- */
const pdfReaderState = {
  zoom: 1,
  fitWidth: false,
  currentPage: 1,
  totalPages: 1,
  topicSlugs: [],
  hasEmbeddedPdf: false,
  sidebarCollapsed: window.innerWidth <= 1024
};

const embeddedPdfState = {
  pdfDoc: null,
  title: 'Chapter PDF',
  src: '',
  encodedSrc: '',
  downloadName: 'document.pdf',
  currentPage: 1,
  totalPages: 1,
  zoom: 1,
  fitWidth: true,
  renderToken: 0,
  lastContainerWidth: 0,
  resizeTimer: null,
  resizeObserver: null,
  pageObserver: null,
  scrollHandler: null,
  pageProxies: []
};

let pdfJsLoadPromise = null;
const PDFJS_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_WORKER_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

function renderNotesReader(noteId, targetTopicIdx = null) {
  const readerArea = document.getElementById('notes-reader-area');
  if (!readerArea) return;

  if (!noteId) {
    readerArea.innerHTML = `<div class="pdf-stage"><div class="pdf-doc-page"><div class="callout callout-remember"><h3>Note Not Found</h3><p>No note ID specified in URL.</p></div></div></div>`;
    return;
  }

  const found = findChapterById(noteId);
  if (!found) {
    readerArea.innerHTML = `
      <div class="pdf-stage">
        <div class="pdf-doc-page" style="text-align: center;">
          <h2>Note Not Found</h2>
          <p style="margin: 1rem 0; color: var(--pdf-muted);">The requested chapter notes (ID: "${escapeHtml(noteId)}") could not be located.</p>
          <a href="#home" class="pdf-tb-btn pdf-tb-btn-primary" style="display: inline-flex; padding: 0.5rem 1.25rem; height: auto;">&larr; Return to Home</a>
        </div>
      </div>
    `;
    return;
  }

  const { chapter, classKey, className, allChapters, chapterIndex } = found;
  const classHash = classKey === 'class6' ? 'class-6' : classKey === 'class7' ? 'class-7' : classKey === 'class8' ? 'class-8' : classKey === 'class9' ? 'class-9' : 'class-10';
  setActiveNavLink(`#${classHash}`);

  // Set Dynamic Page Title
  document.title = `Chapter ${chapter.chapterNumber} - ${chapter.title} | ${className} | Study with Ankit`;

  const readTime = calculateReadTime(chapter);
  const topics = chapter.topics || [];
  const hasEmbeddedPdf = Boolean(chapter.pdfDocument && chapter.pdfDocument.src);
  const hasEmbeddedPptx = Boolean(chapter.pptxDocument && chapter.pptxDocument.src);
  const topicSlugs = hasEmbeddedPptx
    ? ['pptx-learning-material', ...topics.map((t, idx) => `topic-${idx + 1}-${slugify(t.title)}`)]
    : topics.map((t, idx) => `topic-${idx + 1}-${slugify(t.title)}`);

  cleanupEmbeddedPdfViewer();
  pdfReaderState.hasEmbeddedPdf = hasEmbeddedPdf;
  pdfReaderState.topicSlugs = topicSlugs;
  if (hasEmbeddedPdf) {
    pdfReaderState.zoom = 1;
    pdfReaderState.fitWidth = true;
    pdfReaderState.totalPages = 1;
    pdfReaderState.currentPage = 1;
  } else if (hasEmbeddedPptx) {
    pdfReaderState.totalPages = Math.max(1, topicSlugs.length);
    pdfReaderState.currentPage = (targetTopicIdx !== null && targetTopicIdx >= 0 && targetTopicIdx < topics.length) ? targetTopicIdx + 2 : 1;
  } else {
    pdfReaderState.totalPages = Math.max(1, topics.length);
    pdfReaderState.currentPage = (targetTopicIdx !== null && targetTopicIdx >= 0 && targetTopicIdx < topics.length) ? targetTopicIdx + 1 : 1;
  }

  // Sidebar Icons
  const chevronIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
  const docSmallIcon = `<svg class="pdf-ch-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`;

  // Build Left Sidebar Chapter & Section Tree
  let sidebarChaptersHtml = '';
  allChapters.forEach(ch => {
    const isActiveCh = ch.id === chapter.id;
    const chTopics = ch.topics || [];
    let sectionsHtml = '';
    if (isActiveCh && hasEmbeddedPptx) {
      const isPptxActive = pdfReaderState.currentPage === 1;
      sectionsHtml += `
        <li>
          <a href="#pptx-learning-material" class="pdf-sec-link${isPptxActive ? ' active-section' : ''}" data-page-num="1" onclick="pdfGoToSection(event, 1)">
            Presentation Slides
          </a>
        </li>
      `;
    }
    chTopics.forEach((tp, idx) => {
      const slug = `topic-${idx + 1}-${slugify(tp.title)}`;
      if (isActiveCh) {
        if (hasEmbeddedPdf) {
          sectionsHtml += `
            <li>
              <a href="#${slug}" class="pdf-sec-link" onclick="pdfGoToTopicSlug(event, '${slug}')">
                ${tp.title}
              </a>
            </li>
          `;
        } else {
          const pageIdx = hasEmbeddedPptx ? idx + 2 : idx + 1;
          const isFirstActive = pageIdx === pdfReaderState.currentPage;
          sectionsHtml += `
            <li>
              <a href="#${slug}" class="pdf-sec-link${isFirstActive ? ' active-section' : ''}" data-page-num="${pageIdx}" onclick="pdfGoToSection(event, ${pageIdx})">
                ${tp.title}
              </a>
            </li>
          `;
        }
      } else {
        sectionsHtml += `
          <li>
            <a href="#notes?id=${ch.id}&topic=${idx}" class="pdf-sec-link">
              ${tp.title}
            </a>
          </li>
        `;
      }
    });

    sidebarChaptersHtml += `
      <div class="pdf-sidebar-chapter${isActiveCh ? ' expanded' : ''}" data-ch-id="${ch.id}">
        <div class="pdf-ch-row${isActiveCh ? ' active-chapter' : ''}">
          <button type="button" class="pdf-ch-toggle" aria-label="Expand Chapter ${ch.chapterNumber}" onclick="toggleSidebarChapter('${ch.id}')">
            ${chevronIcon}
          </button>
          <a href="#notes?id=${ch.id}" class="pdf-ch-link" onclick="closeMobileSidebarIfNeeded()">
            ${docSmallIcon}
            <span><strong>Ch. ${ch.chapterNumber}:</strong> ${ch.title}</span>
          </a>
        </div>
        ${chTopics.length > 0 ? `<ul class="pdf-ch-sections">${sectionsHtml}</ul>` : ''}
      </div>
    `;
  });

  const sidebarHtml = `
    <aside id="pdf-sidebar" class="pdf-sidebar" aria-label="Chapter Navigation">
      <div class="pdf-sidebar-header">
        <div class="pdf-sidebar-class-info">
          <span class="pdf-sidebar-class-label">${className} &bull; Computer Science</span>
          <div class="pdf-sidebar-subject">Textbook Chapters</div>
        </div>
        <button type="button" class="pdf-sidebar-close-btn" title="Collapse Sidebar" aria-label="Collapse Sidebar" onclick="togglePdfSidebar()">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
      </div>
      <div class="pdf-sidebar-scroll">
        ${sidebarChaptersHtml}
      </div>
    </aside>
    <div id="pdf-sidebar-backdrop" class="pdf-sidebar-backdrop" onclick="togglePdfSidebar()"></div>
  `;

  // Build PDF Document Toolbar (Section 6)
  const isFullscreen = document.body.classList.contains('is-reader-fullscreen');
  const zoomPct = Math.round(pdfReaderState.zoom * 100);

  const toolbarHtml = `
    <div id="pdf-toolbar" class="pdf-toolbar" role="toolbar" aria-label="Document Reader Controls">
      <div class="pdf-tb-group">
        <button type="button" id="pdf-sidebar-btn" class="pdf-tb-btn" title="Toggle Chapters Sidebar" onclick="togglePdfSidebar()">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
          <span>Chapters</span>
        </button>
        <span class="pdf-tb-doc-label" title="Chapter ${chapter.chapterNumber}: ${escapeHtml(chapter.title)}">${className} &bull; Ch. ${chapter.chapterNumber}</span>
      </div>

      <div class="pdf-tb-group">
        <button type="button" id="pdf-prev-page-btn" class="pdf-tb-btn" title="Previous Section / Page" onclick="pdfPrevPage()" ${pdfReaderState.currentPage <= 1 ? 'disabled' : ''}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="pdf-page-indicator">
          <span class="pdf-tb-hide-mobile">Page</span>
          <input type="number" id="pdf-page-input" class="pdf-page-input" min="1" max="${pdfReaderState.totalPages}" value="${pdfReaderState.currentPage}" aria-label="Current section page" onchange="pdfJumpFromInput(this)">
          <span id="pdf-total-pages">/ ${hasEmbeddedPdf ? '--' : pdfReaderState.totalPages}</span>
        </div>
        <button type="button" id="pdf-next-page-btn" class="pdf-tb-btn" title="Next Section / Page" onclick="pdfNextPage()" ${pdfReaderState.currentPage >= pdfReaderState.totalPages ? 'disabled' : ''}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>

        <div class="pdf-tb-divider pdf-tb-hide-mobile"></div>

        <button type="button" class="pdf-tb-btn" title="Zoom Out" aria-label="Zoom Out" onclick="pdfZoomOut()">&minus;</button>
        <span id="pdf-zoom-readout" class="pdf-zoom-readout">${zoomPct}%</span>
        <button type="button" class="pdf-tb-btn" title="Zoom In" aria-label="Zoom In" onclick="pdfZoomIn()">+</button>
        <button type="button" id="pdf-fit-width-btn" class="pdf-tb-btn pdf-tb-hide-mobile${pdfReaderState.fitWidth ? ' active-mode' : ''}" title="Fit to Width" onclick="pdfFitWidth()">Fit Width</button>
        <button type="button" id="pdf-fit-page-btn" class="pdf-tb-btn pdf-tb-hide-mobile${!pdfReaderState.fitWidth && zoomPct === 100 ? ' active-mode' : ''}" title="Fit to Page" onclick="pdfFitPage()">Fit Page</button>
      </div>

      <div class="pdf-tb-group">
        <button type="button" class="pdf-tb-btn pdf-tb-hide-mobile" title="Copy Shareable Link" onclick="copyCurrentNoteLink()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span>Link</span>
        </button>
        <button type="button" class="pdf-tb-btn pdf-tb-btn-primary" title="Print or Save as PDF" onclick="window.print()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
          <span>Print</span>
        </button>
        <button type="button" id="pdf-fullscreen-btn" class="pdf-tb-btn" title="Toggle Fullscreen Reading Mode" onclick="togglePdfFullscreen()">
          ${isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        </button>
      </div>
    </div>
  `;

  // Build Breadcrumb inside Document
  const breadcrumbHtml = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="#home">Home</a>
      <span class="breadcrumb-sep">/</span>
      <a href="#${classHash}">${className}</a>
      <span class="breadcrumb-sep">/</span>
      <span>Computer Science</span>
      <span class="breadcrumb-sep">/</span>
      <span>Chapter ${chapter.chapterNumber}</span>
    </nav>
  `;

  // Build Document Header
  const headerHtml = `
    <header class="pdf-doc-header">
      <div class="pdf-doc-kicker">
        <span class="pdf-doc-badge">${className} &bull; Chapter ${chapter.chapterNumber}</span>
        <div class="pdf-doc-meta">
          <span>${readTime} min read</span>
          <span>&bull;</span>
          <span>Updated: ${formatDate(chapter.updated)}</span>
        </div>
      </div>
      <h1 class="pdf-doc-title">${escapeHtml((chapter.pdfDocument && chapter.pdfDocument.heading) ? chapter.pdfDocument.heading : (chapter.pptxDocument && chapter.pptxDocument.heading) ? chapter.pptxDocument.heading : chapter.title)}</h1>
      ${chapter.author ? `<p class="pdf-doc-author">${chapter.author}</p>` : ''}
    </header>
  `;

  // Build Table of Contents & Preserved Chapter Content (or Embedded PDF / PPTX Viewer)
  let tocHtml = '';
  let topicsHtml = '';

  if (hasEmbeddedPptx) {
    const pptxSectionHeading = chapter.pptxDocument.sectionTitle || 'Embedded Presentation – Complete Learning Materials';
    topicsHtml = `<section id="pptx-learning-material" class="topic-section" data-page-num="1"><h2>${escapeHtml(pptxSectionHeading)}</h2>${buildEmbeddedPptxViewerHtml(chapter.pptxDocument)}</section>`;

    tocHtml = `
      <nav class="toc-box" aria-label="Table of Contents">
        <h2 class="toc-title">Table of Contents</h2>
        <ul class="toc-list">
          <li class="toc-item">
            <a href="#pptx-learning-material" onclick="pdfGoToSection(event, 1)"><strong>01.</strong> ${escapeHtml(pptxSectionHeading)}</a>
          </li>
    `;

    topics.forEach((topic, idx) => {
      const topicSlug = topicSlugs[idx + 1];
      const numStr = (idx + 2).toString().padStart(2, '0');

      tocHtml += `
        <li class="toc-item">
          <a href="#${topicSlug}" onclick="pdfGoToSection(event, ${idx + 2})"><strong>${numStr}.</strong> ${topic.title}</a>
        </li>
      `;

      topicsHtml += `
        <section id="${topicSlug}" class="topic-section" data-page-num="${idx + 2}">
          <h2>${topic.title}</h2>
          <div>${topic.content}</div>
        </section>
      `;
    });

    tocHtml += `</ul></nav>`;
  } else if (hasEmbeddedPdf) {
    const pdfSectionHeading = chapter.pdfDocument.sectionTitle || 'Embedded PDF – Complete Learning Materials';
    const pdfBlockHtml = chapter.pdfDocument.sectionTitle
      ? `<section id="pdf-learning-material" class="topic-section"><h2>${escapeHtml(pdfSectionHeading)}</h2>${buildEmbeddedPdfViewerHtml(chapter.pdfDocument)}</section>`
      : buildEmbeddedPdfViewerHtml(chapter.pdfDocument);

    topicsHtml = pdfBlockHtml;

    if (topics.length > 0) {
      tocHtml = `
        <nav class="toc-box" aria-label="Table of Contents">
          <h2 class="toc-title">Table of Contents</h2>
          <ul class="toc-list">
            <li class="toc-item">
              <a href="#pdf-learning-material" onclick="pdfGoToTopicSlug(event, 'pdf-learning-material')"><strong>01.</strong> ${escapeHtml(pdfSectionHeading)}</a>
            </li>
      `;

      topics.forEach((topic, idx) => {
        const topicSlug = topicSlugs[idx];
        const numStr = (idx + 2).toString().padStart(2, '0');

        tocHtml += `
          <li class="toc-item">
            <a href="#${topicSlug}" onclick="pdfGoToTopicSlug(event, '${topicSlug}')"><strong>${numStr}.</strong> ${topic.title}</a>
          </li>
        `;

        topicsHtml += `
          <section id="${topicSlug}" class="topic-section">
            <h2>${topic.title}</h2>
            <div>${topic.content}</div>
          </section>
        `;
      });

      tocHtml += `</ul></nav>`;
    }
  } else if (topics.length > 0) {
    tocHtml = `
      <nav class="toc-box" aria-label="Table of Contents">
        <h2 class="toc-title">Table of Contents</h2>
        <ul class="toc-list">
    `;

    topics.forEach((topic, idx) => {
      const topicSlug = topicSlugs[idx];
      const numStr = (idx + 1).toString().padStart(2, '0');

      tocHtml += `
        <li class="toc-item">
          <a href="#${topicSlug}" onclick="pdfGoToSection(event, ${idx + 1})"><strong>${numStr}.</strong> ${topic.title}</a>
        </li>
      `;

      topicsHtml += `
        <section id="${topicSlug}" class="topic-section" data-page-num="${idx + 1}">
          <h2>${topic.title}</h2>
          <div>${topic.content}</div>
        </section>
      `;
    });

    tocHtml += `</ul></nav>`;
  }

  // Prev / Next Chapter Navigation
  const prevCh = chapterIndex > 0 ? allChapters[chapterIndex - 1] : null;
  const nextCh = chapterIndex < allChapters.length - 1 ? allChapters[chapterIndex + 1] : null;

  const navFooterHtml = `
    <div class="pdf-doc-footer-nav">
      ${prevCh ? `
        <a href="#notes?id=${prevCh.id}" class="pdf-footer-nav-card">
          <div class="pdf-footer-nav-dir">&larr; Previous Chapter</div>
          <div class="pdf-footer-nav-title">Ch. ${prevCh.chapterNumber}: ${prevCh.title}</div>
        </a>
      ` : `<div></div>`}

      ${nextCh ? `
        <a href="#notes?id=${nextCh.id}" class="pdf-footer-nav-card" style="text-align: right;">
          <div class="pdf-footer-nav-dir">Next Chapter &rarr;</div>
          <div class="pdf-footer-nav-title">Ch. ${nextCh.chapterNumber}: ${nextCh.title}</div>
        </a>
      ` : `<div></div>`}
    </div>
  `;

  const collapsedClass = pdfReaderState.sidebarCollapsed ? ' sidebar-collapsed' : '';
  const fitWidthClass = pdfReaderState.fitWidth ? ' fit-width' : '';

  readerArea.innerHTML = `
    <div id="pdf-reader-shell" class="pdf-reader-shell${collapsedClass}">
      ${sidebarHtml}
      <div class="pdf-main-column">
        ${toolbarHtml}
        <div class="pdf-stage">
          <div id="pdf-doc-page" class="pdf-doc-page${fitWidthClass}" style="--pdf-zoom: ${pdfReaderState.zoom};">
            ${breadcrumbHtml}
            ${headerHtml}
            ${tocHtml}
            <article class="notes-body">${topicsHtml}</article>
            ${navFooterHtml}
          </div>
        </div>
      </div>
    </div>
  `;

  if (hasEmbeddedPptx) {
    initEmbeddedPptxViewer(chapter.pptxDocument);
    enhanceCodeBlocks(readerArea);
    enhanceEducationalLayouts(readerArea);
    initPdfScrollSync();
    if (targetTopicIdx !== null && targetTopicIdx >= 0 && targetTopicIdx < topics.length) {
      setTimeout(() => pdfGoToPage(targetTopicIdx + 2, false), 60);
    }
  } else if (hasEmbeddedPdf) {
    initEmbeddedPdfViewer(chapter.pdfDocument);
    if (topics.length > 0) {
      enhanceCodeBlocks(readerArea);
      enhanceEducationalLayouts(readerArea);
      if (targetTopicIdx !== null && targetTopicIdx >= 0 && targetTopicIdx < topics.length) {
        const slug = topicSlugs[targetTopicIdx];
        setTimeout(() => {
          const el = slug ? document.getElementById(slug) : null;
          if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }, 60);
      }
    }
  } else {
    // Enhancements: Add copy button to code blocks inside notes body
    enhanceCodeBlocks(readerArea);

    // Presentation Enhancement: Convert fragmented floating cards into standard structured tables
    enhanceEducationalLayouts(readerArea);

    // Sync page indicator and active sidebar section as user scrolls
    initPdfScrollSync();

    // If navigated with a target topic index (e.g. from another chapter in sidebar), scroll directly to it
    if (targetTopicIdx !== null && targetTopicIdx >= 0 && targetTopicIdx < topics.length) {
      setTimeout(() => pdfGoToPage(targetTopicIdx + 1, false), 60);
    }
  }
}

function togglePdfSidebar() {
  const shell = document.getElementById('pdf-reader-shell');
  if (!shell) return;
  shell.classList.toggle('sidebar-collapsed');
  pdfReaderState.sidebarCollapsed = shell.classList.contains('sidebar-collapsed');
  if (pdfReaderState.hasEmbeddedPdf && embeddedPdfState.fitWidth) {
    setTimeout(() => scheduleEmbeddedPdfResize(), 250);
  }
}

function closeMobileSidebarIfNeeded() {
  if (window.innerWidth <= 1024) {
    pdfReaderState.sidebarCollapsed = true;
    const shell = document.getElementById('pdf-reader-shell');
    if (shell) shell.classList.add('sidebar-collapsed');
  }
}

function toggleSidebarChapter(chId) {
  const item = document.querySelector(`.pdf-sidebar-chapter[data-ch-id="${chId}"]`);
  if (item) item.classList.toggle('expanded');
}

function pdfGoToSection(e, pageNum) {
  if (e) e.preventDefault();
  pdfGoToPage(pageNum, true);
  closeMobileSidebarIfNeeded();
}

function pdfGoToTopicSlug(e, slug) {
  if (e) e.preventDefault();
  const target = document.getElementById(slug);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  closeMobileSidebarIfNeeded();
}

function pdfGoToPage(pageNum, smooth = true) {
  if (pdfReaderState.hasEmbeddedPdf) {
    embeddedPdfGoToPage(pageNum, smooth);
    return;
  }
  const clamped = Math.max(1, Math.min(pdfReaderState.totalPages, pageNum));
  const slug = pdfReaderState.topicSlugs[clamped - 1];
  const target = slug ? document.getElementById(slug) : null;
  if (target) {
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  }
  updatePdfActivePage(clamped);
}

function pdfPrevPage() {
  if (pdfReaderState.hasEmbeddedPdf) {
    embeddedPdfPrevPage();
    return;
  }
  if (pdfReaderState.currentPage > 1) {
    pdfGoToPage(pdfReaderState.currentPage - 1, true);
  }
}

function pdfNextPage() {
  if (pdfReaderState.hasEmbeddedPdf) {
    embeddedPdfNextPage();
    return;
  }
  if (pdfReaderState.currentPage < pdfReaderState.totalPages) {
    pdfGoToPage(pdfReaderState.currentPage + 1, true);
  }
}

function pdfJumpFromInput(input) {
  if (pdfReaderState.hasEmbeddedPdf) {
    embeddedPdfJumpFromInput(input);
    return;
  }
  const val = parseInt(input.value, 10);
  if (!Number.isNaN(val)) {
    pdfGoToPage(val, true);
  } else {
    input.value = pdfReaderState.currentPage;
  }
}

function updatePdfActivePage(pageNum) {
  pdfReaderState.currentPage = pageNum;
  const pageInput = document.getElementById('pdf-page-input');
  if (pageInput && document.activeElement !== pageInput) {
    pageInput.value = pageNum;
  }
  const prevBtn = document.getElementById('pdf-prev-page-btn');
  const nextBtn = document.getElementById('pdf-next-page-btn');
  if (prevBtn) prevBtn.disabled = pageNum <= 1;
  if (nextBtn) nextBtn.disabled = pageNum >= pdfReaderState.totalPages;

  const secLinks = document.querySelectorAll('.pdf-sidebar-chapter .pdf-sec-link[data-page-num]');
  secLinks.forEach(link => {
    const p = parseInt(link.getAttribute('data-page-num'), 10);
    if (p === pageNum) link.classList.add('active-section');
    else link.classList.remove('active-section');
  });
}

function initPdfScrollSync() {
  if (pdfScrollHandler) {
    window.removeEventListener('scroll', pdfScrollHandler);
  }
  pdfScrollHandler = () => {
    const sections = document.querySelectorAll('.topic-section[data-page-num]');
    if (!sections.length) return;
    const offset = document.body.classList.contains('is-reader-fullscreen') ? 95 : 150;
    let activePage = 1;
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset) {
        activePage = parseInt(sec.getAttribute('data-page-num'), 10) || 1;
      }
    });
    if (activePage !== pdfReaderState.currentPage) {
      updatePdfActivePage(activePage);
    }
  };
  window.addEventListener('scroll', pdfScrollHandler, { passive: true });
}

function applyPdfZoom() {
  const docPage = document.getElementById('pdf-doc-page');
  const readout = document.getElementById('pdf-zoom-readout');
  const fitWidthBtn = document.getElementById('pdf-fit-width-btn');
  const fitPageBtn = document.getElementById('pdf-fit-page-btn');
  const pct = Math.round(pdfReaderState.zoom * 100);

  if (docPage) {
    docPage.style.setProperty('--pdf-zoom', pdfReaderState.zoom.toFixed(2));
    if (pdfReaderState.fitWidth) docPage.classList.add('fit-width');
    else docPage.classList.remove('fit-width');
  }
  if (readout) readout.textContent = `${pct}%`;
  if (fitWidthBtn) fitWidthBtn.classList.toggle('active-mode', pdfReaderState.fitWidth);
  if (fitPageBtn) fitPageBtn.classList.toggle('active-mode', !pdfReaderState.fitWidth && pct === 100);
}

function pdfZoomIn() {
  if (pdfReaderState.hasEmbeddedPdf) {
    embeddedPdfZoomIn();
    return;
  }
  pdfReaderState.fitWidth = false;
  pdfReaderState.zoom = Math.min(1.5, Math.round((pdfReaderState.zoom + 0.1) * 10) / 10);
  applyPdfZoom();
}

function pdfZoomOut() {
  if (pdfReaderState.hasEmbeddedPdf) {
    embeddedPdfZoomOut();
    return;
  }
  pdfReaderState.fitWidth = false;
  pdfReaderState.zoom = Math.max(0.7, Math.round((pdfReaderState.zoom - 0.1) * 10) / 10);
  applyPdfZoom();
}

function pdfFitWidth() {
  if (pdfReaderState.hasEmbeddedPdf) {
    embeddedPdfFitWidth();
    return;
  }
  pdfReaderState.fitWidth = true;
  pdfReaderState.zoom = 1;
  applyPdfZoom();
}

function pdfFitPage() {
  if (pdfReaderState.hasEmbeddedPdf) {
    embeddedPdfFitWidth();
    return;
  }
  pdfReaderState.fitWidth = false;
  pdfReaderState.zoom = 1;
  applyPdfZoom();
}

function togglePdfFullscreen() {
  const active = document.body.classList.toggle('is-reader-fullscreen');
  const btn = document.getElementById('pdf-fullscreen-btn');
  if (btn) btn.textContent = active ? 'Exit Fullscreen' : 'Fullscreen';
  if (pdfReaderState.hasEmbeddedPdf && embeddedPdfState.fitWidth) {
    setTimeout(() => scheduleEmbeddedPdfResize(), 120);
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('is-reader-fullscreen')) {
    const searchModal = document.getElementById('search-modal');
    if (!searchModal || !searchModal.classList.contains('open')) {
      togglePdfFullscreen();
    }
  }
});

/* --------------------------------------------------------------------------
   5b. Embedded PDF Viewer Engine (PDF.js with Native Frame Fallback)
   -------------------------------------------------------------------------- */
function buildEmbeddedPdfViewerHtml(pdfDoc) {
  const encodedSrc = encodeURI(pdfDoc.src);
  const downloadName = escapeHtml(pdfDoc.downloadName || pdfDoc.src.split('/').pop() || 'chapter.pdf');

  return `
    <section class="embedded-pdf-viewer" id="embedded-pdf-viewer" aria-label="PDF Document Viewer">
      <div class="embedded-pdf-toolbar" role="toolbar" aria-label="PDF Viewer Controls">
        <div class="embedded-pdf-controls-group">
          <button type="button" class="embedded-pdf-btn" id="embedded-pdf-prev" onclick="embeddedPdfPrevPage()" disabled title="Previous Page" aria-label="Previous Page">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            <span class="embedded-pdf-btn-label">Prev</span>
          </button>
          <div class="embedded-pdf-page-box">
            <span>Page</span>
            <input type="number" id="embedded-pdf-page-input" class="embedded-pdf-page-input" min="1" max="1" value="1" aria-label="Go to PDF page" onchange="embeddedPdfJumpFromInput(this)">
            <span id="embedded-pdf-page-total">/ --</span>
          </div>
          <button type="button" class="embedded-pdf-btn" id="embedded-pdf-next" onclick="embeddedPdfNextPage()" disabled title="Next Page" aria-label="Next Page">
            <span class="embedded-pdf-btn-label">Next</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        <div class="embedded-pdf-controls-group">
          <button type="button" class="embedded-pdf-btn" id="embedded-pdf-zoom-out" onclick="embeddedPdfZoomOut()" title="Zoom Out" aria-label="Zoom Out">&minus;</button>
          <span id="embedded-pdf-zoom-label" class="embedded-pdf-zoom-label">100%</span>
          <button type="button" class="embedded-pdf-btn" id="embedded-pdf-zoom-in" onclick="embeddedPdfZoomIn()" title="Zoom In" aria-label="Zoom In">+</button>
          <button type="button" class="embedded-pdf-btn active-mode" id="embedded-pdf-fit-btn" onclick="embeddedPdfFitWidth()" title="Fit PDF to Viewer Width">Fit Width</button>
        </div>

        <div class="embedded-pdf-controls-group embedded-pdf-actions-group">
          <a href="${encodedSrc}" target="_blank" rel="noopener noreferrer" class="embedded-pdf-btn embedded-pdf-link-btn" title="Open PDF in New Browser Tab">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            <span>Open in New Tab</span>
          </a>
          <a href="${encodedSrc}" download="${downloadName}" class="embedded-pdf-btn embedded-pdf-download-btn" title="Download PDF">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      <div id="embedded-pdf-viewport" class="embedded-pdf-viewport" tabindex="0" aria-label="Scrollable PDF Document">
        <div id="embedded-pdf-status" class="embedded-pdf-status">Loading PDF pages...</div>
        <div id="embedded-pdf-pages" class="embedded-pdf-pages"></div>
      </div>
    </section>
  `;
}

function cleanupEmbeddedPdfViewer() {
  embeddedPdfState.renderToken += 1;
  if (embeddedPdfState.resizeTimer) {
    clearTimeout(embeddedPdfState.resizeTimer);
    embeddedPdfState.resizeTimer = null;
  }
  if (embeddedPdfState.resizeObserver) {
    embeddedPdfState.resizeObserver.disconnect();
    embeddedPdfState.resizeObserver = null;
  }
  if (embeddedPdfState.pageObserver) {
    embeddedPdfState.pageObserver.disconnect();
    embeddedPdfState.pageObserver = null;
  }
  if (embeddedPdfState.scrollHandler) {
    const vp = document.getElementById('embedded-pdf-viewport');
    if (vp) vp.removeEventListener('scroll', embeddedPdfState.scrollHandler);
    embeddedPdfState.scrollHandler = null;
  }
  if (embeddedPdfState.pdfDoc && typeof embeddedPdfState.pdfDoc.destroy === 'function') {
    try { embeddedPdfState.pdfDoc.destroy(); } catch (e) { /* ignore cleanup error */ }
  }
  embeddedPdfState.pdfDoc = null;
  embeddedPdfState.pageProxies = [];
  embeddedPdfState.currentPage = 1;
  embeddedPdfState.totalPages = 1;
  embeddedPdfState.zoom = 1;
  embeddedPdfState.fitWidth = true;
  embeddedPdfState.lastContainerWidth = 0;
  pdfReaderState.hasEmbeddedPdf = false;
}

function loadPdfJsLibrary() {
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
    return Promise.resolve(window.pdfjsLib);
  }
  if (pdfJsLoadPromise) return pdfJsLoadPromise;

  pdfJsLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = PDFJS_CDN_URL;
    script.async = true;

    const timeoutId = setTimeout(() => {
      pdfJsLoadPromise = null;
      reject(new Error('PDF.js load timed out'));
    }, 8000);

    script.onload = () => {
      clearTimeout(timeoutId);
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
        resolve(window.pdfjsLib);
      } else {
        pdfJsLoadPromise = null;
        reject(new Error('PDF.js library unavailable'));
      }
    };

    script.onerror = () => {
      clearTimeout(timeoutId);
      pdfJsLoadPromise = null;
      reject(new Error('Failed to load PDF.js script'));
    };

    document.head.appendChild(script);
  });

  return pdfJsLoadPromise;
}

function initEmbeddedPdfViewer(pdfDoc) {
  const viewport = document.getElementById('embedded-pdf-viewport');
  if (!viewport) return;

  embeddedPdfState.title = pdfDoc.heading || 'Chapter PDF';
  embeddedPdfState.src = pdfDoc.src;
  embeddedPdfState.encodedSrc = encodeURI(pdfDoc.src);
  embeddedPdfState.downloadName = pdfDoc.downloadName || pdfDoc.src.split('/').pop() || 'chapter.pdf';
  embeddedPdfState.currentPage = 1;
  embeddedPdfState.zoom = 1;
  embeddedPdfState.fitWidth = true;
  embeddedPdfState.lastContainerWidth = viewport.clientWidth || 0;

  const token = ++embeddedPdfState.renderToken;
  syncEmbeddedPdfControlUI();

  loadPdfJsLibrary()
    .then((pdfjsLib) => {
      if (token !== embeddedPdfState.renderToken) return null;
      return pdfjsLib.getDocument(embeddedPdfState.encodedSrc).promise;
    })
    .then((pdf) => {
      if (!pdf || token !== embeddedPdfState.renderToken) return null;
      embeddedPdfState.pdfDoc = pdf;
      embeddedPdfState.totalPages = pdf.numPages;
      pdfReaderState.totalPages = pdf.numPages;

      const pagePromises = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        pagePromises.push(pdf.getPage(i));
      }
      return Promise.all(pagePromises);
    })
    .then((pages) => {
      if (!pages || token !== embeddedPdfState.renderToken) return;
      embeddedPdfState.pageProxies = pages;
      setupEmbeddedPdfObservers();
      syncEmbeddedPdfControlUI();
      return renderAllEmbeddedPdfPages(token, 1);
    })
    .catch(() => {
      if (token !== embeddedPdfState.renderToken) return;
      renderEmbeddedPdfFallback();
    });
}

function setupEmbeddedPdfObservers() {
  const viewport = document.getElementById('embedded-pdf-viewport');
  if (!viewport) return;

  if (embeddedPdfState.scrollHandler) {
    viewport.removeEventListener('scroll', embeddedPdfState.scrollHandler);
  }
  embeddedPdfState.scrollHandler = () => {
    const wraps = viewport.querySelectorAll('.embedded-pdf-page-wrap[data-pdf-page]');
    if (!wraps.length) return;
    const vpRect = viewport.getBoundingClientRect();
    const threshold = vpRect.top + Math.min(140, vpRect.height * 0.35);
    let active = 1;
    wraps.forEach(wrap => {
      if (wrap.getBoundingClientRect().top <= threshold) {
        active = parseInt(wrap.getAttribute('data-pdf-page'), 10) || 1;
      }
    });
    if (active !== embeddedPdfState.currentPage) {
      embeddedPdfState.currentPage = active;
      pdfReaderState.currentPage = active;
      syncEmbeddedPdfControlUI();
    }
  };
  viewport.addEventListener('scroll', embeddedPdfState.scrollHandler, { passive: true });

  if (typeof ResizeObserver !== 'undefined') {
    if (embeddedPdfState.resizeObserver) embeddedPdfState.resizeObserver.disconnect();
    embeddedPdfState.resizeObserver = new ResizeObserver((entries) => {
      if (!embeddedPdfState.fitWidth || !embeddedPdfState.pageProxies.length) return;
      const entry = entries[0];
      const newWidth = Math.round(entry.contentRect.width);
      if (newWidth > 0 && Math.abs(newWidth - embeddedPdfState.lastContainerWidth) > 12) {
        embeddedPdfState.lastContainerWidth = newWidth;
        scheduleEmbeddedPdfResize();
      }
    });
    embeddedPdfState.resizeObserver.observe(viewport);
  }
}

function scheduleEmbeddedPdfResize() {
  if (embeddedPdfState.resizeTimer) clearTimeout(embeddedPdfState.resizeTimer);
  embeddedPdfState.resizeTimer = setTimeout(() => {
    if (!embeddedPdfState.pageProxies.length) return;
    const token = ++embeddedPdfState.renderToken;
    renderAllEmbeddedPdfPages(token, embeddedPdfState.currentPage);
  }, 180);
}

async function renderAllEmbeddedPdfPages(token, preservePage = 1) {
  const viewport = document.getElementById('embedded-pdf-viewport');
  const pagesEl = document.getElementById('embedded-pdf-pages');
  const statusEl = document.getElementById('embedded-pdf-status');
  if (!viewport || !pagesEl || !embeddedPdfState.pageProxies.length) return;

  const firstPage = embeddedPdfState.pageProxies[0];
  const baseVp = firstPage.getViewport({ scale: 1 });
  const padX = window.innerWidth <= 640 ? 20 : 36;
  const availableWidth = Math.max(260, viewport.clientWidth - padX);
  embeddedPdfState.lastContainerWidth = viewport.clientWidth;

  const fitScale = availableWidth / baseVp.width;
  const renderScale = Math.max(0.35, fitScale * embeddedPdfState.zoom);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (statusEl) {
    statusEl.textContent = `Rendering ${embeddedPdfState.totalPages} pages...`;
    statusEl.style.display = 'block';
  }

  // Create sized wrappers synchronously so full scroll height & page jumps work immediately
  pagesEl.innerHTML = '';
  const items = embeddedPdfState.pageProxies.map((page, index) => {
    const pageNum = index + 1;
    const vp = page.getViewport({ scale: renderScale });

    const wrap = document.createElement('div');
    wrap.className = 'embedded-pdf-page-wrap';
    wrap.id = `embedded-pdf-page-${pageNum}`;
    wrap.setAttribute('data-pdf-page', String(pageNum));

    const badge = document.createElement('div');
    badge.className = 'embedded-pdf-page-badge';
    badge.textContent = `Page ${pageNum} of ${embeddedPdfState.totalPages}`;

    const canvas = document.createElement('canvas');
    canvas.className = 'embedded-pdf-canvas';
    canvas.width = Math.max(1, Math.floor(vp.width * dpr));
    canvas.height = Math.max(1, Math.floor(vp.height * dpr));
    canvas.style.width = `${Math.floor(vp.width)}px`;
    canvas.style.height = `${Math.floor(vp.height)}px`;

    wrap.appendChild(canvas);
    wrap.appendChild(badge);
    pagesEl.appendChild(wrap);

    return { page, pageNum, vp, canvas };
  });

  if (preservePage > 1) {
    embeddedPdfGoToPage(preservePage, false);
  }

  if (embeddedPdfState.pageObserver) {
    embeddedPdfState.pageObserver.disconnect();
    embeddedPdfState.pageObserver = null;
  }

  const renderSinglePage = async (item) => {
    if (token !== embeddedPdfState.renderToken || item.rendered || item.rendering) return;
    item.rendering = true;
    const { page, vp, canvas } = item;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      item.rendering = false;
      return;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, vp.width, vp.height);

    try {
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      if (token === embeddedPdfState.renderToken) item.rendered = true;
    } catch (e) {
      // Ignore canceled render errors
    } finally {
      item.rendering = false;
    }
  };

  const renderQueue = [];
  let draining = false;
  const enqueuePage = (item, priority = false) => {
    if (!item || item.rendered || item.rendering || renderQueue.includes(item)) return;
    if (priority) renderQueue.unshift(item);
    else renderQueue.push(item);
    drainQueue();
  };

  const drainQueue = async () => {
    if (draining) return;
    draining = true;
    while (renderQueue.length > 0) {
      if (token !== embeddedPdfState.renderToken) {
        draining = false;
        return;
      }
      const nextItem = renderQueue.shift();
      await renderSinglePage(nextItem);
    }
    draining = false;
  };

  // Eagerly render target page and immediate neighbors
  const startIdx = Math.max(0, Math.min(items.length - 1, preservePage - 1));
  const eagerSet = [startIdx, startIdx + 1, startIdx - 1, startIdx + 2]
    .filter((idx, pos, arr) => idx >= 0 && idx < items.length && arr.indexOf(idx) === pos);

  for (const idx of eagerSet) {
    if (token !== embeddedPdfState.renderToken) return;
    await renderSinglePage(items[idx]);
  }

  if (token === embeddedPdfState.renderToken && statusEl) {
    statusEl.style.display = 'none';
  }

  if (typeof IntersectionObserver !== 'undefined') {
    const itemByWrap = new Map(items.map(it => [it.canvas.parentNode, it]));
    embeddedPdfState.pageObserver = new IntersectionObserver((entries) => {
      if (token !== embeddedPdfState.renderToken) return;
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const item = itemByWrap.get(entry.target);
          enqueuePage(item, true);
        }
      });
    }, {
      root: viewport,
      rootMargin: '700px 0px',
      threshold: 0.01
    });

    items.forEach(it => {
      if (!it.rendered && it.canvas.parentNode) {
        embeddedPdfState.pageObserver.observe(it.canvas.parentNode);
      }
    });
  } else {
    items.forEach(it => enqueuePage(it, false));
  }
}

function renderEmbeddedPdfFallback() {
  const viewport = document.getElementById('embedded-pdf-viewport');
  const pagesEl = document.getElementById('embedded-pdf-pages');
  const statusEl = document.getElementById('embedded-pdf-status');
  if (!viewport || !pagesEl) return;

  if (statusEl) statusEl.style.display = 'none';

  pagesEl.innerHTML = `
    <div class="embedded-pdf-fallback-wrap">
      <iframe
        src="${embeddedPdfState.encodedSrc}#view=FitH"
        class="embedded-pdf-fallback-frame"
        title="${escapeHtml(embeddedPdfState.title || 'Chapter PDF')}"
      ></iframe>
      <p class="embedded-pdf-fallback-note">
        If your device does not display the embedded PDF preview above, use
        <a href="${embeddedPdfState.encodedSrc}" target="_blank" rel="noopener noreferrer">Open in New Tab</a>
        or
        <a href="${embeddedPdfState.encodedSrc}" download="${escapeHtml(embeddedPdfState.downloadName)}">Download PDF</a>.
      </p>
    </div>
  `;
}

function syncEmbeddedPdfControlUI() {
  const cur = embeddedPdfState.currentPage;
  const total = embeddedPdfState.totalPages;
  const zoomPct = Math.round(embeddedPdfState.zoom * 100);

  // Embedded viewer controls
  const embInput = document.getElementById('embedded-pdf-page-input');
  const embTotal = document.getElementById('embedded-pdf-page-total');
  const embPrev = document.getElementById('embedded-pdf-prev');
  const embNext = document.getElementById('embedded-pdf-next');
  const embZoom = document.getElementById('embedded-pdf-zoom-label');
  const embFit = document.getElementById('embedded-pdf-fit-btn');

  if (embInput) {
    embInput.max = String(total);
    if (document.activeElement !== embInput) embInput.value = String(cur);
  }
  if (embTotal) embTotal.textContent = `/ ${total}`;
  if (embPrev) embPrev.disabled = cur <= 1;
  if (embNext) embNext.disabled = cur >= total;
  if (embZoom) embZoom.textContent = `${zoomPct}%`;
  if (embFit) embFit.classList.toggle('active-mode', embeddedPdfState.fitWidth);

  // Sync top reader toolbar controls too
  const topInput = document.getElementById('pdf-page-input');
  const topTotal = document.getElementById('pdf-total-pages');
  const topPrev = document.getElementById('pdf-prev-page-btn');
  const topNext = document.getElementById('pdf-next-page-btn');
  const topZoom = document.getElementById('pdf-zoom-readout');
  const topFitWidth = document.getElementById('pdf-fit-width-btn');
  const topFitPage = document.getElementById('pdf-fit-page-btn');

  if (topInput) {
    topInput.max = String(total);
    if (document.activeElement !== topInput) topInput.value = String(cur);
  }
  if (topTotal) topTotal.textContent = `/ ${total}`;
  if (topPrev) topPrev.disabled = cur <= 1;
  if (topNext) topNext.disabled = cur >= total;
  if (topZoom) topZoom.textContent = `${zoomPct}%`;
  if (topFitWidth) topFitWidth.classList.toggle('active-mode', embeddedPdfState.fitWidth);
  if (topFitPage) topFitPage.classList.toggle('active-mode', !embeddedPdfState.fitWidth && zoomPct === 100);
}

function embeddedPdfGoToPage(pageNum, smooth = true) {
  const clamped = Math.max(1, Math.min(embeddedPdfState.totalPages, pageNum));
  embeddedPdfState.currentPage = clamped;
  pdfReaderState.currentPage = clamped;
  syncEmbeddedPdfControlUI();

  const viewport = document.getElementById('embedded-pdf-viewport');
  const targetWrap = document.getElementById(`embedded-pdf-page-${clamped}`);
  if (viewport && targetWrap) {
    const topPos = Math.max(0, targetWrap.offsetTop - 14);
    viewport.scrollTo({ top: topPos, behavior: smooth ? 'smooth' : 'auto' });
  }
}

function embeddedPdfPrevPage() {
  if (embeddedPdfState.currentPage > 1) {
    embeddedPdfGoToPage(embeddedPdfState.currentPage - 1, true);
  }
}

function embeddedPdfNextPage() {
  if (embeddedPdfState.currentPage < embeddedPdfState.totalPages) {
    embeddedPdfGoToPage(embeddedPdfState.currentPage + 1, true);
  }
}

function embeddedPdfJumpFromInput(input) {
  const val = parseInt(input.value, 10);
  if (!Number.isNaN(val)) {
    embeddedPdfGoToPage(val, true);
  } else {
    input.value = String(embeddedPdfState.currentPage);
  }
}

function embeddedPdfZoomIn() {
  embeddedPdfState.fitWidth = false;
  embeddedPdfState.zoom = Math.min(2.2, Math.round((embeddedPdfState.zoom + 0.15) * 100) / 100);
  syncEmbeddedPdfControlUI();
  const token = ++embeddedPdfState.renderToken;
  renderAllEmbeddedPdfPages(token, embeddedPdfState.currentPage);
}

function embeddedPdfZoomOut() {
  embeddedPdfState.fitWidth = false;
  embeddedPdfState.zoom = Math.max(0.55, Math.round((embeddedPdfState.zoom - 0.15) * 100) / 100);
  syncEmbeddedPdfControlUI();
  const token = ++embeddedPdfState.renderToken;
  renderAllEmbeddedPdfPages(token, embeddedPdfState.currentPage);
}

function embeddedPdfFitWidth() {
  embeddedPdfState.fitWidth = true;
  embeddedPdfState.zoom = 1;
  syncEmbeddedPdfControlUI();
  const token = ++embeddedPdfState.renderToken;
  renderAllEmbeddedPdfPages(token, embeddedPdfState.currentPage);
}

/* --------------------------------------------------------------------------
   5c. Embedded PowerPoint Presentation Viewer (Microsoft Office Online Viewer)
   -------------------------------------------------------------------------- */
function resolvePublicPresentationUrl(relativeSrc, publicBaseUrl) {
  const encoded = encodeURI(relativeSrc);
  const isHttpsPublic =
    window.location.protocol === 'https:' &&
    window.location.hostname &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1';
  const base = isHttpsPublic
    ? window.location.href
    : (publicBaseUrl || 'https://csnotes.ankitlamichhane.com.np/');

  try {
    return new URL(encoded, base).href;
  } catch (e) {
    return encoded;
  }
}

function buildEmbeddedPptxViewerHtml(pptxDoc) {
  const encodedSrc = encodeURI(pptxDoc.src);
  const downloadName = escapeHtml(pptxDoc.downloadName || pptxDoc.src.split('/').pop() || 'presentation.pptx');
  const publicUrl = resolvePublicPresentationUrl(pptxDoc.src, pptxDoc.publicBaseUrl);
  const officeEmbedUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(publicUrl)}`;
  const officeViewUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(publicUrl)}`;

  return `
    <div class="embedded-pptx-viewer" id="embedded-pptx-viewer" aria-label="PowerPoint Presentation Viewer">
      <div class="embedded-pptx-topbar">
        <div class="embedded-pptx-meta">
          <span class="embedded-pptx-badge">PPTX Slides</span>
          <span class="embedded-pptx-subtitle">Use the slide controls below the deck to navigate slides or go full screen.</span>
        </div>
        <div class="embedded-pptx-top-actions">
          <button type="button" class="embedded-pdf-btn" onclick="toggleEmbeddedPptxFullscreen()" title="Fullscreen Presentation">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
            <span>Fullscreen</span>
          </button>
          <button type="button" class="embedded-pdf-btn" onclick="toggleEmbeddedPptxFallback()" title="Having trouble viewing the slides?">
            <span>Viewer Help</span>
          </button>
        </div>
      </div>

      <div id="embedded-pptx-stage" class="embedded-pptx-stage">
        <div id="embedded-pptx-loading" class="embedded-pptx-loading">Loading presentation viewer...</div>
        <iframe
          id="embedded-pptx-iframe"
          class="embedded-pptx-iframe"
          src="about:blank"
          title="${escapeHtml(pptxDoc.heading || 'PowerPoint Presentation')}"
          allowfullscreen
          webkitallowfullscreen
          mozallowfullscreen
          loading="lazy"
        ></iframe>
      </div>

      <div id="embedded-pptx-fallback" class="embedded-pptx-fallback" style="display: none;" role="alert">
        <p id="embedded-pptx-fallback-title"><strong>Online presentation viewer is currently unavailable.</strong></p>
        <p id="embedded-pptx-fallback-desc">Microsoft Office Online Viewer requires an active internet connection and the presentation file to be publicly accessible via HTTPS. Use <strong>Download Presentation</strong> or <strong>Open Presentation</strong> below.</p>
      </div>

      <div class="embedded-pptx-actions">
        <a href="${encodedSrc}" download="${downloadName}" class="embedded-pdf-btn embedded-pdf-download-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Download Presentation</span>
        </a>
        <a id="embedded-pptx-open-link" href="${escapeHtml(officeViewUrl)}" target="_blank" rel="noopener noreferrer" class="embedded-pdf-btn embedded-pdf-link-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          <span>Open Presentation in New Tab</span>
        </a>
      </div>
    </div>
  `;
}

function showEmbeddedPptxFallback(reasonText, relativeSrc) {
  const stage = document.getElementById('embedded-pptx-stage');
  const loading = document.getElementById('embedded-pptx-loading');
  const fallback = document.getElementById('embedded-pptx-fallback');
  const desc = document.getElementById('embedded-pptx-fallback-desc');
  const openLink = document.getElementById('embedded-pptx-open-link');
  const fullscreenBtn = document.querySelector('#embedded-pptx-viewer .embedded-pptx-top-actions button');

  if (loading) loading.style.display = 'none';
  if (stage) stage.style.display = 'none';
  if (fullscreenBtn) fullscreenBtn.style.display = 'none';
  if (desc && reasonText) desc.textContent = reasonText;
  if (fallback) fallback.style.display = 'block';
  if (openLink && relativeSrc) {
    openLink.setAttribute('href', relativeSrc);
    const label = openLink.querySelector('span');
    if (label) label.textContent = 'Open Presentation File';
  }
}

function initEmbeddedPptxViewer(pptxDoc) {
  const iframe = document.getElementById('embedded-pptx-iframe');
  const loading = document.getElementById('embedded-pptx-loading');
  const fallback = document.getElementById('embedded-pptx-fallback');
  if (!iframe || !fallback || !pptxDoc || !pptxDoc.src) return;

  const encodedSrc = encodeURI(pptxDoc.src);
  const publicUrl = resolvePublicPresentationUrl(pptxDoc.src, pptxDoc.publicBaseUrl);
  const officeEmbedUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(publicUrl)}`;

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    showEmbeddedPptxFallback(
      'You appear to be offline. Online slide embedding requires an internet connection, so you can download or open the local presentation file below.',
      encodedSrc
    );
    return;
  }

  let settled = false;
  const loadViewerOnce = () => {
    if (settled) return;
    settled = true;
    iframe.addEventListener('load', () => {
      if (loading) loading.style.display = 'none';
    }, { once: true });
    iframe.addEventListener('error', () => {
      showEmbeddedPptxFallback(
        'Microsoft Office Online Viewer could not load the presentation. Use Download Presentation or Open Presentation below.',
        encodedSrc
      );
    }, { once: true });
    iframe.src = officeEmbedUrl;
  };

  if (typeof fetch !== 'function') {
    loadViewerOnce();
    return;
  }

  fetch(publicUrl, { method: 'HEAD' })
    .then((res) => {
      const contentType = (res.headers && res.headers.get('content-type')) || '';
      const isHtmlError = contentType.toLowerCase().includes('text/html');
      if (res.ok && !isHtmlError) {
        loadViewerOnce();
      } else {
        showEmbeddedPptxFallback(
          'Online slide preview is unavailable because the PowerPoint file is not yet publicly accessible at the deployed HTTPS URL (server returned status ' + res.status + '). Deploy/push the updated assets to your live domain, or use Download Presentation / Open Presentation below.',
          encodedSrc
        );
      }
    })
    .catch(() => {
      const isHttpsLive =
        window.location.protocol === 'https:' &&
        window.location.hostname &&
        window.location.hostname !== 'localhost' &&
        window.location.hostname !== '127.0.0.1';
      if (isHttpsLive) {
        loadViewerOnce();
      } else {
        showEmbeddedPptxFallback(
          'Online slide embedding could not verify public HTTPS access from this environment. Use Download Presentation or Open Presentation below.',
          encodedSrc
        );
      }
    });
}

function toggleEmbeddedPptxFallback() {
  const fallback = document.getElementById('embedded-pptx-fallback');
  if (!fallback) return;
  fallback.style.display = (fallback.style.display === 'none' || !fallback.style.display) ? 'block' : 'none';
}

function toggleEmbeddedPptxFullscreen() {
  const stage = document.getElementById('embedded-pptx-stage');
  if (!stage) return;
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  } else if (stage.requestFullscreen) {
    stage.requestFullscreen().catch(() => togglePdfFullscreen());
  } else {
    togglePdfFullscreen();
  }
}

/* --------------------------------------------------------------------------
   Educational Presentation Enhancer
   Converts fragmented card grids into connected, easy-to-scan academic tables
   Preserves 100% of underlying educational content, text, and markup
   -------------------------------------------------------------------------- */
function enhanceEducationalLayouts(container) {
  if (!container) return;

  const grids = container.querySelectorAll('.step-card-grid');
  grids.forEach(grid => {
    const cards = Array.from(grid.querySelectorAll('.step-card'));
    if (cards.length === 0) return;

    // Detect if this is a sequence/steps, classifications/types, or numbered items
    let hasStep = false;
    let hasType = false;

    cards.forEach(card => {
      const badge = card.querySelector('.step-badge');
      if (badge) {
        const text = badge.textContent.trim().toLowerCase();
        if (text.includes('step') || text.includes('stage') || /^\d+$/.test(text)) {
          hasStep = true;
        } else if (text.length > 2 && !/^[a-z]$/i.test(text)) {
          hasType = true;
        }
      }
    });

    let th1 = 'Stage';
    let th2 = 'Process / Concept';
    let th3 = 'Explanation & Details';

    if (hasStep) {
      th1 = 'Stage';
      th2 = 'Process';
      th3 = 'Explanation';
    } else if (hasType) {
      th1 = 'Category';
      th2 = 'Type / Component';
      th3 = 'Description & Function';
    } else {
      th1 = '#';
      th2 = 'Concept / Item';
      th3 = 'Description & Details';
    }

    const tableWrapper = document.createElement('div');
    tableWrapper.className = 'table-responsive educational-table-wrapper';

    const table = document.createElement('table');
    table.className = 'notes-table educational-structured-table';

    const isShortBadge = cards.every(c => {
      const b = c.querySelector('.step-badge');
      return !b || b.textContent.trim().length <= 3;
    });

    const th1Style = isShortBadge ? 'width: 60px; min-width: 50px; text-align: center;' : 'width: 15%; min-width: 90px;';
    const th2Style = isShortBadge ? 'width: 28%; min-width: 180px;' : 'width: 30%; min-width: 160px;';

    const thead = document.createElement('thead');
    thead.innerHTML = `
      <tr>
        <th style="${th1Style}">${th1}</th>
        <th style="${th2Style}">${th2}</th>
        <th>${th3}</th>
      </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    cards.forEach((card, idx) => {
      const tr = document.createElement('tr');

      const badgeEl = card.querySelector('.step-badge');
      const badgeText = badgeEl ? badgeEl.textContent.trim() : String(idx + 1);

      // Clone card to safely extract inner HTML without badge
      const clone = card.cloneNode(true);
      const cloneBadge = clone.querySelector('.step-badge');
      if (cloneBadge) cloneBadge.remove();

      let innerHtml = clone.innerHTML.trim();
      // If wrapped in single outer <span>...</span>
      if (clone.children.length === 1 && clone.children[0].tagName === 'SPAN') {
        innerHtml = clone.children[0].innerHTML.trim();
      }

      // Extract concept (strong/b) and details
      let conceptHtml = '';
      let detailsHtml = '';

      // Check if there is strong/b tag at the beginning
      const strongMatch = innerHtml.match(/^\s*<(?:strong|b)>([\s\S]*?)<\/(?:strong|b)>\s*(?::\s*|&mdash;\s*|\s*-\s*|\s*)?([\s\S]*)$/i);
      if (strongMatch) {
        conceptHtml = strongMatch[1].replace(/:\s*$/, '').trim();
        detailsHtml = strongMatch[2].trim();
      } else {
        // Check for colon
        const colonIdx = innerHtml.indexOf(':');
        if (colonIdx > 0 && colonIdx < 60) {
          conceptHtml = innerHtml.substring(0, colonIdx).trim();
          detailsHtml = innerHtml.substring(colonIdx + 1).trim();
        } else {
          conceptHtml = badgeText;
          detailsHtml = innerHtml;
        }
      }

      tr.innerHTML = `
        <td class="col-step"><span class="table-step-badge">${badgeText}</span></td>
        <td class="col-concept"><strong>${conceptHtml}</strong></td>
        <td class="col-desc">${detailsHtml || conceptHtml}</td>
      `;
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    tableWrapper.appendChild(table);

    grid.parentNode.replaceChild(tableWrapper, grid);
  });
}


/* Enhances Code Blocks with a 1-click Copy Button Header */
function enhanceCodeBlocks(container) {
  const preElements = container.querySelectorAll('pre');
  preElements.forEach((pre, index) => {
    // Wrap in wrapper if not already
    if (pre.parentNode.classList.contains('code-block-wrapper')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';

    const header = document.createElement('div');
    header.className = 'code-block-header';
    header.innerHTML = `
      <span>Snippet ${index + 1}</span>
      <button class="copy-code-btn" onclick="copyCodeFromPre(this)">Copy Code 📋</button>
    `;

    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(header);
    wrapper.appendChild(pre);
  });
}

function copyCodeFromPre(btn) {
  const pre = btn.closest('.code-block-wrapper').querySelector('pre');
  if (!pre) return;

  const codeText = pre.textContent || pre.innerText;
  navigator.clipboard.writeText(codeText).then(() => {
    const originalText = btn.innerText;
    btn.innerText = 'Copied! ✓';
    btn.style.backgroundColor = '#16a34a';
    setTimeout(() => {
      btn.innerText = originalText;
      btn.style.backgroundColor = '';
    }, 2000);
  }).catch(() => {
    alert('Failed to copy code.');
  });
}

function copyCurrentNoteLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    alert('Note link copied to clipboard! Share it with your friends.');
  });
}

function calculateReadTime(chapter) {
  let text = chapter.title + ' ' + (chapter.summary || '');
  if (chapter.topics) {
    chapter.topics.forEach(t => {
      text += ' ' + t.title + ' ' + stripHtml(t.content);
    });
  }
  const words = text.split(/\s+/).length;
  const minutes = Math.ceil(words / 200) + (chapter.pdfDocument ? 15 : 0) + (chapter.pptxDocument ? 15 : 0);
  return Math.max(3, minutes);
}

/* Scroll To Topic Smooth Handler */
function scrollToTopic(e, topicSlug) {
  e.preventDefault();
  const target = document.getElementById(topicSlug);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

/* Find Chapter by ID */
function findChapterById(id) {
  for (const classKey in notesData) {
    const chapters = notesData[classKey].computerScience || [];
    const index = chapters.findIndex(c => c.id === id);

    if (index !== -1) {
      return {
        chapter: chapters[index],
        classKey,
        className: classKey === 'class6' ? 'Class 6' : classKey === 'class7' ? 'Class 7' : classKey === 'class8' ? 'Class 8' : classKey === 'class9' ? 'Class 9' : 'Class 10',
        allChapters: chapters,
        chapterIndex: index
      };
    }
  }
  return null;
}

function formatDate(dateStr) {
  if (!dateStr) return 'September 6, 2026';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString('en-US', options);
}

function slugify(text) {
  return text.toString().toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

/* --------------------------------------------------------------------------
   6. Global Real-time Search Engine
   -------------------------------------------------------------------------- */
function initSearch() {
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const searchTriggers = document.querySelectorAll('.search-trigger-btn');

  if (!searchModal || !searchInput) return;

  function openSearch() {
    searchModal.classList.add('open');
    searchInput.focus();
    searchInput.value = '';
    searchResults.innerHTML = `<div style="padding: 2rem; text-align: center; color: var(--text-muted);">Type a keyword, topic, tag, or formula...</div>`;
  }

  function closeSearch() {
    searchModal.classList.remove('open');
  }

  searchTriggers.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openSearch();
  }));

  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchModal.classList.contains('open')) closeSearch();
    if ((e.key === '/' || (e.ctrlKey && e.key === 'k')) && !searchModal.classList.contains('open')) {
      if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        openSearch();
      }
    }
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    if (!query || query.length < 2) {
      searchResults.innerHTML = `<div style="padding: 2rem; text-align: center; color: var(--text-muted);">Type at least 2 characters to search...</div>`;
      return;
    }

    const matches = performSearch(query);
    renderSearchResults(matches, query, searchResults);
  });
}

function performSearch(query) {
  const results = [];

  for (const classKey in notesData) {
    const className = classKey === 'class6' ? 'Class 6' : classKey === 'class7' ? 'Class 7' : classKey === 'class8' ? 'Class 8' : classKey === 'class9' ? 'Class 9' : 'Class 10';
    const chapters = notesData[classKey].computerScience || [];

    chapters.forEach(ch => {
      let score = 0;
      let snippet = '';

      if (`Chapter ${ch.chapterNumber}: ${ch.title}`.toLowerCase().includes(query)) score += 10;
      if ((ch.summary || '').toLowerCase().includes(query)) score += 5;

      if (ch.topics) {
        ch.topics.forEach(tp => {
          if (tp.title.toLowerCase().includes(query)) {
            score += 8;
            if (!snippet) snippet = tp.title;
          }
          const clean = stripHtml(tp.content).toLowerCase();
          if (clean.includes(query)) {
            score += 3;
            if (!snippet) snippet = getSnippet(stripHtml(tp.content), query);
          }
        });
      }

      if (score > 0) {
        results.push({
          id: ch.id,
          chapterNumber: ch.chapterNumber,
          title: ch.title,
          className,
          snippet: snippet || ch.summary || 'Matching chapter content.',
          score
        });
      }
    });
  }

  results.sort((a, b) => b.score - a.score);
  return results;
}

function renderSearchResults(results, query, container) {
  if (results.length === 0) {
    container.innerHTML = `<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No matching notes found for "<strong>${escapeHtml(query)}</strong>".</div>`;
    return;
  }

  let html = '';
  results.slice(0, 10).forEach(res => {
    html += `
      <a href="#notes?id=${res.id}" class="search-result-item" onclick="document.getElementById('search-modal').classList.remove('open')">
        <div class="search-res-meta">${res.className} &bull; Computer Science</div>
        <div class="search-res-title">Chapter ${res.chapterNumber}: ${escapeHtml(res.title)}</div>
        <div class="search-res-snippet">${res.snippet}</div>
      </a>
    `;
  });

  container.innerHTML = html;
}

function getSnippet(text, query) {
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return text.substring(0, 110) + '...';
  const start = Math.max(0, index - 35);
  const end = Math.min(text.length, index + 65);
  return (start > 0 ? '...' : '') + text.substring(start, end) + (end < text.length ? '...' : '');
}

function stripHtml(html) {
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m]));
}

/* --------------------------------------------------------------------------
   7. Scroll Progress & Back-To-Top
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.querySelector('.reading-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) {
      progressBar.style.width = '0%';
      return;
    }
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  });
}

function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top-btn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) backToTopBtn.classList.add('visible');
    else backToTopBtn.classList.remove('visible');
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
