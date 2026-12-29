const AGENCIES = [
  {
    id: 1,
    name: '온앤어스',
    kicker: '에디토리얼 · 체험단 실행사',
    tier: '프리미엄',
    categories: ['블로그', '리뷰'],
    bannerBg: 'linear-gradient(135deg, #c2410c 0%, #ea580c 55%, #fb923c 100%)',
    desc: '블로그 체험단 · 실사용 리뷰 배포 전문',
    tags: ['#자체체험단', '#실사용리뷰', '#원고직접작성'],
    intro: '자체 모집한 실사용자 리뷰어 풀을 보유한 블로그·리뷰 전문 실행사입니다.',
    portfolio: [
      '프리미엄 뷰티 브랜드 신제품 체험단 300건 진행 (자연 검색 유입 2.4배 증가)',
      '로컬 F&B 매장 12곳 방문형 리뷰 및 플레이스 콘텐츠 최적화'
    ],
    process: ['1. 키워드·타깃 분석', '2. 리뷰어 매칭·배포', '3. 결과 리포트 전달'],
    contact: '010-0000-1111'
  },
  {
    id: 2,
    name: '플랜비 검색랩',
    kicker: '검색 로직 · 플레이스 실행사',
    tier: 'AD',
    categories: ['블로그', '상위노출'],
    bannerBg: 'linear-gradient(135deg, #0f766e 0%, #0d9488 55%, #2dd4bf 100%)',
    desc: '네이버 플레이스 · 키워드 상위노출 전문',
    tags: ['#플레이스상위', '#검색최적화', '#직접실행'],
    intro: '재하청 없이 자체 SEO 분석팀이 직접 운영하는 검색 상위노출 전문 실행사입니다.',
    portfolio: [
      '수도권 병·의원 및 학원 핵심 지역 키워드 상위권 안착',
      '브랜드 블로그 월간 발행 대행 및 검색 점유율 개선'
    ],
    process: ['1. 현황·경쟁도 진단', '2. 맞춤 SEO 세팅', '3. 주간 순위 모니터링'],
    contact: '010-0000-2222'
  },
  {
    id: 3,
    name: '브릿지 스튜디오',
    kicker: '숏폼 · 인스타 바이럴 실행사',
    tier: '프리미엄',
    categories: ['인스타'],
    bannerBg: 'linear-gradient(135deg, #6d28d9 0%, #9333ea 55%, #ec4899 100%)',
    desc: '인스타 릴스 · 숏폼 바이럴 시딩 전문',
    tags: ['#자체스튜디오', '#릴스제작', '#인플루언서시딩'],
    intro: '자체 촬영 스튜디오를 갖추고 릴스 기획부터 인플루언서 시딩까지 원스톱으로 실행합니다.',
    portfolio: [
      '패션·리빙 브랜드 릴스 캠페인 누적 조회수 180만 회 달성',
      '신규 론칭 식품 마이크로 인플루언서 150명 동시 시딩'
    ],
    process: ['1. 숏폼 콘셉트 기획', '2. 촬영 및 시딩 집행', '3. 도달·전환 리포트'],
    contact: '010-0000-3333'
  },
  {
    id: 4,
    name: '커머스 팩토리',
    kicker: '쇼핑몰 · 퍼포먼스 실행사',
    tier: 'AD',
    categories: ['네이버쇼핑', '쿠팡쇼핑', 'CPA'],
    bannerBg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)',
    desc: '네이버·쿠팡 쇼핑 구매전환 광고 전문',
    tags: ['#쇼핑검색광고', '#로켓그로스', '#ROAS최적화'],
    intro: '스마트스토어와 쿠팡 판매 데이터를 기반으로 실질적인 구매 전환율을 끌어올립니다.',
    portfolio: [
      '생활용품 스토어 쇼핑 검색광고 ROAS 420% 달성',
      '쿠팡 카테고리 베스트셀러 진입을 위한 상품 상세·광고 세팅'
    ],
    process: ['1. 상품·마진 구조 분석', '2. 쇼핑 광고 세팅', '3. 일별 효율 최적화'],
    contact: '010-0000-4444'
  }
];

const state = {
  filterCategory: null,
  keyword: ''
};

const agencyGrid = document.getElementById('agencyGrid');
const filterStatusText = document.getElementById('filterStatusText');
const resetFilterBtn = document.getElementById('resetFilterBtn');

function renderAgencies() {
  const q = state.keyword.trim().toLowerCase();
  const list = AGENCIES.filter((item) => {
    const matchCat = !state.filterCategory || item.categories.includes(state.filterCategory);
    const matchKey =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchKey;
  });

  if (state.filterCategory || state.keyword) {
    resetFilterBtn.hidden = false;
    filterStatusText.textContent = `선택하신 조건에 맞는 대표 인증 실행사 ${list.length}곳입니다.`;
  } else {
    resetFilterBtn.hidden = true;
    filterStatusText.textContent = '업체별 맞춤 배너와 전문 분야를 확인하고 상세보기로 바로 연결하세요.';
  }

  if (list.length === 0) {
    agencyGrid.innerHTML =
      '<div style="grid-column:1/-1;text-align:center;padding:36px;color:#64748b;">조건에 맞는 실행사가 없습니다. 전체 보기로 초기화해 보세요.</div>';
    return;
  }

  agencyGrid.innerHTML = list
    .map(
      (a) => `
      <article class="agency-card">
        <div class="agency-banner" style="background:${a.bannerBg};">
          <div class="banner-top">
            <span class="badge-cert">★ 대표 인증</span>
            <span class="badge-tier">${a.tier}</span>
          </div>
          <div class="banner-bottom">
            <div class="banner-kicker">${a.kicker}</div>
            <div class="banner-name">${a.name}</div>
          </div>
        </div>
        <div class="agency-body">
          <p class="agency-desc">${a.desc}</p>
          <div class="agency-tags">
            ${a.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <button type="button" class="btn-detail" onclick="openDetailModal(${a.id})">상세보기</button>
        </div>
      </article>
    `
    )
    .join('');
}

// 카테고리 필터 클릭
document.querySelectorAll('.cat-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.cat-card').forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');
    state.filterCategory = card.dataset.cat;
    renderAgencies();
    document.getElementById('agencies').scrollIntoView({ behavior: 'smooth' });
  });
});

// 초기화
resetFilterBtn.addEventListener('click', () => {
  state.filterCategory = null;
  state.keyword = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('mobileSearchInput').value = '';
  document.querySelectorAll('.cat-card').forEach((c) => c.classList.remove('selected'));
  renderAgencies();
});

// 검색
document.getElementById('searchBtn').addEventListener('click', () => {
  state.keyword = document.getElementById('searchInput').value;
  renderAgencies();
  document.getElementById('agencies').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('mobileSearchInput').addEventListener('input', (e) => {
  state.keyword = e.target.value;
  renderAgencies();
});

// 상세보기 모달
function openDetailModal(id) {
  const a = AGENCIES.find((item) => item.id === id);
  if (!a) return;

  document.getElementById('detailContent').innerHTML = `
    <div class="detail-hero" style="background:${a.bannerBg};">
      <span class="badge-cert">★ 현직 대표 5단계 인증 완료</span>
      <h3>${a.name}</h3>
      <p style="font-size:13px;opacity:0.92;margin-top:4px;">${a.desc}</p>
    </div>

    <div class="detail-section">
      <h4>업체 소개</h4>
      <p style="font-size:13px;color:#334155;">${a.intro}</p>
    </div>

    <div class="detail-section">
      <h4>주요 집행 포트폴리오</h4>
      <ul class="detail-list">
        ${a.portfolio.map((p) => `<li>• ${p}</li>`).join('')}
      </ul>
    </div>

    <div class="detail-section">
      <h4>진행 프로세스</h4>
      <div class="process-row">
        ${a.process.map((step) => `<div>${step}</div>`).join('')}
      </div>
    </div>

    <div class="detail-actions">
      <button type="button" class="btn-direct-kakao" onclick="alert('${a.name} 카카오톡 오픈채팅으로 연결합니다.')">카카오톡 직거래 연결</button>
      <button type="button" class="btn-direct-call" onclick="alert('${a.name} 담당자(${a.contact}) 연결을 요청했습니다.')">담당자 전화 연결</button>
    </div>
  `;
  document.getElementById('detailModal').hidden = false;
}

function closeDetailModal() {
  document.getElementById('detailModal').hidden = true;
}

// 입점문의 모달
function openPartnerModal() {
  document.getElementById('partnerModal').hidden = false;
}
function closePartnerModal() {
  document.getElementById('partnerModal').hidden = true;
}
document.getElementById('partnerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('입점 심사 신청이 접수되었습니다. 검토 후 빠르게 연락드리겠습니다.');
  e.target.reset();
  closePartnerModal();
});

renderAgencies();
