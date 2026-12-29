const AGENCIES = [
  {
    id: 1,
    name: '온앤어스',
    kicker: '블로그 · 체험단 전문 실행사',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    detailImage: 'images/detail_onandus.png',
    detailCaption: '온앤어스 — 실사용자 리뷰어 풀 기반 블로그·체험단 직접 운영 프로세스',
    categories: ['블로그', '리뷰'],
    desc: '블로그 체험단 · 실사용 리뷰 배포 전문',
    tags: ['#자체체험단', '#실사용리뷰', '#원고직접작성'],
    intro: '자체 모집한 실사용자 리뷰어 풀을 보유한 블로그·리뷰 전문 실행사입니다. 재하청 없이 원고 검수부터 체험단 매칭, 결과 리포트까지 직접 진행합니다.',
    strengths: [
      '실사용자 기반 체험단 매칭 및 가이드라인 1:1 검수',
      '업종별 맞춤 키워드 세팅으로 자연 검색 유입 극대화',
      '캠페인 종료 후 순위·노출 현황 투명 리포트 제공'
    ],
    portfolio: [
      '뷰티 브랜드 신제품 체험단 300건 진행 (자연 검색 유입 2.4배 증가)',
      '로컬 F&B 매장 12곳 방문형 리뷰 및 플레이스 콘텐츠 최적화'
    ],
    process: ['01. 키워드·타깃 분석', '02. 리뷰어 매칭·배포', '03. 노출 결과 리포트'],
    contact: '010-0000-1111',
    kakaoUrl: 'https://open.kakao.com/o/YOUR_KAKAO_LINK'
  },
  {
    id: 2,
    name: '플랜비 검색랩',
    kicker: '검색 로직 · 플레이스 전문 실행사',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    detailImage: 'images/detail_planb.png',
    detailCaption: '플랜비 검색랩 — 네이버 플레이스·키워드 검색 점유율 최적화 시스템',
    categories: ['블로그', '상위노출'],
    desc: '네이버 플레이스 · 키워드 상위노출 전문',
    tags: ['#플레이스상위', '#검색최적화', '#직접실행'],
    intro: '자체 SEO 분석팀이 직접 운영하는 검색 상위노출 전문 실행사입니다. 최신 검색 로직 변화에 맞춘 안전한 최적화 전략을 제공합니다.',
    strengths: [
      '로직 변화에 즉각 대응하는 자체 검색 데이터 분석팀 보유',
      '지역 키워드 및 업종 특화 플레이스 세팅 노하우',
      '주간 단위 순위 변동 모니터링 및 피드백'
    ],
    portfolio: [
      '수도권 병·의원 및 학원 핵심 지역 키워드 상위권 안착',
      '브랜드 블로그 월간 발행 대행 및 검색 점유율 개선'
    ],
    process: ['01. 현황·경쟁도 진단', '02. 맞춤 SEO 세팅', '03. 주간 순위 모니터링'],
    contact: '010-0000-2222',
    kakaoUrl: 'https://open.kakao.com/o/YOUR_KAKAO_LINK'
  },
  {
    id: 3,
    name: '브릿지 스튜디오',
    kicker: '숏폼 · 인스타 바이럴 전문 실행사',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
    detailImage: 'images/detail_bridge.png',
    detailCaption: '브릿지 스튜디오 — 자체 스튜디오 촬영 및 숏폼·릴스 바이럴 시딩',
    categories: ['인스타'],
    desc: '인스타 릴스 · 숏폼 바이럴 시딩 전문',
    tags: ['#자체스튜디오', '#릴스제작', '#인플루언서시딩'],
    intro: '자체 촬영 스튜디오를 갖추고 릴스 기획부터 인플루언서 시딩까지 원스톱으로 실행하는 SNS 전문 실행사입니다.',
    strengths: [
      '트렌드에 맞춘 후킹 숏폼 기획 및 고화질 스튜디오 자체 촬영',
      '카테고리별 검증된 마이크로·메가 인플루언서 직접 섭외',
      '콘텐츠 도달률·저장수·프로필 유입 데이터 분석'
    ],
    portfolio: [
      '패션·리빙 브랜드 릴스 캠페인 누적 조회수 180만 회 달성',
      '신규 론칭 식품 마이크로 인플루언서 150명 동시 시딩'
    ],
    process: ['01. 숏폼 콘셉트 기획', '02. 촬영 및 시딩 집행', '03. 도달·전환 리포트'],
    contact: '010-0000-3333',
    kakaoUrl: 'https://open.kakao.com/o/YOUR_KAKAO_LINK'
  },
  {
    id: 4,
    name: '커머스 팩토리',
    kicker: '쇼핑몰 · 퍼포먼스 전문 실행사',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    detailImage: 'images/detail_commerce.png',
    detailCaption: '커머스 팩토리 — 네이버·쿠팡 쇼핑 구매전환 및 ROAS 퍼포먼스 최적화',
    categories: ['네이버쇼핑', '쿠팡쇼핑', 'CPA'],
    desc: '네이버·쿠팡 쇼핑 구매전환 광고 전문',
    tags: ['#쇼핑검색광고', '#로켓그로스', '#ROAS최적화'],
    intro: '스마트스토어와 쿠팡 판매 데이터를 기반으로 실질적인 구매 전환율과 ROAS를 끌어올리는 커머스 전문 실행사입니다.',
    strengths: [
      '상품 마진 구조에 맞춘 입찰가·키워드 정밀 운영',
      '상세페이지 이탈률 개선 및 구매전환 동선 진단',
      '일별 ROAS·클릭률 추적 및 비효율 소재 즉시 교체'
    ],
    portfolio: [
      '생활용품 스토어 쇼핑 검색광고 ROAS 420% 달성',
      '쿠팡 카테고리 베스트셀러 진입을 위한 상품 상세·광고 세팅'
    ],
    process: ['01. 상품·마진 구조 분석', '02. 쇼핑 광고 세팅', '03. 일별 효율 최적화'],
    contact: '010-0000-4444',
    kakaoUrl: 'https://open.kakao.com/o/YOUR_KAKAO_LINK'
  }
];

/* =========================================================
   1. 메인 페이지 (index.html) 동작
   ========================================================= */
const agencyGrid = document.getElementById('agencyGrid');
if (agencyGrid) {
  const state = { filterCategory: null, keyword: '' };
  const filterStatusText = document.getElementById('filterStatusText');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  function renderAgencies() {
    const q = state.keyword.trim().toLowerCase();
    const list = AGENCIES.filter((item) => {
      const matchCat = !state.filterCategory || item.categories.includes(state.filterCategory);
      const matchKey = !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
      return matchCat && matchKey;
    });

    if (state.filterCategory || state.keyword) {
      resetFilterBtn.hidden = false;
      if (filterStatusText) filterStatusText.textContent = `선택 조건에 맞는 대표 인증 실행사 ${list.length}곳입니다`;
    } else {
      resetFilterBtn.hidden = true;
      if (filterStatusText) filterStatusText.textContent = '현직 실행사 대표의 심사를 통과한 직거래 파트너입니다';
    }

    if (list.length === 0) {
      agencyGrid.innerHTML =
        '<div style="grid-column:1/-1;text-align:center;padding:36px;color:#64748b;">조건에 맞는 실행사가 없습니다.</div>';
      return;
    }

    agencyGrid.innerHTML = list
      .map(
        (a) => `
        <article class="agency-card">
          <div class="agency-banner" style="background-image:url('${a.image}');">
            <span class="badge-cert">대표 인증</span>
          </div>
          <div class="agency-body">
            <h3 class="agency-name">${a.name}</h3>
            <p class="agency-desc">${a.desc}</p>
            <a href="detail.html?id=${a.id}" class="btn-detail" style="display:block;text-align:center;text-decoration:none;">상세보기</a>
          </div>
        </article>
      `
      )
      .join('');
  }

  document.querySelectorAll('.cat-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.cat-card').forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      state.filterCategory = card.dataset.cat;
      renderAgencies();
      document.getElementById('agencies').scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      state.filterCategory = null;
      state.keyword = '';
      document.getElementById('searchInput').value = '';
      document.getElementById('mobileSearchInput').value = '';
      document.querySelectorAll('.cat-card').forEach((c) => c.classList.remove('selected'));
      renderAgencies();
    });
  }

  const searchBtn = document.getElementById('searchBtn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      state.keyword = document.getElementById('searchInput').value;
      renderAgencies();
      document.getElementById('agencies').scrollIntoView({ behavior: 'smooth' });
    });
  }

  const mobileSearchInput = document.getElementById('mobileSearchInput');
  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', (e) => {
      state.keyword = e.target.value;
      renderAgencies();
    });
  }

  renderAgencies();
}

/* =========================================================
   2. 상세 페이지 (detail.html) 동작
   ========================================================= */
const detailContainer = document.getElementById('detailPageContainer');
if (detailContainer) {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id')) || 1;
  const agency = AGENCIES.find((item) => item.id === id) || AGENCIES;

  document.title = `${agency.name} - 실행사 모아`;

  detailContainer.innerHTML = `
    <!-- 상단 업체 배너 -->
    <section class="detail-hero-banner" style="background-image:url('${agency.image}');">
      <div class="detail-hero-overlay"></div>
      <div class="container detail-hero-inner">
        <span class="badge-cert">현직 대표 5단계 인증 완료</span>
        <p class="detail-kicker">${agency.kicker}</p>
        <h1>${agency.name}</h1>
        <p class="detail-sub">${agency.desc}</p>
        <div class="detail-tags">
          ${agency.tags.map((t) => `<span>${t}</span>`).join('')}
        </div>
      </div>
    </section>

    <!-- 본문 2단 구성 -->
    <section class="container detail-content-grid">
      <div class="detail-left">
        <!-- 업체별 맞춤형 창작 상세 이미지 -->
        <div class="detail-box">
          <h2>업체 소개 비주얼</h2>
          <div class="detail-showcase-wrap">
            <img
              src="${agency.detailImage}"
              alt="${agency.name} 상세 소개 이미지"
              class="detail-showcase-img"
              onerror="this.onerror=null;this.src='${agency.image}';"
            />
            <p class="detail-showcase-caption">${agency.detailCaption}</p>
          </div>
        </div>

        <div class="detail-box">
          <h2>업체 소개</h2>
          <p>${agency.intro}</p>
        </div>

        <div class="detail-box">
          <h2>핵심 강점</h2>
          <ul class="detail-check-list">
            ${agency.strengths.map((s) => `<li><span>✔</span> ${s}</li>`).join('')}
          </ul>
        </div>

        <div class="detail-box">
          <h2>주요 집행 포트폴리오</h2>
          <ul class="detail-portfolio-list">
            ${agency.portfolio.map((p) => `<li>${p}</li>`).join('')}
          </ul>
        </div>

        <div class="detail-box">
          <h2>진행 프로세스</h2>
          <div class="detail-process-grid">
            ${agency.process.map((step) => `<div class="proc-step">${step}</div>`).join('')}
          </div>
        </div>
      </div>

      <aside class="detail-right">
        <div class="detail-contact-card">
          <span class="contact-pill">중개수수료 0원 직거래</span>
          <h3>${agency.name}에<br />바로 연결하기</h3>
          <p>대행사 중간 마진 없이 실행사 담당자와 직접 상담하실 수 있습니다.</p>

          <a href="${agency.kakaoUrl}" target="_blank" rel="noopener noreferrer" class="btn-kakao-modal">
            <span class="talk-bubble">TALK</span> 카카오톡 직거래 상담
          </a>
          <a href="tel:${agency.contact}" class="btn-call-direct">
            📞 담당자 전화 연결 (${agency.contact})
          </a>
        </div>
      </aside>
    </section>
  `;
}

/* =========================================================
   3. 공용 입점문의 모달 제어
   ========================================================= */
function openPartnerModal() {
  const modal = document.getElementById('partnerModal');
  if (modal) modal.hidden = false;
}
function closePartnerModal() {
  const modal = document.getElementById('partnerModal');
  if (modal) modal.hidden = true;
}
const partnerForm = document.getElementById('partnerForm');
if (partnerForm) {
  partnerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('입점 심사 신청이 접수되었습니다. 검토 후 빠르게 연락드리겠습니다.');
    e.target.reset();
    closePartnerModal();
  });
}
