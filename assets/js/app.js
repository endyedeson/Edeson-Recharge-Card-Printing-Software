/**
 * EDESON RECHARGE CARD PRINTING SOFTWARE
 * Shared frontend shell & interactions (no backend)
 */
(function () {
  'use strict';

  const APP = {
    name: 'EDESON',
    fullName: 'EDESON RECHARGE CARD PRINTING SOFTWARE',
    user: { name: 'Endy Edeson', role: 'Administrator', initials: 'EE' },
    storageKey: 'edeson_demo_state'
  };

  function getPage() {
    const path = window.location.pathname;
    return path.split('/').pop() || 'index.html';
  }

  function inAdmin() {
    return window.location.pathname.indexOf('/admin/') !== -1;
  }

  function prefix() {
    // pages are in /pages or /admin; assets referenced relatively as ../assets
    return inAdmin() ? '../' : '../';
  }

  function pageUrl(file) {
    if (inAdmin()) return file; // admin to admin
    return file;
  }
  function userPage(file) { return (inAdmin() ? '../pages/' : '') + file; }
  function adminPage(file) { return (inAdmin() ? '' : '../admin/') + file; }
  function relToRoot(file) { return (inAdmin() ? '../' : '../') + file; }

  // ---------- Icons (Font Awesome classes) ----------
  const icons = {
    dashboard: 'fa-solid fa-house',
    fund: 'fa-solid fa-wallet',
    print: 'fa-solid fa-print',
    inventory: 'fa-solid fa-boxes-stacked',
    transactions: 'fa-solid fa-receipt',
    walletHistory: 'fa-solid fa-clock-rotate-left',
    reports: 'fa-solid fa-chart-column',
    settings: 'fa-solid fa-gear',
    faq: 'fa-solid fa-circle-question',
    downloads: 'fa-solid fa-download',
    logout: 'fa-solid fa-right-from-bracket',
    users: 'fa-solid fa-users',
    funding: 'fa-solid fa-hand-holding-dollar',
    networks: 'fa-solid fa-tower-cell',
    denom: 'fa-solid fa-tags',
    logs: 'fa-solid fa-list-check',
    admin: 'fa-solid fa-shield-halved',
    import: 'fa-solid fa-file-import'
  };

  function getUserMenu() {
    const p = inAdmin() ? '../pages/' : '';
    const a = inAdmin() ? '' : '../admin/';
    return [
      { type: 'link', id: 'dashboard', label: 'Edeson Dashboard', icon: icons.dashboard, href: p + 'dashboard.html' },
      { type: 'link', id: 'fund-wallet', label: 'Fund Wallet', icon: icons.fund, href: p + 'fund-wallet.html' },
      { type: 'link', id: 'print-cards', label: 'Print Recharge Cards', icon: icons.print, href: p + 'print-cards.html' },
      { type: 'link', id: 'inventory', label: 'PIN Inventory', icon: icons.inventory, href: p + 'inventory.html' },
      { type: 'link', id: 'import-pins', label: 'Import PINs', icon: icons.import, href: p + 'import-pins.html' },
      { type: 'link', id: 'printing-history', label: 'Printing History', icon: 'fa-solid fa-clock-rotate-left', href: p + 'printing-history.html' },
      { type: 'link', id: 'transactions', label: 'Transactions History', icon: icons.transactions, href: p + 'transactions.html' },
      { type: 'link', id: 'wallet-history', label: 'Wallet Funding History', icon: icons.walletHistory, href: p + 'wallet-history.html' },
      { type: 'link', id: 'reports', label: 'Reports', icon: icons.reports, href: p + 'reports.html' },
      { type: 'link', id: 'settings', label: 'Settings', icon: icons.settings, href: p + 'settings.html' },
      { type: 'link', id: 'faq', label: 'FAQs', icon: icons.faq, href: p + 'faq.html' },
      { type: 'link', id: 'downloads', label: 'Downloads', icon: icons.downloads, href: '#', action: 'downloads' },
      { type: 'link', id: 'admin-link', label: 'Admin Panel', icon: icons.admin, href: a + 'dashboard.html' },
      { type: 'link', id: 'logout', label: 'Logout', icon: icons.logout, href: p + 'login.html', action: 'logout' }
    ];
  }

  function getAdminMenu() {
    const p = inAdmin() ? '../pages/' : '';
    const a = inAdmin() ? '' : '../admin/';
    return [
      { type: 'link', id: 'admin-dashboard', label: 'Dashboard', icon: icons.dashboard, href: a + 'dashboard.html' },
      { type: 'link', id: 'admin-users', label: 'Manage Users', icon: icons.users, href: a + 'users.html' },
      { type: 'link', id: 'admin-inventory', label: 'PIN Inventory', icon: icons.inventory, href: a + 'inventory.html' },
      { type: 'link', id: 'admin-import', label: 'Import PINs', icon: icons.import || 'fa-solid fa-file-import', href: a + 'import-pins.html' },
      { type: 'link', id: 'admin-wallet', label: 'Wallet Management', icon: icons.fund, href: a + 'wallet.html' },
      { type: 'link', id: 'admin-funding', label: 'Funding Requests', icon: icons.funding, href: a + 'funding-requests.html' },
      { type: 'link', id: 'admin-transactions', label: 'Transactions', icon: icons.transactions, href: a + 'transactions.html' },
      { type: 'link', id: 'admin-networks', label: 'Network Management', icon: icons.networks, href: a + 'networks.html' },
      { type: 'link', id: 'admin-denominations', label: 'Denominations', icon: icons.denom, href: a + 'denominations.html' },
      { type: 'link', id: 'admin-reports', label: 'Reports', icon: icons.reports, href: a + 'reports.html' },
      { type: 'link', id: 'admin-logs', label: 'Activity Logs', icon: icons.logs, href: a + 'activity-logs.html' },
      { type: 'link', id: 'admin-settings', label: 'Settings', icon: icons.settings, href: a + 'settings.html' },
      { type: 'link', id: 'back-user', label: 'User Dashboard', icon: icons.dashboard, href: p + 'dashboard.html' },
      { type: 'link', id: 'logout', label: 'Logout', icon: icons.logout, href: p + 'login.html', action: 'logout' }
    ];
  }

  function getActiveId() {
    const body = document.body;
    if (body.dataset.activePage) return body.dataset.activePage;
    const page = getPage().replace('.html', '');
    return page;
  }

  function isGroupActive(group, activeId) {
    return group.children.some(c => c.id === activeId || (c.match && c.match.includes(activeId)));
  }

  function renderSidebar() {
    const mount = document.getElementById('appSidebar');
    if (!mount) return;
    const menu = inAdmin() ? getAdminMenu() : getUserMenu();
    const activeId = getActiveId();
    const homeHref = inAdmin() ? 'dashboard.html' : 'dashboard.html';

    const itemsHtml = menu.map(item => {
      if (item.type === 'group') {
        const open = isGroupActive(item, activeId);
        const sub = item.children.map(ch => {
          const active = ch.id === activeId ? 'active' : '';
          return `<li><a href="${ch.href}" class="${active}" data-page-id="${ch.id}">${ch.label}</a></li>`;
        }).join('');
        return `
          <li class="menu-item ${open ? 'open' : ''}" data-group="${item.id}">
            <button type="button" class="menu-link ${open ? 'active' : ''} submenu-toggle" aria-expanded="${open ? 'true' : 'false'}">
              <span class="menu-icon"><i class="${item.icon}"></i></span>
              <span class="menu-text">${item.label}</span>
              <span class="menu-caret"><i class="fa-solid fa-chevron-down"></i></span>
            </button>
            <ul class="submenu">${sub}</ul>
          </li>`;
      }
      const active = item.id === activeId ? 'active' : '';
      const actionAttr = item.action ? ` data-action="${item.action}"` : '';
      return `
        <li class="menu-item">
          <a class="menu-link ${active}" href="${item.href}" data-page-id="${item.id}"${actionAttr}>
            <span class="menu-icon"><i class="${item.icon}"></i></span>
            <span class="menu-text">${item.label}</span>
          </a>
        </li>`;
    }).join('');

    mount.innerHTML = `
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-brand">
          <div class="brand-logo">E</div>
          <div class="brand-text">
            <span class="brand-name">EDESON</span>
            <span class="brand-sub">Recharge Card Printing<br>Software</span>
          </div>
        </div>
        <ul class="sidebar-menu">
          <li class="menu-label">${inAdmin() ? 'Administration' : 'Main Menu'}</li>
          ${itemsHtml}
        </ul>
        <div class="sidebar-footer">
          <div>&copy; 2026 Edeson</div>
          <div>v1.0 Frontend Demo</div>
        </div>
      </aside>
      <div class="sidebar-overlay" id="sidebarOverlay"></div>
    `;
  }

  function renderTopbar() {
    const mount = document.getElementById('appTopbar');
    if (!mount) return;
    const title = document.body.dataset.pageTitle || 'Dashboard';
    const profileHref = inAdmin() ? 'settings.html' : 'settings.html';
    const loginHref = inAdmin() ? '../pages/login.html' : 'login.html';
    const homeHref = inAdmin() ? 'dashboard.html' : 'dashboard.html';
    const section = inAdmin() ? 'Admin' : 'Workspace';

    mount.innerHTML = `
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="sidebar-toggle" id="sidebarToggle" aria-label="Open navigation menu" aria-controls="sidebar">
            <i class="fa-solid fa-bars"></i>
          </button>
          <div class="breadcrumb-wrap" aria-label="Breadcrumb">
            <a href="${homeHref}" class="breadcrumb-home"><i class="fa-solid fa-house"></i></a>
            <span class="breadcrumb-sep">/</span>
            <span class="breadcrumb-section">${escapeHtml(section)}</span>
            <span class="breadcrumb-sep">/</span>
            <span class="breadcrumb-current">${escapeHtml(title)}</span>
          </div>
        </div>

        <div class="topbar-center">
          <a class="header-brand" href="${homeHref}" aria-label="EDESON home">
            <span class="header-logo-mark">E</span>
            <span class="header-brand-text">
              <span class="brand-app-name">EDESON RECHARGE CARD PRINTING SOFTWARE</span>
              <span class="brand-app-name-short">EDESON RCPS</span>
              <span class="brand-app-name-mobile">EDESON</span>
            </span>
          </a>
        </div>

        <div class="topbar-right">
          <div class="ed-dropdown">
            <button type="button" class="topbar-btn" id="notificationBtn" aria-label="Notifications" aria-haspopup="true">
              <i class="fa-regular fa-bell"></i>
              <span class="notification-dot"></span>
            </button>
            <div class="ed-dropdown-menu notif-menu" id="notificationMenu">
              <div class="notif-header">Notifications</div>
              <div class="notif-item">
                <div class="notif-icon"><i class="fa-solid fa-wallet"></i></div>
                <div class="notif-text">
                  <p>Wallet balance is low. Consider funding your wallet.</p>
                  <span>Just now (demo)</span>
                </div>
              </div>
              <div class="notif-item">
                <div class="notif-icon success"><i class="fa-solid fa-circle-check"></i></div>
                <div class="notif-text">
                  <p>Frontend demo loaded successfully.</p>
                  <span>Today</span>
                </div>
              </div>
              <div class="notif-item">
                <div class="notif-icon warn"><i class="fa-solid fa-print"></i></div>
                <div class="notif-text">
                  <p>No printing activity yet. Start by importing PINs.</p>
                  <span>Sample notification</span>
                </div>
              </div>
            </div>
          </div>

          <div class="ed-dropdown">
            <button type="button" class="profile-trigger" id="profileBtn" aria-haspopup="true" aria-label="User menu">
              <span class="avatar">${APP.user.initials}</span>
              <span class="profile-meta">
                <span class="name">${escapeHtml(APP.user.name)}</span>
                <span class="role">${inAdmin() ? 'Administrator' : 'User'}</span>
              </span>
              <i class="fa-solid fa-chevron-down profile-chevron"></i>
            </button>
            <div class="ed-dropdown-menu" id="profileMenu">
              <a class="ed-dropdown-item" href="${profileHref}"><i class="fa-regular fa-user"></i> My Profile</a>
              <a class="ed-dropdown-item" href="${profileHref}#password"><i class="fa-solid fa-lock"></i> Change Password</a>
              <div class="dropdown-divider"></div>
              <a class="ed-dropdown-item logout-item" href="${loginHref}" data-action="logout"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function initSidebar() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (!toggle || !sidebar) return;

    toggle.addEventListener('click', function () {
      if (window.innerWidth >= 992) {
        document.body.classList.toggle('sidebar-collapsed');
        localStorage.setItem('edeson_sidebar_collapsed', document.body.classList.contains('sidebar-collapsed') ? '1' : '0');
      } else {
        sidebar.classList.toggle('show');
        overlay && overlay.classList.toggle('show');
      }
    });

    overlay && overlay.addEventListener('click', function () {
      sidebar.classList.remove('show');
      overlay.classList.remove('show');
    });

    // restore collapsed state on desktop
    if (window.innerWidth >= 992 && localStorage.getItem('edeson_sidebar_collapsed') === '1') {
      document.body.classList.add('sidebar-collapsed');
    }

    // submenu toggles
    document.querySelectorAll('.submenu-toggle').forEach(btn => {
      btn.addEventListener('click', function () {
        const item = btn.closest('.menu-item');
        const wasOpen = item.classList.contains('open');
        // close other groups
        document.querySelectorAll('.menu-item.open').forEach(i => { if (i !== item) i.classList.remove('open'); });
        item.classList.toggle('open', !wasOpen);
        btn.setAttribute('aria-expanded', String(!wasOpen));
      });
    });

    // close mobile sidebar on nav click
    sidebar.querySelectorAll('a.menu-link, .submenu a').forEach(a => {
      a.addEventListener('click', function () {
        if (window.innerWidth < 992) {
          sidebar.classList.remove('show');
          overlay && overlay.classList.remove('show');
        }
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 992) {
        sidebar.classList.remove('show');
        overlay && overlay.classList.remove('show');
      } else {
        document.body.classList.remove('sidebar-collapsed');
      }
    });
  }

  function initDropdowns() {
    const pairs = [
      { btn: 'notificationBtn', menu: 'notificationMenu' },
      { btn: 'profileBtn', menu: 'profileMenu' }
    ];
    pairs.forEach(p => {
      const btn = document.getElementById(p.btn);
      const menu = document.getElementById(p.menu);
      if (!btn || !menu) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isOpen = menu.classList.contains('show');
        closeAllDropdowns();
        if (!isOpen) menu.classList.add('show');
      });
    });

    document.addEventListener('click', closeAllDropdowns);
    document.querySelectorAll('.ed-dropdown-menu').forEach(menu => {
      menu.addEventListener('click', function (e) { e.stopPropagation(); });
    });
  }

  function closeAllDropdowns() {
    document.querySelectorAll('.ed-dropdown-menu.show').forEach(m => m.classList.remove('show'));
  }

  // ---------- Toast ----------
  function showToast(title, message, type) {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div');
    t.className = 'toast-ed ' + (type || '');
    t.innerHTML = `<div class="toast-title">${escapeHtml(title)}</div><div class="toast-msg">${escapeHtml(message)}</div>`;
    wrap.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .2s'; }, 2800);
    setTimeout(() => t.remove(), 3100);
  }

  // ---------- Modal helpers ----------
  function openModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.add('show'); document.body.style.overflow = 'hidden'; }
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.remove('show'); if (!document.querySelector('.modal-ed-backdrop.show')) document.body.style.overflow = ''; }
  }
  function initModals() {
    document.querySelectorAll('[data-modal-open]').forEach(btn => {
      btn.addEventListener('click', () => openModal(btn.getAttribute('data-modal-open')));
    });
    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-modal-close')));
    });
    document.querySelectorAll('.modal-ed-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) { backdrop.classList.remove('show'); if (!document.querySelector('.modal-ed-backdrop.show')) document.body.style.overflow = ''; }
      });
    });
  }

  // ---------- Generic UI helpers ----------
  function activateTabFromHash() {
    if (!location.hash) return;
    const raw = location.hash.replace('#', '');
    const aliases = { password: 'tab-password', profile: 'tab-profile', business: 'tab-business', voucher: 'tab-voucher', printing: 'tab-printing', system: 'tab-system' };
    const hash = aliases[raw] || raw;
    const tabBtn = document.querySelector(`[data-tab-target="${hash}"]`);
    if (tabBtn) {
      tabBtn.click();
      return;
    }
    const pane = document.getElementById(hash);
    if (pane && pane.classList.contains('tab-ed-pane')) {
      const group = pane.closest('.card-soft, .settings-wrap, .page-content');
      if (group) {
        group.querySelectorAll('[data-tab-target]').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab-target') === hash));
        group.querySelectorAll('.tab-ed-pane').forEach(p => p.classList.toggle('active', p.id === hash));
      }
    }
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(group => {
      const buttons = group.querySelectorAll('[data-tab-target]');
      buttons.forEach(btn => {
        btn.addEventListener('click', function () {
          const target = btn.getAttribute('data-tab-target');
          const container = group.closest('.card-soft, .page-content, .settings-wrap') || document;
          buttons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          container.querySelectorAll('.tab-ed-pane').forEach(pane => {
            pane.classList.toggle('active', pane.id === target);
          });
        });
      });
    });

    activateTabFromHash();
    window.addEventListener('hashchange', activateTabFromHash);
  }

  function initFaq() {
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', function () {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        const container = item.closest('.faq-list');
        if (container) container.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        item.classList.toggle('open', !wasOpen);
      });
    });
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach(btn => {
      btn.addEventListener('click', function () {
        const input = document.getElementById(btn.getAttribute('data-toggle-password'));
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.innerHTML = show ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    });
  }

  function initFileInputs() {
    document.querySelectorAll('.upload-dropzone input[type="file"]').forEach(input => {
      const zone = input.closest('.upload-dropzone');
      const targetId = input.getAttribute('data-file-target');
      const target = targetId ? document.getElementById(targetId) : zone.parentElement.querySelector('.file-selected');

      const update = () => {
        if (!target) return;
        if (input.files && input.files.length) {
          const f = input.files[0];
          target.classList.add('show');
          const nameEl = target.querySelector('.file-name');
          const metaEl = target.querySelector('.file-meta');
          if (nameEl) nameEl.textContent = f.name;
          if (metaEl) metaEl.textContent = formatBytes(f.size);
          if (!nameEl) target.innerHTML = `<i class="fa-solid fa-file"></i> <span class="file-name">${escapeHtml(f.name)}</span> <span class="file-meta">${formatBytes(f.size)}</span>`;
        } else {
          target.classList.remove('show');
        }
      };
      input.addEventListener('change', update);

      if (zone) {
        ['dragenter', 'dragover'].forEach(evt => zone.addEventListener(evt, e => { e.preventDefault(); zone.classList.add('dragover'); }));
        ['dragleave', 'drop'].forEach(evt => zone.addEventListener(evt, e => { e.preventDefault(); zone.classList.remove('dragover'); }));
      }
    });

    // generic standalone file inputs
    document.querySelectorAll('input[type="file"][data-display-target]').forEach(input => {
      input.addEventListener('change', function () {
        const el = document.getElementById(input.getAttribute('data-display-target'));
        if (el && input.files.length) el.textContent = input.files[0].name;
      });
    });
  }

  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  function initLogoutLinks() {
    document.querySelectorAll('[data-action="logout"]').forEach(el => {
      el.addEventListener('click', function (e) {
        // Frontend-only demo: clear demo session flag and go to login
        localStorage.removeItem('edeson_demo_logged_in');
        // let the href navigate naturally
      });
    });

    const downloads = document.querySelector('[data-action="downloads"]');
    if (downloads) {
      downloads.addEventListener('click', function (e) {
        e.preventDefault();
        showToast('Downloads', 'No downloads available in this frontend demo.', 'info');
      });
    }
  }

  function setActiveFromQuery() {
    // handle inventory.html?status=used
    const params = new URLSearchParams(window.location.search);
    if (getPage() === 'inventory.html' && params.get('status') === 'used') {
      document.body.dataset.activePage = 'used-pins';
      document.body.dataset.pageTitle = 'Used PINs';
      document.body.dataset.pageSubtitle = 'View recharge PINs that have already been used';
    }
  }

  function initDemoForms() {
    // Generic demo submit handler for forms marked data-demo-form
    document.querySelectorAll('[data-demo-form]').forEach(form => {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateForm(form)) return;
        const msg = form.getAttribute('data-success-message') || 'Saved successfully (frontend demo).';
        const alert = form.querySelector('.inline-alert');
        if (alert) {
          alert.className = 'inline-alert success show';
          alert.innerHTML = '<i class="fa-solid fa-circle-check"></i><span>' + escapeHtml(msg) + '</span>';
        } else {
          showToast('Success', msg, 'success');
        }
        if (form.hasAttribute('data-reset-on-success')) form.reset();
      });
    });
  }

  function validateForm(form) {
    let ok = true;
    form.querySelectorAll('[data-required]').forEach(field => {
      const val = (field.value || '').trim();
      const err = field.closest('.form-group, .col, .col-md-6, .col-lg-6, .mb-3')?.querySelector('.form-error');
      if (!val) {
        ok = false;
        field.classList.add('is-invalid');
        if (err) { err.textContent = field.getAttribute('data-error') || 'This field is required.'; err.classList.add('show'); }
      } else {
        field.classList.remove('is-invalid');
        if (err) err.classList.remove('show');
      }
    });
    return ok;
  }

  function formatNaira(amount) {
    const n = Number(amount || 0);
    return '₦' + n.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatNairaShort(amount) {
    const n = Number(amount || 0);
    if (Number.isInteger(n)) return '₦' + n.toLocaleString('en-NG');
    return formatNaira(n);
  }

  function todayISO() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function niceDate(iso) {
    if (!iso) return 'N/A';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }

  // ---------- Demo Data ----------
  const demoData = {
    networks: [
      { id: 'mtn', name: 'MTN', color: '#ffcc00', available: 0, printed: 0, lastImport: null, logoClass: 'mtn', logoText: 'MTN' },
      { id: 'airtel', name: 'Airtel', color: '#e60000', available: 0, printed: 0, lastImport: null, logoClass: 'airtel', logoText: '<i class="fa-solid fa-signal" style="font-size:28px;"></i>' },
      { id: 'glo', name: 'Glo', color: '#45b649', available: 0, printed: 0, lastImport: null, logoClass: 'glo', logoText: 'glo' },
      { id: '9mobile', name: '9mobile', color: '#006b53', available: 0, printed: 0, lastImport: null, logoClass: 'mobile9', logoText: '9mobile' }
    ],
    denominations: [50, 100, 200, 500, 1000],
    inventory: [
      { id: 1, network: 'MTN', denomination: 100, pin: '1234-5678-9012-3456', serial: 'MTN-100-0001', status: 'Available', date: '2026-04-01' },
      { id: 2, network: 'MTN', denomination: 200, pin: '2345-6789-0123-4567', serial: 'MTN-200-0002', status: 'Available', date: '2026-04-01' },
      { id: 3, network: 'Airtel', denomination: 100, pin: '3456-7890-1234-5678', serial: 'AIR-100-0001', status: 'Used', date: '2026-03-28' },
      { id: 4, network: 'Glo', denomination: 500, pin: '4567-8901-2345-6789', serial: 'GLO-500-0001', status: 'Available', date: '2026-04-02' },
      { id: 5, network: '9mobile', denomination: 200, pin: '5678-9012-3456-7890', serial: '9MOB-200-0001', status: 'Used', date: '2026-03-25' },
      { id: 6, network: 'MTN', denomination: 500, pin: '6789-0123-4567-8901', serial: 'MTN-500-0003', status: 'Available', date: '2026-04-03' }
    ],
    transactions: [
      { id: 'TRX-10021', date: '2026-04-03', network: 'MTN', denomination: 100, qty: 10, amount: 1000, status: 'Completed' },
      { id: 'TRX-10020', date: '2026-04-02', network: 'Airtel', denomination: 200, qty: 5, amount: 1000, status: 'Completed' },
      { id: 'TRX-10019', date: '2026-04-01', network: 'Glo', denomination: 500, qty: 2, amount: 1000, status: 'Pending' },
      { id: 'TRX-10018', date: '2026-03-30', network: '9mobile', denomination: 100, qty: 20, amount: 2000, status: 'Completed' },
      { id: 'TRX-10017', date: '2026-03-28', network: 'MTN', denomination: 1000, qty: 1, amount: 1000, status: 'Failed' }
    ],
    printingHistory: [
      { ref: 'PRT-20011', network: 'MTN', denomination: 100, qty: 10, date: '2026-04-03', status: 'Printed' },
      { ref: 'PRT-20010', network: 'Airtel', denomination: 200, qty: 5, date: '2026-04-02', status: 'Printed' },
      { ref: 'PRT-20009', network: 'Glo', denomination: 500, qty: 2, date: '2026-04-01', status: 'Pending' }
    ],
    fundingHistory: [
      { date: '2026-04-02', ref: 'FND-3005', amount: 5000, status: 'Approved', action: 'View' },
      { date: '2026-03-29', ref: 'FND-3004', amount: 2000, status: 'Pending', action: 'View' },
      { date: '2026-03-20', ref: 'FND-3003', amount: 10000, status: 'Rejected', action: 'View' }
    ],
    users: [
      { name: 'Endy Edeson', email: 'endy@edesoninfotech.com', role: 'Administrator', status: 'Active', joined: '2026-01-10' },
      { name: 'Chinedu Okafor', email: 'chinedu@example.com', role: 'User', status: 'Active', joined: '2026-03-12' },
      { name: 'Amina Yusuf', email: 'amina@example.com', role: 'User', status: 'Suspended', joined: '2026-03-18' }
    ],
    activityLogs: [
      { time: '2026-04-03 10:24', actor: 'Endy Edeson', action: 'Logged in', detail: 'Frontend demo login', status: 'Success' },
      { time: '2026-04-02 16:10', actor: 'Endy Edeson', action: 'Imported PINs', detail: 'MTN ₦100 (sample)', status: 'Success' },
      { time: '2026-04-01 09:42', actor: 'System', action: 'Funding request', detail: 'FND-3004 pending review', status: 'Pending' }
    ]
  };

  // ---------- Export to global ----------
  window.EdesonApp = {
    APP,
    inAdmin,
    getActiveId,
    showToast,
    openModal,
    closeModal,
    escapeHtml,
    formatBytes,
    formatNaira,
    formatNairaShort,
    niceDate,
    todayISO,
    getGreeting,
    validateForm,
    demoData
  };

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', function () {
    setActiveFromQuery();
    renderSidebar();
    renderTopbar();
    initSidebar();
    initDropdowns();
    initModals();
    initTabs();
    initFaq();
    initPasswordToggles();
    initFileInputs();
    initLogoutLinks();
    initDemoForms();

    // mark page loaded for any page scripts
    document.dispatchEvent(new CustomEvent('edeson:ready'));
  });

})();
