const AGENCIES = [
  {
    id: 1,
    name: '온앤어스',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    categories: ['블로그', '리뷰'],
    desc: '블로그 체험단 · 실사용 리뷰 배포 전문',
    intro: '자체 모집한 실사용자 리뷰어 풀을 보유한 블로그·리뷰 전문 실행사입니다.',
    portfolio: [
      '뷰티 브랜드 신제품 체험단 300건 진행 (자연 검색 유입 2.4배 증가)',
      '로컬 F&B 매장 12곳 방문형 리뷰 및 플레이스 콘텐츠 최적화'
    ]
  },
  {
    id: 2,
    name: '플랜비 검색랩',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    categories: ['블로그', '상위노출'],
    desc: '네이버 플레이스 · 키워드 상위노출 전문',
    intro: '재하청 없이 자체 SEO 분석팀이 직접 운영하는 검색 상위노출 전문 실행사입니다.',
    portfolio: [
      '수도권 병·의원 및 학원 핵심 지역 키워드 상위권 안착',
      '브랜드 블로그 월간 발행 대행 및 검색 점유율 개선'
    ]
  },
  {
    id: 3,
    name: '브릿지 스튜디오',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    categories: ['인스타'],
    desc: '인스타 릴스 · 숏폼 바이럴 시딩 전문',
    intro: '자체 촬영 스튜디오를 갖추고 릴스 기획부터 인플루언서 시딩까지 원스톱으로 실행합니다.',
    portfolio: [
      '패션·리빙 브랜드 릴스 캠페인 누적 조회수 180만 회 달성',
      '신규 론칭 식품 마이크로 인플루언서 150명 동시 시딩'
    ]
  },
  {
    id: 4,
    name: '커머스 팩토리',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    categories: ['네이버쇼핑', '쿠팡쇼핑', 'CPA'],
    desc: '네이버·쿠팡 쇼핑 구매전환 광고 전문',
    intro: '스마트스토어와 쿠팡 판매 데이터를 기반으로 실질적인 구매 전환율을 끌어올립니다.',
    portfolio: [
      '생활용품 스토어 쇼핑 검색광고 ROAS 420% 달성',
      '쿠팡 카테고리 베스트셀러 진입을 위한 상품 상세·광고 세팅'
    ]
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
      item.desc.toLowerCase().includes(q);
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
          <button type="button" class="btn-detail" onclick="openDetailModal(${a.id})">상세보기</button>
        </div>
      </article>
    `
    )
    .join('');
}

// 카테고리 필터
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

// PC & 모바일 검색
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
    <div style="height:140px;border-radius:12px;background:url('${a.image}') center/cover;position:relative;margin-bottom:14px;">
      <span class="badge-cert" style="position:absolute;top:12px;left:12px;">현직 대표 5단계 인증</span>
    </div>
    <h3 style="font-size:20px;font-weight:800;margin-bottom:4px;">${a.name}</h3>
    <p style="font-size:13px;color:#475569;margin-bottom:14px;">${a.desc}</p>
    <div style="margin-bottom:14px;">
      <h4 style="font-size:14px;font-weight:800;margin-bottom:6px;">업체 소개</h4>
      <p style="font-size:13px;color:#334155;">${a.intro}</p>
    </div>
    <div style="margin-bottom:16px;">
      <h4 style="font-size:14px;font-weight:800;margin-bottom:6px;">주요 포트폴리오</h4>
      <ul style="list-style:none;display:flex;flex-direction:column;gap:6px;font-size:13px;color:#334155;">
        ${a.portfolio.map((p) => `<li style="background:#f8fafc;padding:8px 10px;border-radius:8px;">• ${p}</li>`).join('')}
      </ul>
    </div>
    <a href="https://open.kakao.com/o/YOUR_KAKAO_LINK" target="_blank" rel="noopener noreferrer" class="btn-kakao-modal" style="margin-bottom:0;">
      <span class="talk-bubble">TALK</span> ${a.name} 카카오톡 직거래 연결
    </a>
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
