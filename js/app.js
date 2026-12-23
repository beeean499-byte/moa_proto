const CATEGORIES = [
  { id: `blog`, name: `블로그`, icon: `file-pen-line`, desc: `브랜드 블로그 대행, 기자단·체험단 원고 배포` },
  { id: `review`, name: `리뷰`, icon: `message-square-heart`, desc: `영수증·플레이스·구매평 실사용 리뷰 캠페인` },
  { id: `naver`, name: `N사 상위노출`, icon: `trending-up`, desc: `스마트블록·카페·지식인·플레이스 검색 최적화` },
  { id: `sns`, name: `인스타•SNS`, icon: `instagram`, desc: `릴스·인플루언서 시딩·숏폼 콘텐츠 바이럴` },
  { id: `nshop`, name: `N쇼핑`, icon: `shopping-bag`, desc: `스마트스토어 최적화·쇼핑검색·구매전환 부스팅` },
  { id: `cshop`, name: `C쇼핑`, icon: `package-check`, desc: `쿠팡 로켓·아이템위너·상품평 및 검색노출 관리` },
  { id: `cpa`, name: `CPA`, icon: `target`, desc: `상담DB·앱설치·회원가입 등 성과형 전환 과금` }
];

const AGENCIES = [
  {
    id: `onandus`,
    name: `온앤어스 마케팅`,
    primaryCat: `blog`,
    cats: [`blog`, `naver`],
    catLabels: [`블로그`, `N사 상위노출`],
    badge: `BEST 추천`,
    isBest: true,
    priceLabel: `월 35만원~`,
    priceNumeric: 350000,
    rating: 4.9,
    reviews: 142,
    retention: `94%`,
    responseSpeed: `8분 이내`,
    region: `서울 강남·서초`,
    summary: `브랜드 공식 블로그 육성 및 검색 유입 원고 전문 직거래 실행사`,
    desc: `자체 전문 작가진과 최적화 로직 팀을 직접 보유하여 외주 재하청 없이 월간 콘텐츠 발행부터 검색 유입 성과까지 투명하게 리포팅합니다.`
  },
  {
    id: `planb`,
    name: `PlanB 컴퍼니`,
    primaryCat: `sns`,
    cats: [`sns`, `review`],
    catLabels: [`인스타•SNS`, `리뷰`],
    badge: `BEST 추천`,
    isBest: true,
    priceLabel: `건당 1.5만원~`,
    priceNumeric: 15000,
    rating: 4.9,
    reviews: 98,
    retention: `91%`,
    responseSpeed: `10분 이내`,
    region: `서울 성수·마포`,
    summary: `인스타 릴스 확산 및 실사용자 체험단 리뷰 풀 패키지 실행`,
    desc: `3,200명 이상의 카테고리별 검증 크리에이터 풀을 자체 운영하며, 고화질 숏폼 릴스 제작과 실제 구매·방문 리뷰를 원가로 매칭합니다.`
  },
  {
    id: `bridge`,
    name: `브릿지마케팅`,
    primaryCat: `nshop`,
    cats: [`nshop`, `cshop`],
    catLabels: [`N쇼핑`, `C쇼핑`],
    badge: `BEST 추천`,
    isBest: true,
    priceLabel: `월 40만원~`,
    priceNumeric: 400000,
    rating: 4.8,
    reviews: 116,
    retention: `89%`,
    responseSpeed: `12분 이내`,
    region: `경기 판교·분당`,
    summary: `N쇼핑·C쇼핑 오픈마켓 상품 최적화 및 전환율 개선 전문`,
    desc: `스마트스토어와 쿠팡 상품 상세페이지 진단부터 키워드 세팅, 구매전환 트래픽 설계까지 이커머스 셀러 맞춤형 실행을 지원합니다.`
  },
  {
    id: `cfactory`,
    name: `C-FACTORY`,
    primaryCat: `cpa`,
    cats: [`cpa`, `naver`],
    catLabels: [`CPA`, `N사 상위노출`],
    badge: `BEST 추천`,
    isBest: true,
    priceLabel: `DB당 8,000원~`,
    priceNumeric: 8000,
    rating: 4.9,
    reviews: 87,
    retention: `93%`,
    responseSpeed: `5분 이내`,
    region: `서울 강남·서초`,
    summary: `진성 상담 DB 확보 및 성과 기반 CPA 퍼포먼스 전문 실행사`,
    desc: `병의원·법률·창업·보험 등 고단가 업종에 최적화된 랜딩페이지 및 자체 매체 트래픽으로 허수 없는 유효 DB만 정산합니다.`
  },
  {
    id: `growlab`,
    name: `그로우랩 에이전시`,
    primaryCat: `review`,
    cats: [`review`, `blog`],
    catLabels: [`리뷰`, `블로그`],
    badge: `실모 인증`,
    isBest: false,
    priceLabel: `건당 9,000원~`,
    priceNumeric: 9000,
    rating: 4.8,
    reviews: 74,
    retention: `88%`,
    responseSpeed: `15분 이내`,
    region: `전국 비대면`,
    summary: `플레이스 영수증 리뷰·실구매 리뷰 및 체험단 1:1 전담 운영`,
    desc: `지역 소상공인과 F&B 매장에 특화된 방문·영수증 리뷰 및 실사용 포토 리뷰를 전담 매니저가 꼼꼼하게 검수해 진행합니다.`
  },
  {
    id: `commercewave`,
    name: `커머스웨이브`,
    primaryCat: `cshop`,
    cats: [`cshop`, `nshop`],
    catLabels: [`C쇼핑`, `N쇼핑`],
    badge: `실모 인증`,
    isBest: false,
    priceLabel: `월 30만원~`,
    priceNumeric: 300000,
    rating: 4.8,
    reviews: 63,
    retention: `90%`,
    responseSpeed: `14분 이내`,
    region: `경기 판교·분당`,
    summary: `C쇼핑 로켓그로스 입점 세팅 및 판매량 랭킹 부스팅 전담`,
    desc: `쿠팡 알고리즘 데이터 분석을 바탕으로 신규 상품 초기 리뷰 세팅과 광고비 효율(ROAS) 개선을 원스톱으로 실행합니다.`
  },
  {
    id: `viralpick`,
    name: `바이럴픽 스튜디오`,
    primaryCat: `sns`,
    cats: [`sns`, `cpa`],
    catLabels: [`인스타•SNS`, `CPA`],
    badge: `실모 인증`,
    isBest: false,
    priceLabel: `건당 2.5만원~`,
    priceNumeric: 25000,
    rating: 4.7,
    reviews: 91,
    retention: `86%`,
    responseSpeed: `11분 이내`,
    region: `서울 성수·마포`,
    summary: `Z세대 타겟 인스타·유튜브 쇼츠 숏폼 시딩 및 전환 링크 트래킹`,
    desc: `직접 촬영·편집하는 숏폼 스튜디오 인프라를 보유해 트렌디한 릴스 시딩과 유입 전환 데이터 측정까지 한 번에 제공합니다.`
  },
  {
    id: `sangwiline`,
    name: `상위라인 미디어`,
    primaryCat: `naver`,
    cats: [`naver`, `blog`],
    catLabels: [`N사 상위노출`, `블로그`],
    badge: `실모 인증`,
    isBest: false,
    priceLabel: `월 50만원~`,
    priceNumeric: 500000,
    rating: 4.9,
    reviews: 109,
    retention: `92%`,
    responseSpeed: `9분 이내`,
    region: `전국 비대면`,
    summary: `핵심 키워드 스마트블록·플레이스·지식인 통합 점유 실행`,
    desc: `최신 검색 로직 변화를 매일 모니터링하는 전문 엔지니어 팀이 안전한 화이트햇 기반 상위 점유 전략을 직접 실행합니다.`
  }
];

const REGIONS = [`전체 지역`, `서울 강남·서초`, `서울 성수·마포`, `경기 판교·분당`, `전국 비대면`];

let appState = {
  deviceMode: `pc`,
  selectedCategory: `all`,
  searchQuery: ``,
  sortBy: `featured`,
  mobileTab: `home`,
  selectedRegion: `전체 지역`,
  savedIds: [],
  inquiries: []
};

let currentModalAgencyId = null;

function renderIcons() {
  if (window.lucide && typeof window.lucide.createIcons === `function`) {
    window.lucide.createIcons();
  }
}

function showToast(message) {
  const toast = document.getElementById(`toast-banner`);
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add(`is-shown`);
  window.clearTimeout(toast._timer);
  toast._timer = window.setTimeout(() => {
    toast.classList.remove(`is-shown`);
  }, 2600);
}

async function persistState() {
  if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
    try {
      await window.notebookAppApi.setAppState(appState);
    } catch (e) {
      // Ignore storage error in standalone preview
    }
  }
}

function getFilteredAgencies() {
  const q = (appState.searchQuery || ``).trim().toLowerCase();
  let list = AGENCIES.filter((agency) => {
    const matchesCat = appState.selectedCategory === `all` || agency.cats.includes(appState.selectedCategory);
    const matchesQuery = !q
      || agency.name.toLowerCase().includes(q)
      || agency.summary.toLowerCase().includes(q)
      || agency.catLabels.some((lbl) => lbl.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  if (appState.sortBy === `rating`) {
    list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  } else if (appState.sortBy === `price`) {
    list = [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
  } else {
    list = [...list].sort((a, b) => (b.isBest ? 1 : 0) - (a.isBest ? 1 : 0) || b.rating - a.rating);
  }
  return list;
}

function renderCategories() {
  const pcGrid = document.getElementById(`pc-category-grid`);
  const mobileCircles = document.getElementById(`mobile-circle-cats`);
  const mobileDir = document.getElementById(`mobile-category-directory`);

  if (pcGrid) {
    pcGrid.innerHTML = CATEGORIES.map((cat) => {
      const count = AGENCIES.filter((a) => a.cats.includes(cat.id)).length;
      const isSelected = appState.selectedCategory === cat.id;
      return `
        <button type="button" class="pastel-cat-card ${isSelected ? `is-selected` : ``}" data-cat="${cat.id}" onclick="selectCategory('${cat.id}')">
          <span class="cat-clay-icon" aria-hidden="true">
            <i data-lucide="${cat.icon}" size="22"></i>
          </span>
          <span class="cat-card-name">${cat.name}</span>
          <span class="cat-card-count">실행사 ${count}곳</span>
        </button>
      `;
    }).join(``);
  }

  if (mobileCircles) {
    mobileCircles.innerHTML = CATEGORIES.map((cat) => {
      const isSelected = appState.selectedCategory === cat.id;
      return `
        <button type="button" class="mobile-circle-cat-btn ${isSelected ? `is-selected` : ``}" data-cat="${cat.id}" onclick="selectCategory('${cat.id}')">
          <span class="mobile-circle-badge" aria-hidden="true">
            <i data-lucide="${cat.icon}" size="22"></i>
          </span>
          <span class="mobile-circle-label">${cat.name}</span>
        </button>
      `;
    }).join(``);
  }

  if (mobileDir) {
    mobileDir.innerHTML = CATEGORIES.map((cat) => {
      const count = AGENCIES.filter((a) => a.cats.includes(cat.id)).length;
      return `
        <div class="mobile-panel-card" style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm);">
          <div>
            <div style="font-weight: 800; font-size: 0.95rem; color: var(--ink-navy);">${cat.name} <span class="agency-tag">${count}곳</span></div>
            <div style="font-size: 0.78rem; color: var(--on-surface-variant); margin-top: 3px;">${cat.desc}</div>
          </div>
          <button type="button" class="btn-primary-pill" style="min-height: 36px; padding: 4px 12px; font-size: 0.78rem; flex-shrink: 0;" onclick="selectCategory('${cat.id}'); switchMobileTab('home');">보기</button>
        </div>
      `;
    }).join(``);
  }

  const activeCatObj = CATEGORIES.find((c) => c.id === appState.selectedCategory);
  const pcResetBtn = document.getElementById(`pc-reset-cat-btn`);
  const pcActiveText = document.getElementById(`pc-active-cat-text`);
  const mResetBtn = document.getElementById(`mobile-reset-cat-btn`);

  if (pcResetBtn && pcActiveText) {
    if (activeCatObj) {
      pcResetBtn.style.display = `inline-flex`;
      pcActiveText.textContent = `${activeCatObj.name} 필터 해제`;
    } else {
      pcResetBtn.style.display = `none`;
    }
  }
  if (mResetBtn) {
    mResetBtn.style.display = activeCatObj ? `inline-block` : `none`;
  }
}

function createAgencyCardHtml(agency, isMobile) {
  const isSaved = appState.savedIds.includes(agency.id);
  const catMeta = CATEGORIES.find((c) => c.id === agency.primaryCat) || CATEGORIES[0];
  const badgeHtml = agency.isBest
    ? `<span class="agency-best-badge"><i data-lucide="award" size="12" aria-hidden="true"></i> ${agency.badge}</span>`
    : `<span class="agency-verified-badge">${agency.badge}</span>`;

  const tagsHtml = agency.catLabels.map((lbl) => `<span class="agency-tag">${lbl}</span>`).join(``);
  const summaryHtml = isMobile ? `` : `<p class="agency-summary">${agency.summary}</p>`;

  return `
    <article class="${isMobile ? `mobile-agency-card` : `agency-card`}">
      <div class="agency-thumb theme-${agency.primaryCat}" onclick="openAgencyModal('${agency.id}')">
        ${badgeHtml}
        <button type="button" class="bookmark-btn ${isSaved ? `is-saved` : ``}" aria-label="${agency.name} 찜하기" onclick="event.stopPropagation(); toggleBookmark('${agency.id}')">
          <i data-lucide="heart" size="16" aria-hidden="true"></i>
        </button>
        <i data-lucide="${catMeta.icon}" size="${isMobile ? 34 : 44}" aria-hidden="true"></i>
      </div>
      <div class="agency-card-body" onclick="openAgencyModal('${agency.id}')">
        <div class="agency-cat-tags">${tagsHtml}</div>
        <h3 class="agency-name">${agency.name}</h3>
        ${summaryHtml}
        <div class="agency-card-foot">
          <span class="agency-price">${agency.priceLabel}</span>
          <span class="agency-rating"><span class="agency-rating-star" aria-hidden="true">★</span> ${agency.rating.toFixed(1)} (${agency.reviews})</span>
        </div>
      </div>
    </article>
  `;
}

function renderAgencies() {
  const filtered = getFilteredAgencies();
  const pcGrid = document.getElementById(`pc-agency-grid`);
  const mobileGrid = document.getElementById(`mobile-agency-grid`);
  const pcCount = document.getElementById(`pc-result-count`);
  const mCount = document.getElementById(`mobile-result-count`);

  if (pcCount) pcCount.textContent = `(${filtered.length}곳)`;
  if (mCount) mCount.textContent = `(${filtered.length})`;

  const emptyHtml = `
    <div class="empty-state-box">
      <i data-lucide="search-x" size="32" style="color: var(--on-surface-variant);" aria-hidden="true"></i>
      <strong style="color: var(--ink-navy);">조건에 맞는 실행사가 없습니다.</strong>
      <span style="font-size: 0.85rem; color: var(--on-surface-variant);">검색어를 지우거나 다른 카테고리를 선택해 보세요.</span>
      <button type="button" class="btn-primary-pill" onclick="resetFilters()">전체 실행사 보기</button>
    </div>
  `;

  if (pcGrid) {
    pcGrid.innerHTML = filtered.length ? filtered.map((a) => createAgencyCardHtml(a, false)).join(``) : emptyHtml;
  }
  if (mobileGrid) {
    mobileGrid.innerHTML = filtered.length ? filtered.map((a) => createAgencyCardHtml(a, true)).join(``) : emptyHtml;
  }
}

function renderMobileNearby() {
  const pillsEl = document.getElementById(`mobile-region-pills`);
  const listEl = document.getElementById(`mobile-nearby-list`);

  if (pillsEl) {
    pillsEl.innerHTML = REGIONS.map((reg) => {
      const isActive = appState.selectedRegion === reg;
      return `<button type="button" class="region-pill-btn ${isActive ? `is-active` : ``}" onclick="selectRegion('${reg}')">${reg}</button>`;
    }).join(``);
  }

  if (listEl) {
    const filtered = appState.selectedRegion === `전체 지역`
      ? AGENCIES
      : AGENCIES.filter((a) => a.region === appState.selectedRegion);

    listEl.innerHTML = filtered.map((agency) => `
      <div class="mobile-panel-card" style="cursor: pointer;" onclick="openAgencyModal('${agency.id}')">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-xs);">
          <strong style="font-size: 0.94rem; color: var(--ink-navy);">${agency.name}</strong>
          <span class="agency-tag">${agency.region}</span>
        </div>
        <div style="font-size: 0.8rem; color: var(--on-surface-variant);">${agency.summary}</div>
        <div style="display: flex; justify-content: space-between; font-size: 0.82rem; font-weight: 700;">
          <span style="color: var(--royal-blue-bright);">${agency.priceLabel}</span>
          <span>응답 ${agency.responseSpeed}</span>
        </div>
      </div>
    `).join(``);
  }
}

function renderSavedAndInquiries() {
  const topSaved = document.getElementById(`top-saved-count`);
  const topInq = document.getElementById(`top-inquiry-count`);
  if (topSaved) topSaved.textContent = String(appState.savedIds.length);
  if (topInq) topInq.textContent = String(appState.inquiries.length);

  const mSavedCount = document.getElementById(`mobile-my-saved-count`);
  const mInqCount = document.getElementById(`mobile-my-inquiry-count`);
  if (mSavedCount) mSavedCount.textContent = `${appState.savedIds.length}건`;
  if (mInqCount) mInqCount.textContent = `${appState.inquiries.length}건`;

  const mSavedList = document.getElementById(`mobile-my-saved-list`);
  if (mSavedList) {
    if (!appState.savedIds.length) {
      mSavedList.innerHTML = `<p style="margin: 0; font-size: 0.8rem; color: var(--on-surface-variant);">아직 찜한 실행사가 없습니다. 카드 우측 하트를 눌러 저장해 보세요.</p>`;
    } else {
      mSavedList.innerHTML = appState.savedIds.map((id) => {
        const a = AGENCIES.find((item) => item.id === id);
        if (!a) return ``;
        return `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--outline-variant);">
            <button type="button" style="border: 0; background: transparent; padding: 0; text-align: left; font-weight: 700; font-size: 0.84rem; color: var(--ink-navy); cursor: pointer;" onclick="openAgencyModal('${a.id}')">${a.name} · ${a.priceLabel}</button>
            <button type="button" class="mobile-reset-link" onclick="toggleBookmark('${a.id}')">해제</button>
          </div>
        `;
      }).join(``);
    }
  }

  const mInqList = document.getElementById(`mobile-my-inquiry-list`);
  if (mInqList) {
    if (!appState.inquiries.length) {
      mInqList.innerHTML = `<p style="margin: 0; font-size: 0.8rem; color: var(--on-surface-variant);">등록된 견적·입점 문의 내역이 없습니다.</p>`;
    } else {
      mInqList.innerHTML = appState.inquiries.map((inq) => `
        <div style="padding: 8px; background-color: var(--surface-container-low); border-radius: var(--rounded-sm); font-size: 0.8rem;">
          <div style="font-weight: 700; color: var(--ink-navy);">[${inq.type}] ${inq.target}</div>
          <div style="color: var(--on-surface-variant); margin-top: 2px;">${inq.detail}</div>
        </div>
      `).join(``);
    }
  }
}

function renderAll() {
  const pcSearch = document.getElementById(`pc-search-input`);
  const mSearch = document.getElementById(`mobile-search-input`);
  const pcClear = document.getElementById(`pc-search-clear`);
  const mClear = document.getElementById(`mobile-search-clear`);

  if (pcSearch && pcSearch.value !== appState.searchQuery) pcSearch.value = appState.searchQuery;
  if (mSearch && mSearch.value !== appState.searchQuery) mSearch.value = appState.searchQuery;
  if (pcClear) pcClear.classList.toggle(`is-visible`, Boolean(appState.searchQuery));
  if (mClear) mClear.classList.toggle(`is-visible`, Boolean(appState.searchQuery));

  const pcSort = document.getElementById(`pc-sort-select`);
  if (pcSort) pcSort.value = appState.sortBy;

  renderCategories();
  renderAgencies();
  renderMobileNearby();
  renderSavedAndInquiries();
  applyDeviceModeUi();
  applyMobileTabUi();
  renderIcons();
}

function applyDeviceModeUi() {
  const viewPc = document.getElementById(`view-pc`);
  const viewMobile = document.getElementById(`view-mobile`);
  const btnPc = document.getElementById(`btn-mode-pc`);
  const btnMobile = document.getElementById(`btn-mode-mobile`);

  const isPc = appState.deviceMode === `pc`;
  if (viewPc) viewPc.classList.toggle(`is-visible`, isPc);
  if (viewMobile) viewMobile.classList.toggle(`is-visible`, !isPc);
  if (btnPc) {
    btnPc.classList.toggle(`is-active`, isPc);
    btnPc.setAttribute(`aria-selected`, String(isPc));
  }
  if (btnMobile) {
    btnMobile.classList.toggle(`is-active`, !isPc);
    btnMobile.setAttribute(`aria-selected`, String(!isPc));
  }
}

function applyMobileTabUi() {
  const tabs = [`home`, `category`, `entry`, `nearby`, `my`];
  tabs.forEach((tab) => {
    const panel = document.getElementById(`mobile-tab-${tab}`);
    const btn = document.getElementById(`tab-btn-${tab}`);
    const isActive = appState.mobileTab === tab;
    if (panel) panel.classList.toggle(`is-active`, isActive);
    if (btn) btn.classList.toggle(`is-active`, isActive);
  });
}

function switchDeviceMode(mode) {
  appState.deviceMode = mode === `mobile` ? `mobile` : `pc`;
  applyDeviceModeUi();
  persistState();
  renderIcons();
}

function switchMobileTab(tab) {
  appState.mobileTab = tab;
  applyMobileTabUi();
  const scrollBody = document.getElementById(`mobile-scroll-body`);
  if (scrollBody) scrollBody.scrollTop = 0;
  persistState();
  renderIcons();
}

function selectCategory(catId) {
  if (catId === `all` || appState.selectedCategory === catId) {
    appState.selectedCategory = `all`;
  } else {
    appState.selectedCategory = catId;
  }
  renderAll();
  persistState();
}

function selectRegion(region) {
  appState.selectedRegion = region;
  renderMobileNearby();
  persistState();
}

function handleSearchInput(val) {
  appState.searchQuery = val;
  renderAll();
  persistState();
}

function clearSearch() {
  appState.searchQuery = ``;
  renderAll();
  persistState();
}

function handleSortChange(val) {
  appState.sortBy = val;
  renderAll();
  persistState();
}

function resetFilters() {
  appState.selectedCategory = `all`;
  appState.searchQuery = ``;
  appState.sortBy = `featured`;
  renderAll();
  persistState();
  showToast(`필터가 초기화되어 전체 실행사를 표시합니다.`);
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: `smooth`, block: `start` });
}

function toggleBookmark(agencyId) {
  const idx = appState.savedIds.indexOf(agencyId);
  const agency = AGENCIES.find((a) => a.id === agencyId);
  if (idx >= 0) {
    appState.savedIds.splice(idx, 1);
    showToast(`${agency ? agency.name : `실행사`} 찜을 해제했습니다.`);
  } else {
    appState.savedIds.push(agencyId);
    showToast(`${agency ? agency.name : `실행사`}을(를) 찜 목록에 저장했습니다.`);
  }
  renderAll();
  updateModalBookmarkButton();
  persistState();
}

function updateModalBookmarkButton() {
  const btn = document.getElementById(`agency-modal-bookmark-btn`);
  if (!btn || !currentModalAgencyId) return;
  const isSaved = appState.savedIds.includes(currentModalAgencyId);
  btn.textContent = isSaved ? `찜 해제` : `찜하기`;
}

function toggleBookmarkFromModal() {
  if (currentModalAgencyId) toggleBookmark(currentModalAgencyId);
}

function openAgencyModal(agencyId) {
  const agency = AGENCIES.find((a) => a.id === agencyId);
  if (!agency) return;
  currentModalAgencyId = agency.id;

  const titleEl = document.getElementById(`agency-modal-title`);
  const badgeEl = document.getElementById(`agency-modal-badge`);
  const descEl = document.getElementById(`agency-modal-desc`);
  const priceEl = document.getElementById(`agency-modal-price`);
  const retEl = document.getElementById(`agency-modal-retention`);
  const respEl = document.getElementById(`agency-modal-response`);
  const metaEl = document.getElementById(`agency-modal-meta`);
  const idInput = document.getElementById(`quote-agency-id`);
  const errEl = document.getElementById(`quote-form-error`);

  if (titleEl) titleEl.textContent = agency.name;
  if (badgeEl) badgeEl.textContent = `${agency.badge} · ${agency.catLabels.join(` / `)}`;
  if (descEl) descEl.textContent = agency.desc;
  if (priceEl) priceEl.textContent = agency.priceLabel;
  if (retEl) retEl.textContent = agency.retention;
  if (respEl) respEl.textContent = agency.responseSpeed;
  if (metaEl) metaEl.textContent = `거점 지역: ${agency.region} · 평점 ★ ${agency.rating.toFixed(1)} (검증 리뷰 ${agency.reviews}건) · 실모 안심 보증 적용`;
  if (idInput) idInput.value = agency.id;
  if (errEl) errEl.textContent = ``;

  updateModalBookmarkButton();
  openModal(`agency-modal`);
}

function openEntryModal() {
  const errEl = document.getElementById(`pc-entry-error`);
  if (errEl) errEl.textContent = ``;
  openModal(`entry-modal`);
}

function openInfoModal(type) {
  const titleEl = document.getElementById(`info-modal-title`);
  const bodyEl = document.getElementById(`info-modal-body`);
  if (!titleEl || !bodyEl) return;

  if (type === `guarantee`) {
    titleEl.textContent = `실모 안심 보증 제도`;
    bodyEl.innerHTML = `
      <p style="margin: 0;">실행사모아(실모)는 광고주와 실행사 간 안전한 직거래를 위해 3단계 사전 검증 및 보증 프로세스를 운영합니다.</p>
      <ul style="margin: 0; padding-left: 1.2rem; display: grid; gap: 6px;">
        <li><strong>사업자 및 자체 인프라 실사:</strong> 재하청 브로커가 아닌 실제 실행 인력·매체 보유 여부 확인</li>
        <li><strong>계약 불이행 보호:</strong> 약정된 기간 내 미이행 시 실모 분쟁 조정 및 보증 지원</li>
        <li><strong>투명한 실거래 리뷰:</strong> 실제 매칭을 완료한 광고주만 작성할 수 있는 검증 평점</li>
      </ul>
    `;
  } else {
    titleEl.textContent = `수수료 0원 직거래 안내`;
    bodyEl.innerHTML = `
      <p style="margin: 0;">기존 종합대행사를 거칠 때 발생하던 30~50%의 중간 마진을 완전히 없앴습니다.</p>
      <ul style="margin: 0; padding-left: 1.2rem; display: grid; gap: 6px;">
        <li><strong>광고주 중개 수수료 0원:</strong> 견적 요청부터 계약까지 별도 플랫폼 수수료가 없습니다.</li>
        <li><strong>실행사 원가 단가 비교:</strong> 7대 분야별 표준 단가를 한눈에 비교하고 바로 협의하세요.</li>
      </ul>
    `;
  }
  openModal(`info-modal`);
}

function openSavedModal() {
  const titleEl = document.getElementById(`info-modal-title`);
  const bodyEl = document.getElementById(`info-modal-body`);
  if (!titleEl || !bodyEl) return;
  titleEl.textContent = `찜한 실행사 (${appState.savedIds.length}곳)`;
  if (!appState.savedIds.length) {
    bodyEl.innerHTML = `<p style="margin: 0; color: var(--on-surface-variant);">아직 찜한 실행사가 없습니다. 실행사 카드 우측 상단의 하트 아이콘을 눌러 관심 업체를 저장해 보세요.</p>`;
  } else {
    bodyEl.innerHTML = appState.savedIds.map((id) => {
      const a = AGENCIES.find((item) => item.id === id);
      if (!a) return ``;
      return `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: var(--space-sm); background-color: var(--surface-container-low); border-radius: var(--rounded-sm);">
          <div>
            <strong>${a.name}</strong>
            <div style="font-size: 0.8rem; color: var(--on-surface-variant);">${a.catLabels.join(`, `)} · ${a.priceLabel}</div>
          </div>
          <button type="button" class="btn-primary-pill" style="min-height: 36px; padding: 4px 12px; font-size: 0.8rem;" onclick="closeModal('info-modal'); openAgencyModal('${a.id}')">상세보기</button>
        </div>
      `;
    }).join(``);
  }
  openModal(`info-modal`);
}

function openInquiriesModal() {
  const titleEl = document.getElementById(`info-modal-title`);
  const bodyEl = document.getElementById(`info-modal-body`);
  if (!titleEl || !bodyEl) return;
  titleEl.textContent = `나의 견적 · 입점 문의 내역 (${appState.inquiries.length}건)`;
  if (!appState.inquiries.length) {
    bodyEl.innerHTML = `<p style="margin: 0; color: var(--on-surface-variant);">아직 접수된 문의 내역이 없습니다. 실행사 카드에서 직거래 견적을 요청하거나 상단 입점문의를 이용해 보세요.</p>`;
  } else {
    bodyEl.innerHTML = appState.inquiries.map((inq) => `
      <div style="padding: var(--space-sm); background-color: var(--surface-container-low); border-radius: var(--rounded-sm);">
        <div style="font-weight: 700; color: var(--ink-navy);">[${inq.type}] ${inq.target}</div>
        <div style="font-size: 0.84rem; color: var(--on-surface-variant); margin-top: 4px;">${inq.detail}</div>
      </div>
    `).join(``);
  }
  openModal(`info-modal`);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add(`is-open`);
  renderIcons();
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove(`is-open`);
}

function submitQuoteForm(event) {
  event.preventDefault();
  const idInput = document.getElementById(`quote-agency-id`);
  const brandInput = document.getElementById(`quote-brand-name`);
  const budgetInput = document.getElementById(`quote-budget`);
  const noteInput = document.getElementById(`quote-note`);
  const errEl = document.getElementById(`quote-form-error`);

  const brand = brandInput ? brandInput.value.trim() : ``;
  const note = noteInput ? noteInput.value.trim() : ``;
  if (brand.length < 2 || note.length < 5) {
    if (errEl) errEl.textContent = `브랜드명(2자 이상)과 요청 사항(5자 이상)을 정확히 입력해 주세요.`;
    return;
  }

  const agency = AGENCIES.find((a) => a.id === (idInput ? idInput.value : ``));
  appState.inquiries.unshift({
    type: `직거래 견적`,
    target: agency ? agency.name : `추천 실행사`,
    detail: `${brand} · ${budgetInput ? budgetInput.value : ``} · ${note}`
  });

  if (brandInput) brandInput.value = ``;
  if (noteInput) noteInput.value = ``;
  closeModal(`agency-modal`);
  renderSavedAndInquiries();
  persistState();
  showToast(`${agency ? agency.name : `실행사`}에 직거래 견적 요청이 전달되었습니다.`);
}

function submitEntryForm(event, source) {
  event.preventDefault();
  const prefix = source === `mobile` ? `m` : `pc`;
  const companyEl = document.getElementById(`${prefix}-entry-company`);
  const catEl = document.getElementById(`${prefix}-entry-category`);
  const contactEl = document.getElementById(`${prefix}-entry-contact`);
  const noteEl = document.getElementById(`${prefix}-entry-note`);
  const errEl = document.getElementById(`${prefix}-entry-error`);

  const company = companyEl ? companyEl.value.trim() : ``;
  const contact = contactEl ? contactEl.value.trim() : ``;
  const note = noteEl ? noteEl.value.trim() : ``;

  if (company.length < 2 || contact.length < 4 || note.length < 5) {
    if (errEl) errEl.textContent = `업체명, 연락처, 포트폴리오 내용을 빠짐없이 입력해 주세요.`;
    return;
  }

  if (errEl) errEl.textContent = ``;
  appState.inquiries.unshift({
    type: `입점문의`,
    target: `${company} (${catEl ? catEl.value : ``})`,
    detail: `${contact} · ${note}`
  });

  if (companyEl) companyEl.value = ``;
  if (contactEl) contactEl.value = ``;
  if (noteEl) noteEl.value = ``;
  if (source === `pc`) closeModal(`entry-modal`);

  renderSavedAndInquiries();
  persistState();
  showToast(`${company} 입점 심사 문의가 정상 접수되었습니다.`);
}

function handleResetState(btn) {
  if (!btn) return;
  if (btn.dataset.armed !== `true`) {
    btn.dataset.armed = `true`;
    btn.textContent = `한 번 더 누르면 초기화됩니다`;
    return;
  }
  btn.dataset.armed = `false`;
  btn.textContent = `저장 데이터 초기화`;
  appState.savedIds = [];
  appState.inquiries = [];
  appState.selectedCategory = `all`;
  appState.searchQuery = ``;
  renderAll();
  persistState();
  showToast(`저장된 찜 및 문의 내역이 초기화되었습니다.`);
}

document.addEventListener(`keydown`, (e) => {
  if (e.key === `Escape`) {
    closeModal(`agency-modal`);
    closeModal(`entry-modal`);
    closeModal(`info-modal`);
  }
});

document.querySelectorAll(`.modal-backdrop`).forEach((backdrop) => {
  backdrop.addEventListener(`click`, (e) => {
    if (e.target === backdrop) {
      backdrop.classList.remove(`is-open`);
    }
  });
});

async function initApp() {
  if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
    try {
      const saved = await window.notebookAppApi.getAppState();
      if (saved && typeof saved === `object`) {
        appState = {
          ...appState,
          ...saved,
          savedIds: Array.isArray(saved.savedIds) ? saved.savedIds : [],
          inquiries: Array.isArray(saved.inquiries) ? saved.inquiries : []
        };
      } else if (window.notebookAppApi.clientType === `notebooklm-mobile`) {
        appState.deviceMode = `mobile`;
      }
    } catch (e) {
      // Proceed with defaults
    }
  }

  renderAll();

  if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === `function`) {
    window.notebookAppApi.notifyAppReady();
  }
}

initApp();

