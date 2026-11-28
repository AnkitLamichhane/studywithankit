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
function handleRoute() {
  const hash = window.location.hash || '#home';
  const [route, queryString] = hash.split('?');

  // Hide all SPA views
  const views = document.querySelectorAll('.spa-view');
  views.forEach(v => v.classList.remove('active-view'));

  // Highlight Nav Links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const linkHash = link.getAttribute('href');
    if (linkHash === route || (route === '#home' && linkHash === '#home')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Scroll to top on view change
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Toggle background image for non-home pages
  if (route === '#home' || route === '') {
    document.body.classList.remove('has-page-bg');
    showView('view-home');
  } else {
    document.body.classList.add('has-page-bg');
    if (route === '#class-6') {
      showView('view-class-6');
      renderClassChapters('class6', 'class-6-container');
    } else if (route === '#class-7') {
      showView('view-class-7');
      renderClassChapters('class7', 'class-7-container');
    } else if (route === '#class-8') {
      showView('view-class-8');
      renderClassChapters('class8', 'class-8-container');
    } else if (route === '#class-9') {
      showView('view-class-9');
      renderClassChapters('class9', 'class-9-container');
    } else if (route === '#class-10') {
      showView('view-class-10');
      renderClassChapters('class10', 'class-10-container');
    } else if (route === '#about') {
      showView('view-about');
    } else if (route === '#notes') {
      showView('view-notes');
      const params = new URLSearchParams(queryString);
      const noteId = params.get('id');
      renderNotesReader(noteId);
    } else {
      document.body.classList.remove('has-page-bg');
      showView('view-home');
    }
  }
}

function showView(viewId) {
  const targetView = document.getElementById(viewId);
  if (targetView) targetView.classList.add('active-view');
}

/* --------------------------------------------------------------------------
   4. Class Chapters Listing Renderer
   -------------------------------------------------------------------------- */
function renderClassChapters(classKey, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !notesData[classKey]) return;

  const chapters = notesData[classKey].computerScience || [];
  let html = '';

  if (chapters.length === 0) {
    html = `
      <div style="background: var(--surface); border: 1px dashed var(--border); border-radius: var(--radius-lg); padding: 3.5rem 1.5rem; text-align: center; color: var(--text-muted); box-shadow: var(--card-shadow);">
        <div style="font-size: 2.75rem; margin-bottom: 0.5rem;">📚</div>
        <p style="font-size: 1.15rem; font-weight: 800; color: var(--text);">Notes for this class will be added soon.</p>
        <p style="font-size: 0.92rem; margin-top: 0.4rem;">Check back later or explore Class 8 for full 17 chapters with solved exercises.</p>
        <a href="#class-8" class="hero-btn primary-hero-btn" style="margin-top: 1.25rem; display: inline-flex;">Explore Class 8 Notes &rarr;</a>
      </div>
    `;
  } else {
    html = `<div class="chapters-grid">`;
    chapters.forEach(chapter => {
      const dateFormatted = formatDate(chapter.updated);
      const estReadTime = calculateReadTime(chapter);
      
      html += `
        <a href="#notes?id=${chapter.id}" class="chapter-card">
          <div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
              <span class="chapter-num">Chapter ${chapter.chapterNumber}</span>
              <span class="reading-time-tag">⏱️ ${estReadTime} min read</span>
            </div>
            <h3 class="chapter-title">${chapter.title}</h3>
            <p class="class-card-desc">${chapter.summary || 'Click to read comprehensive chapter notes.'}</p>
          </div>
          <div class="chapter-card-footer">
            <span class="chapter-date">Updated: ${dateFormatted}</span>
            <span class="chapter-read-btn">Read Notes &rarr;</span>
          </div>
        </a>
      `;
    });
    html += `</div>`;
  }

  container.innerHTML = html;
}

/* --------------------------------------------------------------------------
   5. Dynamic Notes Reader Engine
   -------------------------------------------------------------------------- */
function renderNotesReader(noteId) {
  const readerArea = document.getElementById('notes-reader-area');
  if (!readerArea) return;

  if (!noteId) {
    readerArea.innerHTML = `<div class="callout callout-remember"><h3>Note Not Found</h3><p>No note ID specified in URL.</p></div>`;
    return;
  }

  const found = findChapterById(noteId);
  if (!found) {
    readerArea.innerHTML = `
      <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2.75rem; text-align: center;">
        <h2>Note Not Found</h2>
        <p style="margin: 1rem 0; color: var(--text-muted);">The requested chapter notes (ID: "${noteId}") could not be located.</p>
        <a href="#home" class="hero-btn primary-hero-btn" style="display: inline-flex;">&larr; Return to Home</a>
      </div>
    `;
    return;
  }

  const { chapter, classKey, className, allChapters, chapterIndex } = found;

  // Set Dynamic Page Title
  document.title = `Chapter ${chapter.chapterNumber} - ${chapter.title} | ${className} | Study with Ankit`;

  // Build Breadcrumb
  const classHash = classKey === 'class6' ? 'class-6' : classKey === 'class7' ? 'class-7' : classKey === 'class8' ? 'class-8' : classKey === 'class9' ? 'class-9' : 'class-10';
  const readTime = calculateReadTime(chapter);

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

  // Build Header Box
  const headerHtml = `
    <header class="notes-header-box">
      <div class="notes-tag-bar">
        <span class="notes-class-subject">Computer Science &bull; ${className}</span>
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <span class="reading-time-tag">⏱️ ${readTime} min read</span>
          <span style="font-size: 0.82rem; color: var(--text-muted);">Updated: ${formatDate(chapter.updated)}</span>
        </div>
      </div>
      <h1 class="notes-main-title">Chapter ${chapter.chapterNumber}: ${chapter.title}</h1>
      ${chapter.author ? `<p style="color: var(--text-muted); font-size: 0.95rem; margin-top: 0.35rem; font-weight: 600;">${chapter.author}</p>` : ''}
      
      <div style="display: flex; gap: 0.75rem; margin-top: 1.35rem; padding-top: 1.1rem; border-top: 1px solid var(--border); flex-wrap: wrap;">
        <a href="#${classHash}" style="background: var(--background); border: 1px solid var(--border); padding: 0.45rem 0.95rem; border-radius: var(--radius-sm); font-weight: 700; font-size: 0.88rem; color: var(--text);">
          &larr; Back to ${className}
        </a>
        <button onclick="copyCurrentNoteLink()" style="background: var(--primary-light); color: var(--primary); border: 1px solid var(--primary-border); padding: 0.45rem 0.95rem; border-radius: var(--radius-sm); font-weight: 700; font-size: 0.88rem; cursor: pointer; display: inline-flex; align-items: center; gap: 0.4rem;">
          🔗 Share Note Link
        </button>
        <button onclick="window.print()" style="background: var(--primary); color: #ffffff; border: none; padding: 0.45rem 0.95rem; border-radius: var(--radius-sm); font-weight: 700; font-size: 0.88rem; cursor: pointer; display: inline-flex; align-items: center; gap: 0.4rem; box-shadow: 0 3px 8px rgba(30,58,138,0.2);">
          🖨️ Print Notes
        </button>
      </div>
    </header>
  `;

  // Build Table of Contents & Topics HTML
  let tocHtml = '';
  let topicsHtml = '';

  if (chapter.topics && chapter.topics.length > 0) {
    tocHtml = `
      <nav class="toc-box" aria-label="Table of Contents">
        <h2 class="toc-title">Table of Contents</h2>
        <ul class="toc-list">
    `;

    chapter.topics.forEach((topic, idx) => {
      const topicSlug = `topic-${idx + 1}-${slugify(topic.title)}`;
      const numStr = (idx + 1).toString().padStart(2, '0');

      tocHtml += `
        <li class="toc-item">
          <a href="#${topicSlug}" onclick="scrollToTopic(event, '${topicSlug}')"><strong>${numStr}.</strong> ${topic.title}</a>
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

  // Prev / Next Chapter Navigation
  const prevCh = chapterIndex > 0 ? allChapters[chapterIndex - 1] : null;
  const nextCh = chapterIndex < allChapters.length - 1 ? allChapters[chapterIndex + 1] : null;

  const navFooterHtml = `
    <div style="display: flex; justify-content: space-between; margin-top: 3.5rem; padding-top: 1.75rem; border-top: 1px solid var(--border); gap: 1rem; flex-wrap: wrap;">
      ${prevCh ? `
        <a href="#notes?id=${prevCh.id}" style="padding: 0.85rem 1.35rem; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); text-decoration: none; color: var(--text); box-shadow: var(--card-shadow); transition: all 0.2s ease;">
          <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 800; text-transform: uppercase;">&larr; Previous Chapter</div>
          <div style="font-weight: 800; color: var(--primary); font-size: 0.98rem;">Ch. ${prevCh.chapterNumber}: ${prevCh.title}</div>
        </a>
      ` : `<div></div>`}

      ${nextCh ? `
        <a href="#notes?id=${nextCh.id}" style="padding: 0.85rem 1.35rem; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); text-decoration: none; color: var(--text); text-align: right; box-shadow: var(--card-shadow); transition: all 0.2s ease;">
          <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 800; text-transform: uppercase;">Next Chapter &rarr;</div>
          <div style="font-weight: 800; color: var(--primary); font-size: 0.98rem;">Ch. ${nextCh.chapterNumber}: ${nextCh.title}</div>
        </a>
      ` : `<div></div>`}
    </div>
  `;

  readerArea.innerHTML = breadcrumbHtml + headerHtml + tocHtml + `<article class="notes-body">${topicsHtml}</article>` + navFooterHtml;

  // Enhancements: Add copy button to code blocks inside notes body
  enhanceCodeBlocks(readerArea);

  // Presentation Enhancement: Convert fragmented floating cards into standard structured tables
  enhanceEducationalLayouts(readerArea);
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
  const minutes = Math.ceil(words / 200);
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
