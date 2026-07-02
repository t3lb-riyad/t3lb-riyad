const SUPABASE_CONFIG = {

  url: 'https://yxsjmvhfmqkauqzkbeci.supabase.co',

  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4c2ptdmhmbXFrYXVxemtiZWNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxMzg2MTgsImV4cCI6MjA5NzcxNDYxOH0.H-hi2agN8X3f6xDPFbKHChGOdTeWNuaN3qAr3h5pkWg'
};

let supabaseClient = null;

function initSupabase() {
  if (SUPABASE_CONFIG.url.includes('your-project.supabase.co')) {
    return null;
  }
  try {
    const { createClient } = supabase;
    supabaseClient = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
    return supabaseClient;
  } catch (e) {
    console.warn('Supabase init failed, using local storage fallback.');
    return null;
  }
}

const LANG = {
  en: {
    bioName: 'Mallek M.Riyad',
    bioRole: 'AI Agents, Automation & WEB Developer',
    bioDesc: 'I create AI agents, automation workflows with n8n, and modern websites that help businesses automate processes, improve productivity, and deliver exceptional digital experiences.',
    projects: 'Projects',
    services: 'Services',
    featuredProject: 'Featured Project',
    noProjects: 'No projects yet. Check back soon.',
    noServices: 'No services available yet.',
    visitWebsite: 'Visit Website',
    viewProject: 'View Project',
    contactMe: 'Contact Me',
    contactDesc: 'Interested in this project or have a similar idea? Lets discuss it.',
    yourName: 'Your Name',
    yourEmail: 'Your Email',
    yourMessage: 'Your Message',
    sendMessage: 'Send Message',
    getInTouch: 'Get In Touch',
    instagram: 'Instagram',
    tiktok: 'TikTok',
    facebook: 'Facebook',
    telegram: 'Telegram',
    github: 'GitHub',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
    email: 'Email',
    termsTitle: 'Terms & Conditions',
    terms1: '<strong>15% Advance Payment:</strong> A non-refundable deposit of 15% of the total project cost is required before work begins.',
    terms2: '<strong>Project Timeline:</strong> Estimated delivery dates are provided upfront. Delays caused by client feedback or scope changes may extend the timeline.',
    terms3: '<strong>Free Support Period:</strong> Two weeks of free bug-fixing and minor adjustments are included post-launch.',
    terms4: '<strong>Scope of Work:</strong> Any features beyond the agreed scope will be quoted and billed separately.',
    terms5: '<strong>Intellectual Property:</strong> Full ownership of the final code is transferred only after full payment is received.',
    terms6: '<strong>Confidentiality:</strong> All project details, code, and data are treated as strictly confidential.',
    terms7: '<strong>Revisions:</strong> Up to three rounds of revisions are included. Additional revisions are billed at an hourly rate.',
    terms8: '<strong>Hosting & Maintenance:</strong> Hosting fees and ongoing maintenance are not included unless separately agreed.',
    iUnderstand: 'I Understand',
    navTerms: 'Terms',
    navContact: 'Contact',
    contactAlert: 'Thank you for your message, {name}! I will get back to you shortly.',
    noProjectsAdmin: 'No projects saved yet.',
    noServicesAdmin: 'No services saved yet.',
    edit: 'Edit',
    delete: 'Delete'
  },
  ar: {
    bioName: 'مالك م.رياض',
    bioRole: 'مطور ذكاء اصطناعي، أتمتة وويب',
    bioDesc: 'أبتكر وكلاء ذكاء اصطناعي، وسير عمل أتمتة باستخدام n8n، ومواقع ويب حديثة تساعد الشركات على أتمتة العمليات وتحسين الإنتاجية وتقديم تجارب رقمية استثنائية.',
    projects: 'المشاريع',
    services: 'الخدمات',
    featuredProject: 'مشروع مميز',
    noProjects: 'لا توجد مشاريع بعد. تفضل بالعودة قريباً.',
    noServices: 'لا توجد خدمات متاحة بعد.',
    visitWebsite: 'زيارة الموقع',
    viewProject: 'عرض المشروع',
    contactMe: 'تواصل معي',
    contactDesc: 'مهتم بهذا المشروع أو لديك فكرة مشابهة؟ دعنا نناقشها.',
    yourName: 'اسمك',
    yourEmail: 'بريدك الإلكتروني',
    yourMessage: 'رسالتك',
    sendMessage: 'إرسال الرسالة',
    getInTouch: 'تواصل معي',
    instagram: 'إنستغرام',
    tiktok: 'تيك توك',
    facebook: 'فيسبوك',
    telegram: 'تيليغرام',
    github: 'جيت هب',
    whatsapp: 'واتساب',
    linkedin: 'لينكد إن',
    email: 'البريد الإلكتروني',
    termsTitle: 'الشروط والأحكام',
    terms1: '<strong>دفعة مقدمة 15%:</strong> يُشترط دفع تأمين غير قابل للاسترداد بنسبة 15% من التكلفة الإجمالية للمشروع قبل البدء في العمل.',
    terms2: '<strong>الجدول الزمني:</strong> تُقدّم تواريخ التسليم المتوقعة مسبقاً. وقد تؤدي التأخيرات الناتجة عن ملاحظات العميل أو تعديل نطاق العمل إلى تمديد هذا الجدول.',
    terms3: '<strong>فترة الدعم المجاني:</strong> أسبوعان لإصلاح الأخطاء البرمجية وإجراء التعديلات البسيطة مجاناً بعد إطلاق المشروع.',
    terms4: '<strong>نطاق العمل:</strong> أي ميزات إضافية تتجاوز النطاق المتفق عليه ستُسعّر وتُفوتَر بشكل منفصل.',
    terms5: '<strong>الملكية الفكرية:</strong> تُنقل الملكية الكاملة للكود النهائي للعميل فقط بعد استلام الدفعات المالية كاملةً.',
    terms6: '<strong>السرية:</strong> نلتزم بالسرية التامة لجميع تفاصيل المشروع، والأكواد، والبيانات الخاصة بك.',
    terms7: '<strong>المراجعات:</strong> تشمل الخدمة ما يصل إلى ثلاث جولات من التعديلات والمراجعات، وما زاد عن ذلك يُفوتَر بنظام الساعة.',
    terms8: '<strong>الاستضافة والصيانة:</strong> رسوم الاستضافة والصيانة الدورية غير مشمولة في العقد، ما لم يتم الاتفاق على خلاف ذلك بشكل منفصل.',
    iUnderstand: 'أوافق',
    navTerms: 'الشروط',
    navContact: 'اتصل',
    contactAlert: 'شكراً لرسالتك، {name}! سأعود إليك قريباً.',
    noProjectsAdmin: 'لا توجد مشاريع محفوظة بعد.',
    noServicesAdmin: 'لا توجد خدمات محفوظة بعد.',
    edit: 'تعديل',
    delete: 'حذف'
  }
};

function t(key, params) {
  const lang = state.lang;
  let str = LANG[lang] && LANG[lang][key] ? LANG[lang][key] : (LANG.en[key] || key);
  if (params) {
    Object.keys(params).forEach(k => {
      str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), params[k]);
    });
  }
  return str;
}

const state = {
  projects: [],
  services: [],
  currentView: 'projects',
  currentProjectId: null,
  isDashboardOpen: false,
  isAuthenticated: false,
  activeDashboardTab: 'projects',
  projectEditId: null,
  serviceEditId: null,
  lang: 'en'
};

function loadFromStorage(key) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

const SAMPLE_PROJECTS = [
  {
    id: 'p1',
    title: 'Clinique El Amel | Medical Clinic Website',
    description: 'A comprehensive medical clinic website featuring online appointment booking, doctor profiles, service catalog, and a patient portal. Built with a focus on accessibility, performance, and a calming visual identity.',
    features: [
      'Online appointment scheduling with calendar integration',
      'Doctor profile management with specialties',
      'Patient registration and portal access',
      'Responsive design for all device types',
      'SEO-optimized structure for local search',
      'Multilingual support (Arabic, French, English)'
    ],
    url: 'https://cliniqueelamel.com',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'SQL'],
    screenshots: []
  },
  {
    id: 'p2',
    title: 'EduLearn | E-Learning Platform',
    description: 'A full-featured educational platform with interactive courses, progress tracking, quizzes, and a content management system for instructors.',
    features: [
      'Course creation and management dashboard',
      'Student progress tracking and analytics',
      'Interactive quizzes with auto-grading',
      'Discussion forums for each course',
      'Certificate generation on completion',
      'Payment gateway integration'
    ],
    url: 'https://edulearn-platform.com',
    tags: ['React', 'Node.js', 'TypeScript', 'SQL', 'Flutter'],
    screenshots: []
  },
  {
    id: 'p3',
    title: 'StoreFlow | Inventory Management System',
    description: 'A real-time inventory and order management dashboard for retail businesses with barcode scanning, stock alerts, and sales analytics.',
    features: [
      'Real-time stock level monitoring',
      'Barcode scanning support for quick entry',
      'Automated low-stock email alerts',
      'Sales analytics with chart visualizations',
      'Multi-warehouse management',
      'Role-based access control'
    ],
    url: 'https://storeflow-demo.com',
    tags: ['Next.js', 'TypeScript', 'Python', 'SQL', 'Tailwind'],
    screenshots: []
  }
];

const SAMPLE_SERVICES = [
  {
    id: 's1',
    title: 'Mobile App Development',
    description: 'Native-grade cross-platform mobile applications built with Flutter and Dart, delivering smooth UI/UX for iOS and Android.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>'
  },
  {
    id: 's2',
    title: 'Website Development',
    description: 'Responsive, high-performance websites and web applications using modern frameworks, clean architecture, and robust backends.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>'
  },
  {
    id: 's3',
    title: 'Custom CMS & Admin Dashboards',
    description: 'Tailored content management systems and administrative dashboards with intuitive interfaces and powerful data visualization.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
  },
  {
    id: 's4',
    title: 'Educational Platforms',
    description: 'Interactive learning management systems and educational platforms with progress tracking, assessments, and engaging content delivery.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>'
  }
];

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  langToggle: $('#langToggle'),
  projectsGrid: $('#projectsGrid'),
  servicesGrid: $('#servicesGrid'),
  projectDetail: $('#projectDetail'),
  viewProjects: $('#viewProjects'),
  viewServices: $('#viewServices'),
  viewProjectDetail: $('#viewProjectDetail'),
  viewContact: $('#viewContact'),
  segBtns: $$('.seg-btn'),
  floatingNavItems: $$('.floating-nav-item'),
  profileAvatar: $('#profileAvatar'),
  adminDashboard: $('#adminDashboard'),
  dashboardClose: $('#dashboardClose'),
  dashboardTabs: $$('.dashboard-tab'),
  dpanelProjects: $('#dpanelProjects'),
  dpanelServices: $('#dpanelServices'),
  dashboardProjects: $('#dashboardProjects'),
  dashboardServices: $('#dashboardServices'),
  fabAdd: $('#fabAdd'),
  projectFormOverlay: $('#projectFormOverlay'),
  projectFormClose: $('#projectFormClose'),
  projectForm: $('#projectForm'),
  projectFormTitle: $('#projectFormTitle'),
  projectEditId: $('#projectEditId'),
  ptagCheckboxes: $('#ptagCheckboxes'),
  serviceFormOverlay: $('#serviceFormOverlay'),
  serviceFormClose: $('#serviceFormClose'),
  serviceForm: $('#serviceForm'),
  serviceFormTitle: $('#serviceFormTitle'),
  serviceEditId: $('#serviceEditId'),
  termsModal: $('#termsModal'),
  termsCloseBtn: $('#termsCloseBtn'),
  contactForm: $('#contactForm')
};

function switchView(view) {
  if (view === 'project-detail') {
    dom.viewProjects.classList.remove('active');
    dom.viewServices.classList.remove('active');
    dom.viewProjectDetail.classList.add('active');
    dom.viewContact.classList.remove('active');
    state.currentView = 'project-detail';
    updateNavActive(null);
    return;
  }

  const viewMap = {
    projects: dom.viewProjects,
    services: dom.viewServices,
    contact: dom.viewContact
  };

  Object.entries(viewMap).forEach(([key, el]) => {
    el.classList.toggle('active', key === view);
  });

  dom.viewProjectDetail.classList.remove('active');
  state.currentView = view;
  updateNavActive(view);
}

function updateNavActive(view) {
  dom.segBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
  dom.floatingNavItems.forEach(item => {
    item.classList.toggle('active', item.dataset.view === view);
  });
}

function setupNavigation() {
  dom.segBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      if (view === 'projects' || view === 'services') {
        switchView(view);
      }
    });
  });

  dom.floatingNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const view = item.dataset.view;
      if (view === 'terms') {
        openTermsModal();
      } else {
        switchView(view);
      }
    });
  });
}

function openTermsModal() {
  dom.termsModal.classList.add('open');
}

function closeTermsModal() {
  dom.termsModal.classList.remove('open');
}

dom.termsCloseBtn.addEventListener('click', closeTermsModal);
const modalXClose = document.getElementById('modalXClose');
if (modalXClose) modalXClose.addEventListener('click', closeTermsModal);
dom.termsModal.addEventListener('click', (e) => {
  if (e.target === dom.termsModal) closeTermsModal();
});

function renderProjects(projects) {
  if (!dom.projectsGrid) return;
  if (projects.length === 0) {
    dom.projectsGrid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px 0;">' + t('noProjects') + '</p>';
    return;
  }

  dom.projectsGrid.innerHTML = projects.map(p => {
    const thumbStyle = p.screenshots && p.screenshots.length > 0
      ? `style="background-image: url('${escapeHtml(p.screenshots[0])}'); background-size: cover; background-position: center; filter: none;"`
      : '';
    return `
    <article class="project-card" data-project-id="${p.id}">
      <div class="project-card-thumb" ${thumbStyle}></div>
      <div class="project-card-body">
        <span class="project-card-badge">${t('featuredProject')}</span>
        <h3 class="project-card-title">${escapeHtml(p.title)}</h3>
        <p class="project-card-desc">${escapeHtml(truncateText(p.description, 120))}</p>
        <div class="project-card-tags">
          ${p.tags.map(tag => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('')}
        </div>
        <span class="project-card-link">${t('viewProject')}</span>
      </div>
    </article>
  `;
  }).join('');

  dom.projectsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (card) {
      const id = card.dataset.projectId;
      if (id) showProjectDetail(id);
    }
  });
}

function renderServices(services) {
  if (!dom.servicesGrid) return;
  if (services.length === 0) {
    dom.servicesGrid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px 0;">' + t('noServices') + '</p>';
    return;
  }

  dom.servicesGrid.innerHTML = services.map(s => `
    <div class="service-card glass">
      <div class="service-icon">${s.icon}</div>
      <h3 class="service-title">${escapeHtml(s.title)}</h3>
      <p class="service-desc">${escapeHtml(s.description)}</p>
    </div>
  `).join('');
}

function showProjectDetail(id) {
  const project = state.projects.find(p => p.id === id);
  if (!project) return;

  state.currentProjectId = id;
  const featuresHtml = project.features && project.features.length > 0
    ? `<ul class="detail-features">${project.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
    : '';

  const tagsHtml = project.tags && project.tags.length > 0
    ? `<div class="detail-tags">${project.tags.map(t => `<span class="tag-pill highlight">${escapeHtml(t)}</span>`).join('')}</div>`
    : '';

  const screenshotsHtml = project.screenshots && project.screenshots.length > 0
    ? `<div class="detail-screenshots">${project.screenshots.map(url =>
        `<img src="${escapeHtml(url)}" alt="Project screenshot" class="detail-screenshot" />`
      ).join('')}</div>`
    : '';

  dom.projectDetail.innerHTML = `
    <button class="detail-back" id="detailBack">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
    </button>
    <span class="detail-featured">${t('featuredProject')}</span>
    <h2 class="detail-title"><span class="detail-title-accent">${escapeHtml(project.title)}</span></h2>
    <p style="color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem;">${escapeHtml(project.description)}</p>
    ${screenshotsHtml}
    ${featuresHtml}
    ${tagsHtml}
    <a href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" class="btn-gradient detail-visit">${t('visitWebsite')}</a>
  `;

  const backBtn = dom.projectDetail.querySelector('#detailBack');
  if (backBtn) {
    backBtn.addEventListener('click', () => switchView('projects'));
  }

  switchView('project-detail');
}

if (dom.contactForm) {
  dom.contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    }).then(res => {
      if (res.ok) {
        alert(t('contactAlert', { name: form.querySelector('input[name="name"]').value }));
        form.reset();
      } else {
        alert('Oops! There was a problem submitting your form.');
      }
    }).catch(() => {
      alert('Oops! There was a problem submitting your form.');
    });
  });
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function truncateText(str, maxLen) {
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
}

function generateId(prefix) {
  return (prefix || 'x') + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

function applyLanguage() {
  const lang = state.lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  localStorage.setItem('mo_portfolio_lang', lang);

  if (dom.langToggle) {
    dom.langToggle.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (LANG[lang] && LANG[lang][key]) {
      el.textContent = LANG[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (LANG[lang] && LANG[lang][key]) {
      el.innerHTML = LANG[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (LANG[lang] && LANG[lang][key]) {
      el.placeholder = LANG[lang][key];
    }
  });

  renderProjects(state.projects);
  renderServices(state.services);
  if (state.isDashboardOpen) {
    renderDashboardProjects(state.projects);
    renderDashboardServices(state.services);
  }
  if (state.currentView === 'project-detail' && state.currentProjectId) {
    showProjectDetail(state.currentProjectId);
  }
}

dom.profileAvatar.addEventListener('click', () => {
  if (state.isAuthenticated) {
    toggleDashboard(true);
    return;
  }

  const passcode = prompt('Enter administrator passcode:');
  if (passcode === null) return;

  if (passcode === '1720') {
    state.isAuthenticated = true;
    toggleDashboard(true);
  } else {
    alert('Incorrect passcode. Access denied.');
  }
});

function toggleDashboard(open) {
  state.isDashboardOpen = open;
  dom.adminDashboard.classList.toggle('open', open);
  if (open) {
    renderDashboardProjects(state.projects);
    renderDashboardServices(state.services);
  }
}

dom.dashboardClose.addEventListener('click', () => toggleDashboard(false));

dom.dashboardTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const dtab = tab.dataset.dtab;
    dom.dashboardTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    dom.dpanelProjects.classList.toggle('active', dtab === 'projects');
    dom.dpanelServices.classList.toggle('active', dtab === 'services');
    state.activeDashboardTab = dtab;
  });
});

function renderDashboardProjects(projects) {
  if (!dom.dashboardProjects) return;
  if (projects.length === 0) {
    dom.dashboardProjects.innerHTML = '<p style="color: var(--text-muted); padding: 20px 0; text-align: center;">' + t('noProjectsAdmin') + '</p>';
    return;
  }

  dom.dashboardProjects.innerHTML = projects.map(p => {
    const tags = p.tags ? p.tags.join(', ') : '';
    return `
      <div class="dashboard-project-item" data-project-id="${p.id}">
        <div class="item-info">
          <div class="item-title">${escapeHtml(p.title)}</div>
          <div class="item-date">${escapeHtml(tags)}</div>
        </div>
        <div class="dashboard-item-actions">
          <button class="item-edit" data-project-id="${p.id}">${t('edit')}</button>
          <button class="item-delete" data-project-id="${p.id}">${t('delete')}</button>
        </div>
      </div>
    `;
  }).join('');

  dom.dashboardProjects.querySelectorAll('.item-edit').forEach(btn => {
    btn.addEventListener('click', () => openProjectEdit(btn.dataset.projectId));
  });
  dom.dashboardProjects.querySelectorAll('.item-delete').forEach(btn => {
    btn.addEventListener('click', () => deleteProject(btn.dataset.projectId));
  });
}

function openProjectEdit(id) {
  const project = state.projects.find(p => p.id === id);
  if (!project) return;

  state.projectEditId = id;
  dom.projectFormTitle.textContent = 'Edit Project';
  dom.projectEditId.value = id;
  dom.projectForm.querySelector('[name="title"]').value = project.title;
  dom.projectForm.querySelector('[name="description"]').value = project.description;
  dom.projectForm.querySelector('[name="url"]').value = project.url;
  dom.projectForm.querySelector('[name="features"]').value = (project.features || []).join('\n');

  dom.ptagCheckboxes.querySelectorAll('input[name="tags"]').forEach(cb => {
    cb.checked = project.tags && project.tags.includes(cb.value);
  });

  dom.projectFormOverlay.classList.add('open');
}

async function addProject(projectData) {
  const newProject = {
    id: projectData.id || generateId('p'),
    title: projectData.title,
    description: projectData.description,
    features: projectData.features || [],
    url: projectData.url,
    tags: projectData.tags || [],
    screenshots: projectData.screenshots || [],
    createdAt: new Date().toISOString()
  };

  state.projects.unshift(newProject);
  await persistProjects(state.projects);
  renderProjects(state.projects);
  renderDashboardProjects(state.projects);
}

async function updateProject(id, projectData) {
  const idx = state.projects.findIndex(p => p.id === id);
  if (idx === -1) return;

  state.projects[idx] = {
    ...state.projects[idx],
    title: projectData.title,
    description: projectData.description,
    url: projectData.url,
    tags: projectData.tags || [],
    features: projectData.features || state.projects[idx].features,
    screenshots: projectData.screenshots || state.projects[idx].screenshots || []
  };

  await persistProjects(state.projects);
  renderProjects(state.projects);
  renderDashboardProjects(state.projects);
}

async function deleteProject(id) {
  if (!confirm('Delete this project permanently?')) return;
  state.projects = state.projects.filter(p => p.id !== id);

  if (supabaseClient) {
    const { error } = await supabaseClient
      .from('projects')
      .delete()
      .eq('id', id);
    if (error) console.warn('Supabase project delete error:', error);
  }

  await persistProjects(state.projects);
  renderProjects(state.projects);
  renderDashboardProjects(state.projects);
}

function renderDashboardServices(services) {
  if (!dom.dashboardServices) return;
  if (services.length === 0) {
    dom.dashboardServices.innerHTML = '<p style="color: var(--text-muted); padding: 20px 0; text-align: center;">' + t('noServicesAdmin') + '</p>';
    return;
  }

  dom.dashboardServices.innerHTML = services.map(s => `
    <div class="dashboard-project-item" data-service-id="${s.id}">
      <div class="item-info">
        <div class="item-title">${escapeHtml(s.title)}</div>
        <div class="item-date">${escapeHtml(truncateText(s.description, 80))}</div>
      </div>
      <div class="dashboard-item-actions">
        <button class="item-edit" data-service-id="${s.id}">${t('edit')}</button>
        <button class="item-delete" data-service-id="${s.id}">${t('delete')}</button>
      </div>
    </div>
  `).join('');

  dom.dashboardServices.querySelectorAll('.item-edit').forEach(btn => {
    btn.addEventListener('click', () => openServiceEdit(btn.dataset.serviceId));
  });
  dom.dashboardServices.querySelectorAll('.item-delete').forEach(btn => {
    btn.addEventListener('click', () => deleteService(btn.dataset.serviceId));
  });
}

function openServiceEdit(id) {
  const service = state.services.find(s => s.id === id);
  if (!service) return;

  state.serviceEditId = id;
  dom.serviceFormTitle.textContent = 'Edit Service';
  dom.serviceEditId.value = id;
  dom.serviceForm.querySelector('[name="serviceTitle"]').value = service.title;
  dom.serviceForm.querySelector('[name="serviceDesc"]').value = service.description;
  dom.serviceForm.querySelector('[name="serviceIcon"]').value = service.icon;

  dom.serviceFormOverlay.classList.add('open');
}

function addService(serviceData) {
  const newService = {
    id: generateId('s'),
    title: serviceData.title,
    description: serviceData.description,
    icon: serviceData.icon || '',
    createdAt: new Date().toISOString()
  };

  state.services.push(newService);
  persistServices(state.services);
  renderServices(state.services);
  renderDashboardServices(state.services);
}

function updateService(id, serviceData) {
  const idx = state.services.findIndex(s => s.id === id);
  if (idx === -1) return;

  state.services[idx] = {
    ...state.services[idx],
    title: serviceData.title,
    description: serviceData.description,
    icon: serviceData.icon || state.services[idx].icon
  };

  persistServices(state.services);
  renderServices(state.services);
  renderDashboardServices(state.services);
}

async function deleteService(id) {
  if (!confirm('Delete this service permanently?')) return;
  state.services = state.services.filter(s => s.id !== id);

  if (supabaseClient) {
    const { error } = await supabaseClient
      .from('services')
      .delete()
      .eq('id', id);
    if (error) console.warn('Supabase service delete error:', error);
  }

  await persistServices(state.services);
  renderServices(state.services);
  renderDashboardServices(state.services);
}

dom.fabAdd.addEventListener('click', () => {
  if (state.activeDashboardTab === 'projects') {
    state.projectEditId = null;
    dom.projectFormTitle.textContent = 'Add New Project';
    dom.projectEditId.value = '';
    dom.projectForm.reset();
    dom.projectFormOverlay.classList.add('open');
  } else {
    state.serviceEditId = null;
    dom.serviceFormTitle.textContent = 'Add New Service';
    dom.serviceEditId.value = '';
    dom.serviceForm.reset();
    dom.serviceFormOverlay.classList.add('open');
  }
});

dom.projectFormClose.addEventListener('click', () => {
  dom.projectFormOverlay.classList.remove('open');
});

dom.projectFormOverlay.addEventListener('click', (e) => {
  if (e.target === dom.projectFormOverlay) {
    dom.projectFormOverlay.classList.remove('open');
  }
});

dom.projectForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const editId = dom.projectEditId.value;
  const title = fd.get('title');
  const description = fd.get('description');
  const url = fd.get('url');
  const featuresRaw = fd.get('features') || '';
  const features = featuresRaw.split('\n').map(f => f.trim()).filter(Boolean);
  const tagInputs = dom.ptagCheckboxes.querySelectorAll('input[name="tags"]:checked');
  const tags = Array.from(tagInputs).map(inp => inp.value);
  const fileInput = e.target.querySelector('input[name="screenshots"]');
  const files = fileInput ? fileInput.files : null;

  const projectId = editId || generateId('p');
  const uploadedUrls = files && files.length > 0
    ? await uploadScreenshots(files, projectId)
    : null;

  if (editId) {
    const existing = state.projects.find(p => p.id === editId);
    const screenshots = uploadedUrls !== null
      ? [...(existing?.screenshots || []), ...uploadedUrls]
      : undefined;
    console.log('Persisting screenshots to DB:', screenshots);
    await updateProject(editId, { title, description, url, tags, features, screenshots });
  } else {
    console.log('Persisting screenshots to DB:', uploadedUrls);
    await addProject({ title, description, url, tags, features, screenshots: uploadedUrls || [], id: projectId });
  }

  dom.projectForm.reset();
  dom.projectFormOverlay.classList.remove('open');
});

dom.serviceFormClose.addEventListener('click', () => {
  dom.serviceFormOverlay.classList.remove('open');
});

dom.serviceFormOverlay.addEventListener('click', (e) => {
  if (e.target === dom.serviceFormOverlay) {
    dom.serviceFormOverlay.classList.remove('open');
  }
});

dom.serviceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const editId = dom.serviceEditId.value;
  const title = fd.get('serviceTitle');
  const description = fd.get('serviceDesc');
  const icon = fd.get('serviceIcon');

  if (editId) {
    updateService(editId, { title, description, icon });
  } else {
    addService({ title, description, icon });
  }

  dom.serviceForm.reset();
  dom.serviceFormOverlay.classList.remove('open');
});

async function uploadScreenshots(files, projectId) {
  if (!supabaseClient || !files || !files.length) return [];

  const urls = [];
  for (const file of files) {
    const filePath = `projects/${projectId}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const { error } = await supabaseClient.storage
      .from('project-screenshots')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.warn('Screenshot upload failed:', error.message);
      continue;
    }

    const { data: { publicUrl } } = supabaseClient.storage
      .from('project-screenshots')
      .getPublicUrl(filePath);

    urls.push(publicUrl);
  }
  return urls;
}

async function persistProjects(projects) {
  saveToStorage('mo_portfolio_projects', projects);
  if (!supabaseClient) return;

  try {
    const payload = projects.map(p => ({
      id: p.id,
      title: p.title,
      description: p.description,
      features: p.features || [],
      url: p.url,
      tags: p.tags || [],
      screenshots: p.screenshots || [],
      created_at: p.createdAt || new Date().toISOString()
    }));

    const { error } = await supabaseClient
      .from('projects')
      .upsert(payload, { onConflict: 'id' });

    if (error) console.warn('Supabase projects upsert error:', error);
  } catch (e) {
    console.warn('Supabase projects sync failed:', e);
  }
}

async function persistServices(services) {
  saveToStorage('mo_portfolio_services', services);
  if (!supabaseClient) return;

  try {
    const payload = services.map(s => ({
      id: s.id,
      title: s.title,
      description: s.description,
      icon: s.icon || '',
      created_at: s.createdAt || new Date().toISOString()
    }));

    const { error } = await supabaseClient
      .from('services')
      .upsert(payload, { onConflict: 'id' });

    if (error) console.warn('Supabase services upsert error:', error);
  } catch (e) {
    console.warn('Supabase services sync failed:', e);
  }
}

async function loadData() {

  let projects = [];
  if (supabaseClient) {
    try {
      const { data } = await supabaseClient
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (data && data.length > 0) {
        projects = data.map(d => ({
          id: d.id,
          title: d.title,
          description: d.description,
          features: d.features || [],
          url: d.url,
          tags: d.tags || [],
          screenshots: d.screenshots || [],
          createdAt: d.created_at
        }));
        console.log('Projects loaded from Supabase, screenshots fields:', projects.map(p => ({ id: p.id, screenshots: p.screenshots })));
      }
    } catch (e) {
      console.warn('Supabase fetch projects failed, using local storage.');
    }
  }

  if (projects.length === 0) {
    projects = loadFromStorage('mo_portfolio_projects') || [];
  }

  if (projects.length === 0) {
    projects = SAMPLE_PROJECTS;
    saveToStorage('mo_portfolio_projects', projects);
  }

  state.projects = projects;
  renderProjects(projects);

  let services = [];
  if (supabaseClient) {
    try {
      const { data } = await supabaseClient
        .from('services')
        .select('*')
        .order('created_at', { ascending: true });
      if (data && data.length > 0) {
        services = data.map(d => ({
          id: d.id,
          title: d.title,
          description: d.description,
          icon: d.icon || '',
          createdAt: d.created_at
        }));
      }
    } catch (e) {
      console.warn('Supabase fetch services failed, using local storage.');
    }
  }

  if (services.length === 0) {
    services = loadFromStorage('mo_portfolio_services') || [];
  }

  if (services.length === 0) {
    services = SAMPLE_SERVICES;
    saveToStorage('mo_portfolio_services', services);
  }

  state.services = services;
  renderServices(services);
}

function switchLanguage(lang) {
  if (lang === state.lang) return;
  const mc = document.querySelector('.main-content');
  if (mc) mc.classList.add('lang-fade');
  setTimeout(() => {
    state.lang = lang;
    applyLanguage();
    if (mc) setTimeout(() => mc.classList.remove('lang-fade'), 50);
  }, 200);
}

if (dom.langToggle) {
  dom.langToggle.addEventListener('click', (e) => {
    const opt = e.target.closest('.lang-option');
    if (!opt) return;
    switchLanguage(opt.dataset.lang);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSupabase();
  setupNavigation();

  const savedLang = localStorage.getItem('mo_portfolio_lang');
  if (savedLang === 'ar' || savedLang === 'en') {
    state.lang = savedLang;
  }

  loadData();
  applyLanguage();
});
