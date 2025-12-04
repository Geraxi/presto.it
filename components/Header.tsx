import { LANGUAGES, CATEGORY_KEYS } from '../constants';
import { i18n } from '../hooks/useI18n';
import { SiteLogoIcon, SearchIcon } from './ui/Icons';
import type { AppActions, AppState } from '../types';

export const renderHeader = (state: AppState, actions: AppActions): HTMLElement => {
  const { currentUser, language, searchTerm, selectedCategory, basket } = state;
  const { setView, setLanguage, logout, openLogin, setSearchTerm, setSelectedCategory } = actions;
  
  const basketItemCount = basket.reduce((sum, item) => sum + item.quantity, 0);
  
  const header = document.createElement('header');
  header.className = 'sticky-top shadow-sm';

  const topBar = document.createElement('div');
  topBar.className = 'bg-light';
  topBar.innerHTML = `
    <div class="container py-3 d-flex justify-content-between align-items-center">
      <div class="d-flex align-items-center gap-2" style="cursor: pointer;" id="logo-link">
        <span id="logo-icon-container"></span>
        <h1 class="h4 fw-bold mb-0" style="color: #1a9ba8; line-height: 1.2;">
          PRESTO<span class="small text-muted" style="font-size: 0.85em;">.IT</span>
        </h1>
      </div>
      <nav class="d-flex align-items-center gap-2">
        ${currentUser ? `<button class="btn btn-primary d-none d-md-inline-block" id="post-ad-btn">${i18n.t('post_ad')}</button>` : ''}
        
        <button class="btn btn-light position-relative" id="basket-btn" style="width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
          <i class="bi bi-cart fs-5"></i>
          ${basketItemCount > 0 ? `
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="font-size: 0.65rem;">
              ${basketItemCount}
            </span>
          ` : ''}
        </button>
        
        <div class="dropdown">
          <button class="btn btn-light d-flex align-items-center" type="button" data-bs-toggle="dropdown" aria-expanded="false" style="border-radius: 20px;">
            <span style="font-size: 1.2rem; transition: transform 0.3s ease;">${language.flag}</span>
            <i class="bi bi-chevron-down ms-2"></i>
          </button>
          <ul class="dropdown-menu dropdown-menu-end">
            ${LANGUAGES.map(lang => `
              <li><a class="dropdown-item d-flex align-items-center lang-item" href="#" data-lang-code="${lang.code}">
                <span class="me-3">${lang.flag}</span> ${lang.name}
              </a></li>
            `).join('')}
          </ul>
        </div>

        <div class="dropdown">
          ${currentUser ? `
            <button class="btn btn-light rounded-circle" type="button" data-bs-toggle="dropdown" aria-expanded="false" style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
              <i class="bi bi-person-fill fs-5"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-end">
              <li><h6 class="dropdown-header">${currentUser.name}</h6></li>
              <li><a class="dropdown-item" href="#" id="profile-link">${i18n.t('my_profile')}</a></li>
              <li><a class="dropdown-item" href="#" id="my-listings-link">${i18n.t('my_listings')}</a></li>
              ${currentUser.storeId ? `<li><a class="dropdown-item" href="#" id="my-store-link"><i class="bi bi-shop me-2"></i>${i18n.t('my_store')}</a></li>` : ''}
              ${currentUser.isRevisor ? `<li><a class="dropdown-item" href="#" id="revisor-link">${i18n.t('revisor_dashboard')}</a></li>` : ''}
              ${!currentUser.storeId ? `<li><a class="dropdown-item" href="#" id="become-seller-link">${i18n.t('become_seller')}</a></li>` : ''}
              <li><a class="dropdown-item" href="#" id="work-with-us-link">${i18n.t('work_with_us')}</a></li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item text-danger" href="#" id="logout-btn">${i18n.t('logout')}</a></li>
            </ul>
          ` : `
            <button class="btn btn-outline-secondary" id="login-register-btn">${i18n.t('login_register')}</button>
          `}
        </div>
      </nav>
    </div>
  `;
  
  const bottomBar = document.createElement('div');
  bottomBar.className = 'bg-deep-teal';
  bottomBar.innerHTML = `
    <div class="container d-flex align-items-center justify-content-between text-sm py-2">
      <nav class="flex-grow-1 d-flex align-items-center justify-content-evenly text-white overflow-x-auto">
        <button class="btn btn-sm ${selectedCategory === 'all' ? 'btn-primary' : 'btn-link text-white text-decoration-none'} flex-shrink-0" data-category="all">${i18n.t('all_categories')}</button>
        ${CATEGORY_KEYS.map(cat => `
          <button class="btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-link text-white text-decoration-none'} flex-shrink-0" data-category="${cat}">${i18n.tCategory(cat)}</button>
        `).join('')}
      </nav>
      <div class="position-relative ms-4 d-none d-sm-flex align-items-center">
          <span class="position-absolute start-0 ms-3 text-white-50 z-1" style="z-index: 1;">${SearchIcon({ className: "h-5 w-5" }).outerHTML}</span>
          <input
              type="text"
              placeholder="${i18n.t('search_placeholder')}"
              value="${searchTerm}"
              class="form-control form-control-sm ps-5 bg-white bg-opacity-20 text-white border-0"
              id="search-input"
              style="--bs-body-color: white; --bs-placeholder-color: rgba(255,255,255,0.7); backdrop-filter: blur(10px); border-radius: 25px; transition: all 0.3s ease; min-width: 250px;"
          />
      </div>
    </div>
  `;

  // Fix: Add type assertions to querySelector results to fix property access errors.
  const logoLink = topBar.querySelector<HTMLDivElement>('#logo-link');
  if (logoLink) {
    logoLink.onclick = () => setView({ name: 'home' });
  }
  const logoIconContainer = topBar.querySelector<HTMLSpanElement>('#logo-icon-container');
  if (logoIconContainer) {
    logoIconContainer.append(SiteLogoIcon({ className: 'h-8 w-8 text-turquoise-blue' }));
  }
  const basketBtn = topBar.querySelector<HTMLButtonElement>('#basket-btn');
  if (basketBtn) {
    basketBtn.onclick = () => setView({ name: 'basket' });
  }
  if(currentUser) {
    const postAdBtn = topBar.querySelector<HTMLButtonElement>('#post-ad-btn');
    if (postAdBtn) {
      postAdBtn.onclick = () => setView({ name: 'create_ad' });
    }
    const logoutBtn = topBar.querySelector<HTMLAnchorElement>('#logout-btn');
    if (logoutBtn) {
      logoutBtn.onclick = (e) => { e.preventDefault(); logout(); };
    }
    const profileLink = topBar.querySelector<HTMLAnchorElement>('#profile-link');
    if (profileLink) {
      profileLink.onclick = (e) => { e.preventDefault(); setView({ name: 'profile' }); };
    }
    const listingsLink = topBar.querySelector<HTMLAnchorElement>('#my-listings-link');
    if (listingsLink) {
      listingsLink.onclick = (e) => { e.preventDefault(); setView({ name: 'my_listings' }); };
    }
    if(currentUser.storeId) {
      const storeLink = topBar.querySelector<HTMLAnchorElement>('#my-store-link');
      if (storeLink) {
        storeLink.onclick = (e) => { e.preventDefault(); setView({ name: 'store_detail', storeId: currentUser.storeId! }); };
      }
    }
    if(currentUser.isRevisor) {
      const revisorLink = topBar.querySelector<HTMLAnchorElement>('#revisor-link');
      if (revisorLink) {
        revisorLink.onclick = (e) => { e.preventDefault(); setView({ name: 'revisor_dashboard' }); };
      }
    }
    if(!currentUser.storeId) {
      const becomeSellerLink = topBar.querySelector<HTMLAnchorElement>('#become-seller-link');
      if (becomeSellerLink) {
        becomeSellerLink.onclick = (e) => { e.preventDefault(); setView({ name: 'become_seller' }); };
      }
    }
    const workWithUsLink = topBar.querySelector<HTMLAnchorElement>('#work-with-us-link');
    if (workWithUsLink) {
      workWithUsLink.onclick = (e) => { e.preventDefault(); setView({ name: 'work_with_us' }); };
    }
  } else {
    const loginRegisterBtn = topBar.querySelector<HTMLButtonElement>('#login-register-btn');
    if (loginRegisterBtn) {
      loginRegisterBtn.onclick = openLogin;
    }
  }
  topBar.querySelectorAll<HTMLAnchorElement>('.lang-item').forEach(item => {
    item.onclick = (e) => {
      e.preventDefault();
      const lang = LANGUAGES.find(l => l.code === item.dataset.langCode);
      if (lang) setLanguage(lang);
    };
  });
  
  bottomBar.querySelectorAll<HTMLButtonElement>('button[data-category]').forEach(btn => {
      btn.onclick = () => setSelectedCategory(btn.dataset.category!);
  });
  const searchInput = bottomBar.querySelector<HTMLInputElement>('#search-input');
  if (searchInput) {
    searchInput.oninput = (e) => setSearchTerm((e.target as HTMLInputElement).value);
  }


  header.append(topBar, bottomBar);
  return header;
};