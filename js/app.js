// 실행사모아 (실모) 인터랙션 스크립트 - js/main.js

// 1. 7개 메인 카테고리 데이터 ('전체' 제외)
const CATEGORIES = [
  { id: '블로그·체험단', short: '블로그·체험단', desc: '체험단 · 브랜드 블로그', bg: 'bg-blue-50', border: 'border-blue-100', emoji: '✍️' },
  { id: '리뷰·평판 관리', short: '리뷰·평판 관리', desc: '영수증 · 별점 관리', bg: 'bg-amber-50', border: 'border-amber-100', emoji: '⭐' },
  { id: '네이버 검색 상위노출', short: '네이버 검색 상위노출', desc: '플레이스 · 키워드', bg: 'bg-emerald-50', border: 'border-emerald-100', emoji: '📈' },
  { id: '인스타·SNS', short: '인스타·SNS', desc: '릴스 · 계정 육성', bg: 'bg-pink-50', border: 'border-pink-100', emoji: '📱' },
  { id: '네이버 쇼핑', short: '네이버 쇼핑', desc: '스마트스토어 유입', bg: 'bg-green-50', border: 'border-green-100', emoji: '🛍️' },
  { id: '쿠팡 쇼핑', short: '쿠팡 쇼핑', desc: '쿠팡 랭킹 · 체험단', bg: 'bg-orange-50', border: 'border-orange-100', emoji: '🛒' },
  { id: '성과형 광고 (CPA)', short: '성과형 광고 (CPA)', desc: 'DB 수집 · 전환 과금', bg: 'bg-indigo-50', border: 'border-indigo-100', emoji: '🎯' },
];

// 2. 예시 실행사 데이터
const AGENCIES = [
  {
    id: 1, name: '온앤어스 마케팅', code: 'ON', color: 'bg-blue-600',
    premium: true, verifiedDate: '2026.11',
    categories: ['블로그·체험단', '리뷰·평판 관리', '네이버 검색 상위노출'],
    summary: '블로그 · 후기 · 상위노출 최적화 전문',
    reviewerComment: '"집행 내역과 고객사 확인이 깔끔했고, 결과 보고서 품질이 매우 우수한 업체입니다."',
    reviewer: '김OO 심사위원',
    jobs: 1240, response: '30분', retention: 82, price: '월 50만원~', tags: ['#블로그', '#체험단', '#상위노출']
  },
  {
    id: 2, name: 'PlanB 컴퍼니', code: 'PB', color: 'bg-slate-900',
    premium: true, verifiedDate: '2026.10',
    categories: ['인스타·SNS', '블로그·체험단'],
    summary: '인스타 릴스 · SNS 바이럴 통합 대행',
    reviewerComment: '"릴스 기획·촬영과 계정 운영을 직접 수행하며, 소상공인 성공 사례가 많습니다."',
    reviewer: '이OO 심사위원',
    jobs: 860, response: '1시간', retention: 76, price: '건당 3만원~', tags: ['#인스타', '#릴스', '#SNS바이럴']
  },
  {
    id: 3, name: '브릿지마케팅', code: 'BR', color: 'bg-emerald-600',
    premium: true, verifiedDate: '2026.09',
    categories: ['네이버 검색 상위노출', '리뷰·평판 관리'],
    summary: '네이버 플레이스 · 키워드 상위노출 전문',
    reviewerComment: '"키워드 상위 유지 기간이 안정적이고, 사후 관리 응대 속도가 매우 빠릅니다."',
    reviewer: '김OO 심사위원',
    jobs: 2010, response: '20분', retention: 88, price: '월 40만원~', tags: ['#플레이스', '#상위노출', '#키워드']
  },
  {
    id: 4, name: 'C-FACTORY', code: 'CF', color: 'bg-zinc-900',
    premium: true, verifiedDate: '2026.11',
    categories: ['네이버 쇼핑', '쿠팡 쇼핑', '인스타·SNS'],
    summary: '스마트스토어 · 쿠팡 커머스 마케팅 전문',
    reviewerComment: '"쿠팡·스마트스토어 운영 경험이 풍부하고 물량별 단가 협의가 유연합니다."',
    reviewer: '박OO 심사위원',
    jobs: 540, response: '2시간', retention: 71, price: '견적 문의', tags: ['#N쇼핑', '#C쇼핑', '#커머스']
  },
  {
    id: 5, name: '모즈 컴퍼니', code: 'MZ', color: 'bg-pink-600',
    premium: false, verifiedDate: '2026.12',
    categories: ['인스타·SNS'],
    summary: '소상공인 릴스 제작 전문, 촬영 포함 올인원 패키지',
    reviewerComment: '"자체 촬영팀을 보유해 퀄리티 대비 단가가 합리적입니다."',
    reviewer: '이OO 심사위원',
    jobs: 420, response: '40분', retention: 79, price: '월 35만원~', tags: ['#인스타', '#릴스제작']
  },
  {
    id: 6, name: '리뷰온', code: 'RV', color: 'bg-amber-500',
    premium: false, verifiedDate: '2026.12',
    categories: ['리뷰·평판 관리', '블로그·체험단'],
    summary: '실결제 영수증 리뷰 및 브랜드 평판 가이드라인 준수 업체',
    reviewerComment: '"어뷰징 없이 실사용자 기반 프로세스로 안전하게 진행합니다."',
    reviewer: '김OO 심사위원',
    jobs: 980, response: '25분', retention: 85, price: '건당 1.5만원~', tags: ['#리뷰관리', '#체험단']
  },
  {
    id: 7, name: '애드포인트', code: 'AD', color: 'bg-indigo-600',
    premium: false, verifiedDate: '2026.11',
    categories: ['성과형 광고 (CPA)', '네이버 쇼핑', '쿠팡 쇼핑'],
    summary: '대행사 하청 가능 · 타겟 DB 수집 및 CPA 물량 소화력 우수',
    reviewerComment: '"전환 단가 리포팅이 투명하고 대량 트래픽 대응이 가능합니다."',
    reviewer: '박OO 심사위원',
    jobs: 1520, response: '1시간', retention: 80, price: '견적 문의', tags: ['#CPA', '#DB수집', '#하청가능']
  }
];

let selectedCategory = null;
let searchQuery = '';

// 3. 상단 실시간 매칭 티커 롤링
const TICKER_MESSAGES = [
  '[블로그·체험단] 홍대 맛집 브랜드 체험단 20팀 매칭 완료 (3분 전)',
  '[네이버 검색 상위노출] 강남 피부과 플레이스 최적화 상담 완료 (7분 전)',
  '[쿠팡 쇼핑] 생활용품 신제품 런칭 마케팅 직거래 매칭 (12분 전)',
  '[성과형 광고 (CPA)] 보험·렌탈 DB 수집 전문 실행사 연결 완료 (18분 전)'
];

let tickerIdx = 0;
setInterval(() => {
  tickerIdx = (tickerIdx + 1) % TICKER_MESSAGES.length;
  const el = document.getElementById('liveTickerText');
  if (el) el.textContent = TICKER_MESSAGES[tickerIdx];
}, 4000);

// 4. 1분 맞춤 실행사 추천받기 3문항 버튼 이벤트
['q1Group', 'q2Group', 'q3Group'].forEach(groupId => {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-btn');
    if (!btn) return;
    group.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

function applyRecommendation() {
  const q1 = document.querySelector('#q1Group .choice-btn.selected')?.dataset.val;
  const q2 = document.querySelector('#q2Group .choice-btn.selected')?.dataset.val;
  const q3 = document.querySelector('#q3Group .choice-btn.selected')?.dataset.val;
  selectedCategory = q1 || null;
  renderAll();
  showToast(`[${q1} · ${q2} · ${q3}] 맞춤 검증 실행사를 추렸습니다.`);
  document.getElementById('premium')?.scrollIntoView({ behavior: 'smooth' });
}

// 5. 필터 및 검색 제어
function selectCategory(catId) {
  selectedCategory = (selectedCategory === catId) ? null : catId;
  renderAll();
}

function clearCategoryFilter() {
  selectedCategory = null;
  renderAll();
}

function resetAllFilters() {
  selectedCategory = null;
  searchQuery = '';
  const pcInput = document.getElementById('pcSearchInput');
  const mobInput = document.getElementById('mobileSearchInput');
  if (pcInput) pcInput.value = '';
  if (mobInput) mobInput.value = '';
  renderAll();
}

// 6. 카테고리 그리드 렌더링
function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map(cat => {
    const isActive = selectedCategory === cat.id;
    return `
      <button onclick="selectCategory('${cat.id}')"
        class="cat-card ${cat.bg} ${cat.border} ${isActive ? 'active' : ''} border rounded-2xl p-4 text-left flex flex-col items-center justify-center text-center cursor-pointer">
        <div class="w-11 h-11 rounded-2xl bg-white shadow-sm flex items-center justify-center text-xl mb-2.5">${cat.emoji}</div>
        <div class="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">${cat.short}</div>
        <div class="text-[11px] text-slate-500 mt-1 hidden sm:block">${cat.desc}</div>
      </button>
    `;
  }).join('');

  document.getElementById('clearCatBtn')?.classList.toggle('hidden', !selectedCategory);
  const badge = document.getElementById('activeFilterBadge');
  if (badge) {
    if (selectedCategory) {
      badge.textContent = `선택 분야: ${selectedCategory}`;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
}

// 7. 실행사 필터링 & 정렬
function getFilteredAgencies() {
  const sortSelect = document.getElementById('sortSelect');
  const sortBy = sortSelect ? sortSelect.value : 'latest';

  let list = AGENCIES.filter(a => {
    const matchCat = !selectedCategory || a.categories.includes(selectedCategory);
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = !q ||
      a.name.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.categories.some(c => c.toLowerCase().includes(q)) ||
      a.tags.some(t => t.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  if (sortBy === 'jobs') list.sort((a, b) => b.jobs - a.jobs);
  else if (sortBy === 'retention') list.sort((a, b) => b.retention - a.retention);
  else list.sort((a, b) => b.verifiedDate.localeCompare(a.verifiedDate));

  return list;
}

// 8. 전체 화면 렌더링
function renderAll() {
  renderCategories();
  const filtered = getFilteredAgencies();
  const premiumList = filtered.filter(a => a.premium);

  const pGrid = document.getElementById('premiumGrid');
  if (pGrid) {
    if (premiumList.length === 0) {
      pGrid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-6 text-center text-xs text-slate-500">선택하신 조건의 프리미엄 실행사가 없습니다. 아래 전체 인증 실행사를 확인해 보세요.</div>`;
    } else {
      pGrid.innerHTML = premiumList.map(a => `
        <div class="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between relative">
          <span class="absolute top-3.5 right-3.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-400">광고</span>
          <div>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-11 h-11 rounded-xl ${a.color} text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm">${a.code}</div>
              <div class="min-w-0">
                <div class="text-sm font-extrabold text-slate-900 truncate">${a.name}</div>
                <div class="text-[11px] text-slate-500 truncate">${a.categories.slice(0, 2).join(' · ')}</div>
              </div>
            </div>

            <div class="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded-md mb-2.5">
              <span>✓ 대표 인증</span>
              <span class="text-amber-500">•</span>
              <span>${a.verifiedDate}</span>
            </div>

            <div class="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 leading-relaxed mb-4 border border-slate-100">
              <p>${a.reviewerComment}</p>
              <div class="text-[11px] font-semibold text-slate-400 mt-1.5">— ${a.reviewer}</div>
            </div>

            <div class="grid grid-cols-3 gap-1 text-center py-2.5 border-y border-slate-100 mb-3">
              <div>
                <div class="text-xs font-extrabold text-slate-900">${a.jobs.toLocaleString()}건</div>
                <div class="text-[10px] text-slate-400">누적 작업</div>
              </div>
              <div class="border-x border-slate-100">
                <div class="text-xs font-extrabold text-slate-900">${a.response}</div>
                <div class="text-[10px] text-slate-400">평균 응답</div>
              </div>
              <div>
                <div class="text-xs font-extrabold text-brand-600">${a.retention}%</div>
                <div class="text-[10px] text-slate-400">재계약률</div>
              </div>
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-[11px] text-slate-400">시작 단가</span>
              <span class="text-sm font-extrabold text-brand-600">${a.price}</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <button onclick="openModal('quoteModal', '${a.name} 견적 문의')" class="py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition">견적 문의</button>
              <button onclick="showToast('${a.name} 카카오톡 오픈채팅 상담으로 연결됩니다.')" class="py-2 rounded-lg bg-amber-300 hover:bg-amber-400 text-slate-900 text-xs font-bold transition">카톡 상담</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  const dir = document.getElementById('directoryList');
  const empty = document.getElementById('emptyState');
  if (dir && empty) {
    if (filtered.length === 0) {
      dir.innerHTML = '';
      empty.classList.remove('hidden');
    } else {
      empty.classList.add('hidden');
      dir.innerHTML = filtered.map(a => `
        <div class="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-brand-300 transition">
          <div class="flex items-start sm:items-center gap-3.5 min-w-0">
            <div class="w-11 h-11 rounded-xl ${a.color} text-white font-extrabold text-sm flex items-center justify-center shrink-0">${a.code}</div>
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-sm sm:text-base font-extrabold text-slate-900">${a.name}</span>
                <span class="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">대표 인증 · ${a.verifiedDate}</span>
              </div>
              <p class="text-xs text-slate-600 mt-1 truncate">${a.summary}</p>
              <div class="flex flex-wrap gap-1.5 mt-1.5">
                ${a.tags.map(t => `<span class="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">${t}</span>`).join('')}
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
            <div class="text-left sm:text-right">
              <div class="text-sm font-extrabold text-brand-600">${a.price}</div>
              <div class="text-[11px] text-slate-400">누적 ${a.jobs.toLocaleString()}건 · 재계약 ${a.retention}%</div>
            </div>
            <button onclick="openModal('quoteModal', '${a.name} 견적 문의')" class="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition shrink-0">
              견적 문의
            </button>
          </div>
        </div>
      `).join('');
    }
  }
}

// 9. PC / 모바일 검색창 동기화
['pcSearchInput', 'mobileSearchInput'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    const pcInput = document.getElementById('pcSearchInput');
    const mobInput = document.getElementById('mobileSearchInput');
    if (pcInput) pcInput.value = searchQuery;
    if (mobInput) mobInput.value = searchQuery;
    renderAll();
  });
});

// 10. 모달 & 토스트 제어
function openModal(id, titleText) {
  if (titleText && id === 'quoteModal') {
    const titleEl = document.getElementById('quoteModalTitle');
    if (titleEl) titleEl.textContent = titleText;
  }
  const m = document.getElementById(id);
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
  }
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) {
    m.classList.add('hidden');
    m.classList.remove('flex');
  }
}

function handleFormSubmit(e, modalId, msg) {
  e.preventDefault();
  e.target.reset();
  closeModal(modalId);
  showToast(msg);
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 3200);
}

// 초기 실행
document.addEventListener('DOMContentLoaded', () => {
  renderAll();
});
