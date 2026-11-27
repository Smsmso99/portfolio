/* ==========================================================================
   ESRAA KHALED — UI/UX DESIGNER PORTFOLIO
   Main JavaScript: Data, Navigation, Theme, Projects, Forms & Animations
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. PROJECT DATA (CENTRALIZED & EASY TO EDIT)
   --------------------------------------------------------------------------
   To update images: replace files in `images/projects/` or update `image`.
   To add gallery images: add paths to the `gallery` array.
   To add Case Study content: populate fields inside `caseStudy` (only
   non-empty sections are rendered in the Case Study modal).
   ========================================================================== */
const PROJECTS_DATA = [
  {
    id: 'ifcc',
    title: 'IFCC',
    category: 'Websites',
    domainCategory: 'Cybersecurity',
    projectType: 'Corporate Website',
    description: 'Corporate website design for IFCC in the cybersecurity sector, structured around clear user flows and focused visual hierarchy.',
    image: 'images/projects/ifcc-cove.jpg',
    gallery: [],
    role: ['User Flow', 'UI Design'],
    projectUrl: 'https://www.figma.com/design/lVL1bRW2OwWCCAhRAqlIBi/IFCC?m=auto&t=aP2LWwmtYT66s1Dh-6',
    projectUrlLabel: 'View on Figma',
    tools: [],
    featured: true,
    featuredAccent: 'purple',
    caseStudy: {
      overview: '',
      problemStatement: '',
      uxResearch: '',
      userFlow: '',
      wireframes: '',
      finalUi: '',
      designDecisions: ''
    }
  },
  {
    id: 'gig-dashboard',
    title: 'GIG Dashboard',
    category: 'Dashboards',
    domainCategory: 'Real Estate & Healthcare Investment',
    projectType: 'Dashboard',
    description: 'Dashboard design for real estate and healthcare investments, combining UX research, structured user flows, and clear UI hierarchy.',
    image: 'images/projects/Light.png',
    gallery: [],
    role: ['UX Research', 'User Flow', 'UI Design'],
    projectUrl: 'https://www.figma.com/design/igJ8GrlydS2ZXsWZGUe6tF/GIG-Dashboard?m=auto&t=aP2LWwmtYT66s1Dh-6',
    projectUrlLabel: 'View on Figma',
    tools: [],
    featured: true,
    featuredAccent: 'lime',
    caseStudy: {
      overview: '',
      problemStatement: '',
      uxResearch: '',
      userFlow: '',
      wireframes: '',
      finalUi: '',
      designDecisions: ''
    }
  },
  {
    id: 'caremark',
    title: 'Caremark',
    category: 'Websites',
    domainCategory: 'Medical Website / Healthcare',
    projectType: 'Website',
    description: 'Medical and healthcare website focused on accessible user flows and clean, trustworthy UI design.',
    image: 'images/projects/caremark-cover.png',
    gallery: [],
    role: ['User Flow', 'UI Design'],
    projectUrl: 'https://www.behance.net/gallery/245141777/Caremark-(medical-website)',
    projectUrlLabel: 'View on Behance',
    tools: [],
    featured: false,
    caseStudy: {
      overview: '',
      problemStatement: '',
      uxResearch: '',
      userFlow: '',
      wireframes: '',
      finalUi: '',
      designDecisions: ''
    }
  },
  {
    id: 'cosmetics-mobile-app',
    title: 'Cosmetics Mobile App',
    category: 'Mobile Apps',
    domainCategory: 'Beauty & Cosmetics',
    projectType: 'Mobile Application',
    description: 'Beauty and cosmetics mobile application crafted through UX research, user flow mapping, and modern UI design.',
    image: 'images/projects/cosmetics-app.png',
    gallery: [],
    role: ['UX Research', 'User Flow', 'UI Design'],
    projectUrl: '',
    projectUrlLabel: '',
    tools: [],
    featured: false,
    caseStudy: {
      overview: '',
      problemStatement: '',
      uxResearch: '',
      userFlow: '',
      wireframes: '',
      finalUi: '',
      designDecisions: ''
    }
  },
  {
    id: 'fitness-and-yoga',
    title: 'Fitness & Yoga',
    category: 'Websites',
    domainCategory: 'Fitness & Yoga Website',
    projectType: 'Website',
    description: 'Fitness and yoga website experience built from UX research, structured user flows, and responsive UI design.',
    image: 'images/projects/fitness.png',
    gallery: [],
    role: ['UX Research', 'User Flow', 'UI Design'],
    projectUrl: '',
    projectUrlLabel: '',
    tools: [],
    featured: false,
    caseStudy: {
      overview: '',
      problemStatement: '',
      uxResearch: '',
      userFlow: '',
      wireframes: '',
      finalUi: '',
      designDecisions: ''
    }
  },
  {
    id: 'booking-hotel',
    title: 'Booking Hotel',
    category: 'Websites',
    domainCategory: 'Hotel Booking Platform',
    projectType: 'Website',
    description: 'Hotel booking platform designed around streamlined search user flows, UX research insights, and clear UI design.',
    image: 'images/projects/hotel-booking-cover.png',
    gallery: [],
    role: ['UX Research', 'User Flow', 'UI Design'],
    projectUrl: '',
    projectUrlLabel: '',
    tools: [],
    featured: false,
    caseStudy: {
      overview: '',
      problemStatement: '',
      uxResearch: '',
      userFlow: '',
      wireframes: '',
      finalUi: '',
      designDecisions: ''
    }
  },
  {
    id: 'eazimo',
    title: 'Eazimo',
    category: ['Mobile Apps', 'Websites', 'Dashboards'],
    domainCategory: 'Multi-Platform Product',
    projectType: 'Mobile Application • Website • Dashboard',
    description: 'Multi-platform digital product encompassing a mobile application, website, and dashboard built with UX research, user flows, and UI design.',
    image: 'images/projects/eazimo-cover.png',
    gallery: [],
    role: ['UX Research', 'User Flow', 'UI Design'],
    projectUrl: '',
    projectUrlLabel: '',
    tools: [],
    featured: false,
    caseStudy: {
      overview: '',
      problemStatement: '',
      uxResearch: '',
      userFlow: '',
      wireframes: '',
      finalUi: '',
      designDecisions: ''
    }
  }
];

/* ==========================================================================
   2. BACKEND CONFIGURATION PLACEHOLDERS (REVIEWS & CONTACT)
   --------------------------------------------------------------------------
   Never place admin/service-role keys in front-end JavaScript.
   See README.md for step-by-step Supabase & Email service setup.
   ========================================================================== */
const REVIEWS_CONFIG = {
  // Set `enabled: true` once you deploy your backend / Supabase Edge Function.
  enabled: false,
  // Public Supabase URL + public anon key (safe ONLY when RLS prevents reading emails or pending rows)
  supabaseUrl: '',
  supabaseAnonKey: '',
  // Server-side Edge Function / API endpoint that saves pending review & sends Approve/Reject email
  submitEndpoint: '',
  // Cooldown between submissions from the same browser (milliseconds)
  rateLimitMs: 60000
};

const CONTACT_CONFIG = {
  // Set `enabled: true` and provide your Formspree / Web3Forms / backend endpoint URL
  enabled: false,
  endpoint: '',
  fallbackEmail: 'eskhaled63@gmail.com'
};

/* ==========================================================================
   SHARED HELPERS
   ========================================================================== */
function escapeHTML(str) {
  if (typeof str !== 'string') return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return str.replace(/[&<>"']/g, (char) => map[char]);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function showFormStatus(el, type, messageHtml) {
  if (!el) return;
  el.className = `form-status is-visible status-${type}`;
  el.innerHTML = messageHtml;
}

function clearFormStatus(el) {
  if (!el) return;
  el.className = 'form-status';
  el.innerHTML = '';
}

function setFieldError(inputEl, errorEl, message) {
  if (errorEl) errorEl.textContent = message;
  if (inputEl) {
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
    } else {
      inputEl.removeAttribute('aria-invalid');
    }
  }
}

/* ==========================================================================
   3. THEME SWITCHING (LIGHT / DARK MODE WITH LOCAL STORAGE)
   ========================================================================== */
function initTheme() {
  const STORAGE_KEY = 'esraa-portfolio-theme';
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  let savedTheme = 'light';
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      savedTheme = stored;
    }
  } catch {
    // Fallback to default light mode if localStorage is blocked
  }

  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(STORAGE_KEY, nextTheme);
      } catch {
        // Ignore storage write errors
      }
    });
  }
}

/* ==========================================================================
   4. NAVIGATION BEHAVIOR (MOBILE MENU & ACTIVE SECTION TRACKING)
   ========================================================================== */
function initNavigation() {
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');
  const sections = document.querySelectorAll('main section[id]');

  function closeMobileMenu() {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
    drawer.hidden = true;
    document.body.style.overflow = '';
  }

  function openMobileMenu() {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close navigation menu');
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) {
        closeMobileMenu();
        menuBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1180 && !drawer.hidden) {
        closeMobileMenu();
      }
    });
  }

  // Active section indicator via IntersectionObserver
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          // Map experience section visually to About/Education or keep clean
          navLinks.forEach((link) => {
            const target = link.getAttribute('data-section');
            link.classList.toggle('active', target === id);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Pre-fill Contact subject when clicking Pricing CTAs
  const pricingCtas = document.querySelectorAll('.pricing-cta, .pricing-custom-cta');
  const subjectInput = document.getElementById('contact-subject');
  pricingCtas.forEach((cta) => {
    cta.addEventListener('click', () => {
      const pkg = cta.getAttribute('data-package');
      if (subjectInput && pkg) {
        subjectInput.value = `Project Inquiry — ${pkg}`;
      }
    });
  });
}

/* ==========================================================================
   5. PROJECT FILTERING, RENDERING & CASE STUDY MODAL
   ========================================================================== */
function initProjects() {
  const featuredContainer = document.getElementById('featured-projects-container');
  const gridContainer = document.getElementById('projects-grid-container');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const liveStatus = document.getElementById('projects-live-status');

  const modalBackdrop = document.getElementById('case-study-modal');
  const modalBody = document.getElementById('modal-body-content');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  let lastFocusedTrigger = null;

  function matchesCategory(project, filter) {
    if (filter === 'All') return true;
    if (Array.isArray(project.category)) {
      return project.category.includes(filter);
    }
    return project.category === filter;
  }

  function buildProjectCardHTML(project, isFeatured) {
    const rolesHtml = (project.role || [])
      .map((r) => `<span class="project-role-tag">${escapeHTML(r)}</span>`)
      .join('');

    const toolsHtml = (project.tools && project.tools.length > 0)
      ? `<div class="project-role-list">${project.tools.map((t) => `<span class="project-role-tag">${escapeHTML(t)}</span>`).join('')}</div>`
      : '';

    const externalLinkHtml = project.projectUrl
      ? `<a href="${escapeHTML(project.projectUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHTML(project.projectUrlLabel || 'View Project')}</a>`
      : '';

    const featuredClass = isFeatured
      ? `project-card-featured featured-accent-${project.featuredAccent === 'lime' ? 'lime' : 'purple'}`
      : '';

    const ribbonHtml = isFeatured
      ? `<span class="featured-ribbon">Featured Project</span>`
      : '';

    return `
      <article class="project-card ${featuredClass}" data-project-id="${escapeHTML(project.id)}">
        <div class="project-media">
          ${ribbonHtml}
          <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)} — ${escapeHTML(project.projectType)} preview" loading="lazy">
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span class="project-category-pill">${escapeHTML(project.domainCategory)}</span>
            <span class="project-type-pill">${escapeHTML(project.projectType)}</span>
          </div>
          <h3 class="project-title">${escapeHTML(project.title)}</h3>
          <p class="project-desc">${escapeHTML(project.description)}</p>
          <div class="project-role-list" aria-label="My Role">
            ${rolesHtml}
          </div>
          ${toolsHtml}
          <div class="project-actions">
            ${externalLinkHtml}
            <button type="button" class="btn btn-outline btn-sm view-case-study-btn" data-project-id="${escapeHTML(project.id)}">
              View Case Study
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects(activeFilter) {
    const filtered = PROJECTS_DATA.filter((p) => matchesCategory(p, activeFilter));
    const featured = filtered.filter((p) => p.featured);
    const regular = filtered.filter((p) => !p.featured);

    if (featuredContainer) {
      featuredContainer.innerHTML = featured.map((p) => buildProjectCardHTML(p, true)).join('');
      featuredContainer.style.display = featured.length > 0 ? 'grid' : 'none';
    }

    if (gridContainer) {
      gridContainer.innerHTML = regular.map((p) => buildProjectCardHTML(p, false)).join('');
      gridContainer.style.display = regular.length > 0 ? 'grid' : 'none';
    }

    if (liveStatus) {
      liveStatus.textContent = `Showing ${filtered.length} project${filtered.length === 1 ? '' : 's'} for ${activeFilter}.`;
    }
  }

  function openCaseStudyModal(projectId, triggerEl) {
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project || !modalBackdrop || !modalBody) return;

    lastFocusedTrigger = triggerEl || null;

    const cs = project.caseStudy || {};
    const sectionMap = [
      ['Project Overview', cs.overview],
      ['Problem Statement', cs.problemStatement],
      ['UX Research', cs.uxResearch],
      ['User Flow', cs.userFlow],
      ['Wireframes', cs.wireframes],
      ['Final UI', cs.finalUi],
      ['Design Decisions', cs.designDecisions]
    ].filter(([, value]) => Boolean(value && value.trim()));

    const caseStudyBlocksHtml = sectionMap.length > 0
      ? `<div class="case-study-sections">
          ${sectionMap.map(([heading, content]) => `
            <section class="case-study-block">
              <h4>${escapeHTML(heading)}</h4>
              <p>${escapeHTML(content)}</p>
            </section>
          `).join('')}
        </div>`
      : `<div class="case-study-sections">
          <section class="case-study-block">
            <h4>Project Summary</h4>
            <p>${escapeHTML(project.description)}</p>
          </section>
        </div>`;

    const galleryHtml = Array.isArray(project.gallery) && project.gallery.length > 0
      ? `<div class="case-study-gallery">
          ${project.gallery.map((imgPath, idx) => `
            <img src="${escapeHTML(imgPath)}" alt="${escapeHTML(project.title)} screen ${idx + 1}" loading="lazy">
          `).join('')}
        </div>`
      : '';

    const rolesHtml = (project.role || [])
      .map((r) => `<span class="project-role-tag">${escapeHTML(r)}</span>`)
      .join('');

    const toolsHtml = (project.tools && project.tools.length > 0)
      ? `<div class="case-study-block">
          <h4>Tools Used</h4>
          <div class="project-role-list">${project.tools.map((t) => `<span class="project-role-tag">${escapeHTML(t)}</span>`).join('')}</div>
        </div>`
      : '';

    const linkBtnHtml = project.projectUrl
      ? `<a href="${escapeHTML(project.projectUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          ${escapeHTML(project.projectUrlLabel || 'Open Project Link')}
        </a>`
      : '';

    modalBody.innerHTML = `
      <div class="project-meta-row">
        <span class="project-category-pill">${escapeHTML(project.domainCategory)}</span>
        <span class="project-type-pill">${escapeHTML(project.projectType)}</span>
      </div>
      <h2 id="modal-project-title" class="section-title" style="margin-top: 0.75rem;">${escapeHTML(project.title)}</h2>
      <div class="project-role-list" style="margin-top: 0.85rem;">${rolesHtml}</div>
      <img class="case-study-cover" src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)} cover preview">
      ${caseStudyBlocksHtml}
      ${toolsHtml}
      ${galleryHtml}
      ${linkBtnHtml ? `<div style="margin-top: 1.5rem;">${linkBtnHtml}</div>` : ''}
    `;

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeCaseStudyModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter') || 'All';
      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      renderProjects(selected);
    });
  });

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.view-case-study-btn');
    if (trigger) {
      openCaseStudyModal(trigger.getAttribute('data-project-id'), trigger);
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCaseStudyModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeCaseStudyModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeCaseStudyModal();
    }
  });

  // Initial render
  renderProjects('All');
}

/* ==========================================================================
   6. CONTACT FORM (VALIDATION & FUTURE EMAIL SERVICE INTEGRATION)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');

  const nameError = document.getElementById('contact-name-error');
  const emailError = document.getElementById('contact-email-error');
  const subjectError = document.getElementById('contact-subject-error');
  const messageError = document.getElementById('contact-message-error');

  const statusBox = document.getElementById('contact-form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  function validate() {
    let valid = true;

    if (!nameInput.value.trim()) {
      setFieldError(nameInput, nameError, 'Please enter your name.');
      valid = false;
    } else {
      setFieldError(nameInput, nameError, '');
    }

    if (!emailInput.value.trim()) {
      setFieldError(emailInput, emailError, 'Please enter your email address.');
      valid = false;
    } else if (!isValidEmail(emailInput.value)) {
      setFieldError(emailInput, emailError, 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, emailError, '');
    }

    if (!subjectInput.value.trim()) {
      setFieldError(subjectInput, subjectError, 'Please enter a subject.');
      valid = false;
    } else {
      setFieldError(subjectInput, subjectError, '');
    }

    if (messageInput.value.trim().length < 10) {
      setFieldError(messageInput, messageError, 'Please write a message of at least 10 characters.');
      valid = false;
    } else {
      setFieldError(messageInput, messageError, '');
    }

    return valid;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFormStatus(statusBox);

    if (!validate()) {
      showFormStatus(statusBox, 'error', 'Please fix the highlighted fields before sending.');
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      subject: subjectInput.value.trim(),
      message: messageInput.value.trim()
    };

    if (!CONTACT_CONFIG.enabled || !CONTACT_CONFIG.endpoint) {
      const mailtoHref = `mailto:${encodeURIComponent(CONTACT_CONFIG.fallbackEmail)}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(`Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`)}`;
      showFormStatus(
        statusBox,
        'info',
        `<strong>Email delivery service is not configured yet.</strong> Your message was validated locally, not sent automatically. You can <a href="${mailtoHref}" style="text-decoration: underline; font-weight: 700;">open this message in your email app</a> or configure <code>CONTACT_CONFIG</code> in <code>script.js</code> (see README).`
      );
      return;
    }

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';

    try {
      const response = await fetch(CONTACT_CONFIG.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      form.reset();
      showFormStatus(statusBox, 'success', 'Thank you! Your message has been sent to Esraa.');
    } catch {
      showFormStatus(
        statusBox,
        'error',
        `Unable to send right now. Please try again or email directly at <a href="mailto:${escapeHTML(CONTACT_CONFIG.fallbackEmail)}" style="text-decoration: underline;">${escapeHTML(CONTACT_CONFIG.fallbackEmail)}</a>.`
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

/* ==========================================================================
   7. REVIEW FORM & MODERATED TESTIMONIALS INTEGRATION LAYER
   ========================================================================== */
function initReviews() {
  const reviewsListEl = document.getElementById('approved-reviews-list');
  const avgRatingEl = document.getElementById('average-rating-value');
  const totalReviewsEl = document.getElementById('total-reviews-value');

  const form = document.getElementById('review-form');
  const nameInput = document.getElementById('review-name');
  const emailInput = document.getElementById('review-email');
  const projectInput = document.getElementById('review-project');
  const feedbackInput = document.getElementById('review-feedback');
  const honeypotInput = document.getElementById('review-website');

  const nameError = document.getElementById('review-name-error');
  const emailError = document.getElementById('review-email-error');
  const projectError = document.getElementById('review-project-error');
  const ratingError = document.getElementById('review-rating-error');
  const feedbackError = document.getElementById('review-feedback-error');

  const statusBox = document.getElementById('review-form-status');
  const submitBtn = document.getElementById('review-submit-btn');

  const RATE_LIMIT_KEY = 'esraa-last-review-submit';

  function renderApprovedReviews(reviews) {
    if (!reviewsListEl) return;

    const approved = Array.isArray(reviews)
      ? reviews.filter((r) => r && r.status === 'approved')
      : [];

    if (totalReviewsEl) {
      totalReviewsEl.textContent = String(approved.length);
    }

    if (avgRatingEl) {
      if (approved.length === 0) {
        avgRatingEl.textContent = '—';
      } else {
        const sum = approved.reduce((acc, item) => acc + Number(item.rating || 0), 0);
        avgRatingEl.textContent = `${(sum / approved.length).toFixed(1)} / 5`;
      }
    }

    if (approved.length === 0) {
      reviewsListEl.innerHTML = `
        <div class="reviews-empty-state">
          <span class="reviews-empty-badge">Verified Client Reviews</span>
          <h3>No Published Reviews Yet</h3>
          <p>
            Only client feedback approved by Esraa appears here. If you have collaborated with Esraa on a project, submit your review using the form.
          </p>
        </div>
      `;
      return;
    }

    // Never render email addresses in public testimonial cards
    reviewsListEl.innerHTML = approved
      .map((item) => {
        const ratingNum = Math.min(5, Math.max(1, Number(item.rating) || 5));
        const stars = '★'.repeat(ratingNum) + '☆'.repeat(5 - ratingNum);
        return `
          <article class="review-card">
            <div class="review-card-top">
              <span class="review-stars" aria-label="${ratingNum} out of 5 stars">${stars}</span>
              <span class="review-project-tag">${escapeHTML(item.project_name || item.projectName || '')}</span>
            </div>
            <p class="review-text">"${escapeHTML(item.feedback || '')}"</p>
            <div class="review-author">${escapeHTML(item.client_name || item.clientName || '')}</div>
          </article>
        `;
      })
      .join('');
  }

  async function loadApprovedReviews() {
    if (!REVIEWS_CONFIG.enabled || !REVIEWS_CONFIG.supabaseUrl || !REVIEWS_CONFIG.supabaseAnonKey) {
      renderApprovedReviews([]);
      return;
    }

    try {
      // Public query selects ONLY non-sensitive columns and strictly filters status=eq.approved
      const endpoint = `${REVIEWS_CONFIG.supabaseUrl.replace(/\/$/, '')}/rest/v1/reviews?select=id,client_name,project_name,rating,feedback,status,created_at&status=eq.approved&order=created_at.desc`;
      const response = await fetch(endpoint, {
        headers: {
          apikey: REVIEWS_CONFIG.supabaseAnonKey,
          Authorization: `Bearer ${REVIEWS_CONFIG.supabaseAnonKey}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch approved reviews');
      const data = await response.json();
      renderApprovedReviews(data);
    } catch {
      renderApprovedReviews([]);
    }
  }

  function validateReviewForm() {
    let valid = true;

    if (!nameInput.value.trim()) {
      setFieldError(nameInput, nameError, 'Please enter your name.');
      valid = false;
    } else {
      setFieldError(nameInput, nameError, '');
    }

    if (!emailInput.value.trim()) {
      setFieldError(emailInput, emailError, 'Please enter your email.');
      valid = false;
    } else if (!isValidEmail(emailInput.value)) {
      setFieldError(emailInput, emailError, 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, emailError, '');
    }

    if (!projectInput.value.trim()) {
      setFieldError(projectInput, projectError, 'Please enter the project name.');
      valid = false;
    } else {
      setFieldError(projectInput, projectError, '');
    }

    const selectedRating = form.querySelector('input[name="rating"]:checked');
    if (!selectedRating) {
      if (ratingError) ratingError.textContent = 'Please select a star rating (1 to 5).';
      valid = false;
    } else if (ratingError) {
      ratingError.textContent = '';
    }

    if (feedbackInput.value.trim().length < 15) {
      setFieldError(feedbackInput, feedbackError, 'Please share at least 15 characters of feedback.');
      valid = false;
    } else {
      setFieldError(feedbackInput, feedbackError, '');
    }

    return { valid, ratingValue: selectedRating ? Number(selectedRating.value) : 0 };
  }

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      clearFormStatus(statusBox);

      // Honeypot check for automated spam bots
      if (honeypotInput && honeypotInput.value.trim() !== '') {
        return;
      }

      const { valid, ratingValue } = validateReviewForm();
      if (!valid) {
        showFormStatus(statusBox, 'error', 'Please complete all required review fields.');
        return;
      }

      // Client-side rate limiting check
      try {
        const lastSubmit = Number(localStorage.getItem(RATE_LIMIT_KEY) || 0);
        if (Date.now() - lastSubmit < REVIEWS_CONFIG.rateLimitMs) {
          showFormStatus(statusBox, 'error', 'Please wait a minute before submitting another review.');
          return;
        }
      } catch {
        // Ignore storage read errors
      }

      // Do not fake a successful submission when backend is not configured
      if (!REVIEWS_CONFIG.enabled || !REVIEWS_CONFIG.submitEndpoint) {
        showFormStatus(
          statusBox,
          'info',
          '<strong>Review backend is not configured yet (Safe Demo State).</strong> Connect your Supabase project and moderation Edge Function in <code>REVIEWS_CONFIG</code> inside <code>script.js</code> to save pending reviews and send email Approve/Reject links. See <code>README.md</code> for setup instructions.'
        );
        return;
      }

      submitBtn.disabled = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = 'Submitting...';

      const payload = {
        clientName: nameInput.value.trim(),
        email: emailInput.value.trim(),
        projectName: projectInput.value.trim(),
        rating: ratingValue,
        feedback: feedbackInput.value.trim()
      };

      try {
        const response = await fetch(REVIEWS_CONFIG.submitEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(result.error || 'Submission failed');
        }

        try {
          localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
        } catch {
          // Ignore storage write errors
        }

        form.reset();
        showFormStatus(
          statusBox,
          'success',
          'Thank you! Your review has been submitted with a Pending status and sent to Esraa for approval.'
        );
      } catch (err) {
        showFormStatus(
          statusBox,
          'error',
          escapeHTML(err.message || 'Unable to submit review right now. Please try again later.')
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }

  loadApprovedReviews();
}

/* ==========================================================================
   8. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  function toggleVisibility() {
    backToTopBtn.hidden = window.scrollY < 420;
  }

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   9. SUBTLE SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initRevealAnimations() {
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initProjects();
  initContactForm();
  initReviews();
  initBackToTop();
  initRevealAnimations();
});
