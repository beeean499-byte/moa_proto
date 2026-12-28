const AGENCIES = [
  {
    id: 1,
    code: 'ON',
    colorBg: '#e0f2fe',
    colorText: '#0369a1',
    name: '온앤어스 마케팅',
    categories: ['블로그', '리뷰', '인스타'],
    quote: '전문성과 책임감 있는 서비스로 광고 효율이 크게 올랐습니다.',
    works: 560,
    response: '15분',
    retention: '98%'
  },
  {
    id: 2,
    code: 'PB',
    colorBg: '#ffedd5',
    colorText: '#c2410c',
    name: 'PlanB 컴퍼니',
    categories: ['블로그', '상위노출'],
    quote: '네이버 블로그·플레이스 상위노출에 특화된 실행사입니다.',
    works: 320,
    response: '20분',
    retention: '95%'
  },
  {
    id: 3,
    code: 'BR',
    colorBg: '#fce7f3',
    colorText: '#be185d',
    name: '브릿지마케팅',
    categories: ['인스타', '유튜브', 'CPA'],
    quote: '인스타 릴스·시딩 및 퍼포먼스 광고 전문입니다.',
    works: 415,
    response: '10분',
    retention: '97%'
  },
  {
    id: 4,
    code: 'CF',
    colorBg: '#dcfce7',
    colorText: '#15803d',
    name: 'C-FACTORY',
    categories: ['네이버쇼핑', '쿠팡쇼핑', '쇼핑', 'CPA'],
    quote: '쇼핑몰 리뷰·구매전환 마케팅 효율이 압도적입니다.',
    works: 285,
    response: '30분',
    retention: '96%'
  }
];

const state = {
  field: '블로그',
  goal: '매출 증가',
  budget: '50만원 이하',
  filterCategory: null,
  keyword: ''
};

const agencyGrid = document.getElementById('agencyGrid');
const filterStatusText = document.getElementById('filterStatusText');
const resetFilterBtn = document.getElementById('resetFilterBtn');

function renderAgencies() {
  const list = AGENCIES.filter((item) => {
    const matchCat = !state.filterCategory || item.categories.includes(state.filterCategory);
    const q = state.keyword.trim().toLowerCase();
    const matchKey =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.quote.toLowerCase().includes(q) ||
      item.categories.some((c) => c.toLowerCase().includes(q));
    return matchCat && matchKey;
  });

  if (state.filterCategory || state.keyword) {
    resetFilterBtn.hidden = false;
    filterStatusText.textContent = `선택 조건에 맞는 실행사 ${list.length}곳을 찾았습니다.`;
  } else {
    resetFilterBtn.hidden = true;
    filterStatusText.textContent = '현직 대행사 대표 3인의 5단계 심사를 통과한 직거래 파트너입니다.';
  }

  if (list.length === 0) {
    agencyGrid.innerHTML =
      '<div style="grid-column:1/-1;text-align:center;padding:24px;color:#64748b;font-size:12px;">조건에 맞는 실행사가 없습니다.</div>';
    return;
  }

  agencyGrid.innerHTML = list
    .map(
      (a) => `
      <article class="agency-card">
        <div class="agency-top">
          <div class="logo-tile" style="background:${a.colorBg};color:${a.colorText};">${a.code}</div>
          <div>
            <span class="cert-badge">대표 인증</span>
            <div class="agency-name">${a.name}</div>
          </div>
        </div>
        <div class="agency-quote">“${a.quote}”</div>
        <div class="agency-meta">
          누적 <strong>${a.works}건</strong> · 응답 <strong>${a.response}</strong> · 재계약 <strong>${a.retention}</strong>
        </div>
        <div class="agency-btns">
          <button type="button" class="btn btn-primary" onclick="openModal('${a.name} 견적 문의')">견적 문의</button>
          <button type="button" class="btn btn-kakao" onclick="openModal('${a.name} 카톡 상담')">카톡 상담</button>
        </div>
      </article>
    `
    )
    .join('');
}

// PC 칩 선택
document.querySelectorAll('.chip-list').forEach((groupEl) => {
  const key = groupEl.dataset.group;
  groupEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    groupEl.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    state[key] = btn.dataset.val;
  });
});

// 모바일 셀렉트 선택 동기화
document.getElementById('mField').addEventListener('change', (e) => { state.field = e.target.value; });
document.getElementById('mGoal').addEventListener('change', (e) => { state.goal = e.target.value; });
document.getElementById('mBudget').addEventListener('change', (e) => { state.budget = e.target.value; });

// 1분 맞춤 추천 실행사 보기
document.getElementById('recommendBtn').addEventListener('click', () => {
  state.filterCategory = state.field;
  renderAgencies();
  document.getElementById('agencies').scrollIntoView({ behavior: 'smooth' });
});

// 카테고리 클릭 필터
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
function runSearch(val) {
  state.keyword = val;
  renderAgencies();
  document.getElementById('agencies').scrollIntoView({ behavior: 'smooth' });
}
document.getElementById('searchBtn').addEventListener('click', () => {
  runSearch(document.getElementById('searchInput').value);
});
document.getElementById('mobileSearchInput').addEventListener('input', (e) => {
  state.keyword = e.target.value;
  renderAgencies();
});

// 모달 제어
function openModal(title) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('inquiryModal').hidden = false;
}
function closeModal() {
  document.getElementById('inquiryModal').hidden = true;
}
document.getElementById('inquiryForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('문의가 정상적으로 접수되었습니다. 담당자가 빠르게 연락드리겠습니다.');
  e.target.reset();
  closeModal();
});

renderAgencies();
