// =============================
// 1. DATA
// =============================
const LOAN_PRODUCTS = [
  {
    id: "FE001",
    company: "FE Credit",
    product: "Vay tiêu dùng FE",
    min: 10,
    max: 100,
    duration: "6–36",
    disbursement: "24 giờ",
    area: "34 tỉnh/thành",
    highlight: "Hạn mức đến 100 triệu · Giải ngân 24h · Chỉ cần CCCD",
    link: "https://fin.mfast.vn/?pageID=6719013&platform=mfast",
    color: "#E8F5E9",
    accent: "#16A34A",
    initials: "FE",
    reqs: ["CCCD", "Thu nhập ổn định", "18–65 tuổi"]
  },
  {
    id: "SHB001",
    company: "SHB Finance",
    product: "Vay tiêu dùng SHB",
    min: 10,
    max: 100,
    duration: "6–36",
    disbursement: "12–24 giờ",
    area: "34 tỉnh/thành",
    highlight: "Hồ sơ linh hoạt · Vay đến 100 triệu · Giải ngân 12–24h",
    link: "https://appay.cloudcms.vn/finance/shb_leadgen_direct/onboarding?code=6719013",
    color: "#FFF3E0",
    accent: "#F97316",
    initials: "SHB",
    reqs: ["CCCD", "Không cần thế chấp", "18–65 tuổi"]
  },
  {
    id: "TNEX001",
    company: "TNEX Finance",
    product: "Vay tiêu dùng Tnex",
    min: 5,
    max: 70,
    duration: "6–36",
    disbursement: "2 giờ",
    area: "34 tỉnh/thành",
    highlight: "Duyệt 30 phút · 100% online · Chỉ cần CCCD",
    link: "https://sc.mfast.vn/tnex_lending?code=6719013",
    color: "#E3F2FD",
    accent: "#0288D1",
    initials: "TX",
    reqs: ["CCCD", "100% online", "Duyệt nhanh"]
  },
  {
    id: "VIB001",
    company: "VIB Finance",
    product: "Vay tiêu dùng VIB",
    min: 30,
    max: 30,
    duration: "36",
    disbursement: "24 giờ",
    area: "34 tỉnh/thành",
    highlight: "Không thế chấp · Miễn phí tư vấn · Giải ngân nhanh",
    link: "https://sc.mfast.vn/vib_quick_cash?code=6719013",
    color: "#FCE4EC",
    accent: "#E91E63",
    initials: "VIB",
    reqs: ["CCCD", "Không thế chấp", "18–60 tuổi"]
  },
  {
    id: "F88001",
    company: "F88 Finance",
    product: "Vay tiêu dùng F88",
    min: 5,
    max: 150,
    duration: "6–36",
    disbursement: "24 giờ",
    area: "34 tỉnh/thành",
    highlight: "Vay theo đăng ký xe · Duyệt 15 phút · Chấp nợ xấu",
    link: "https://sc.mfast.vn/f88_lending?code=6719013",
    color: "#F3E5F5",
    accent: "#7B1FA2",
    initials: "F88",
    reqs: ["Đăng ký xe", "Chấp nợ xấu", "18–65 tuổi"]
  },
  {
    id: "SAWAD001",
    company: "SAWAD",
    product: "Vay tiêu dùng SAWAD",
    min: 3,
    max: 100,
    duration: "3–36",
    disbursement: "Trong ngày",
    area: "34 tỉnh/thành",
    highlight: "Vay theo đăng ký xe máy · Thủ tục đơn giản",
    link: "https://sc.mfast.vn/sawad?sale_code=6719013",
    color: "#E8EAF6",
    accent: "#3F51B5",
    initials: "SW",
    reqs: ["Đăng ký xe máy", "Thủ tục đơn giản", "18–65 tuổi"]
  },
  {
    id: "LOTTE001",
    company: "Lotte Finance",
    product: "Vay tiêu dùng Lotte",
    min: 10,
    max: 300,
    duration: "6–48",
    disbursement: "24 giờ",
    area: "34 tỉnh/thành",
    highlight: "Hồ sơ gọn nhẹ · Giải ngân 24h · Không thẩm định người thân",
    link: null,
    color: "#FFF8E1",
    accent: "#F59E0B",
    initials: "LT",
    reqs: ["CCCD", "Không thẩm định thân nhân", "18–60 tuổi"]
  }
];

const BANK_PRODUCTS = [
  {
    id: "MB001",
    bank: "MB Bank",
    product: "Tài khoản ngân hàng MB Bank",
    link: "https://sc.mfast.vn/mbbank_nhn?code=6719013",
    color: "#E3F2FD",
    accent: "#1565C0",
    initials: "MB",
    benefits: ["Mở tài khoản 100% online", "Thẻ miễn phí", "Hoàn tiền mua sắm", "App hiện đại"]
  },
  {
    id: "VP001",
    bank: "VP Bank",
    product: "Tài khoản ngân hàng VP Bank",
    link: "https://sc.mfast.vn/vpbank_neo?code=6719013",
    color: "#E8F5E9",
    accent: "#1B5E20",
    initials: "VP",
    benefits: ["Mở online nhanh 5 phút", "Lãi suất không kỳ hạn", "Chuyển tiền miễn phí", "Nhiều ưu đãi"]
  },
  {
    id: "UOB001",
    bank: "UOB Bank",
    product: "Tài khoản ngân hàng UOB Bank",
    link: "https://sc.mfast.vn/uob_bank?code=6719013",
    color: "#FFF3E0",
    accent: "#E65100",
    initials: "UOB",
    benefits: ["Ngân hàng quốc tế", "Lãi suất hấp dẫn", "Bảo mật cao", "Dịch vụ 24/7"]
  }
];

// =============================
// 2. UTILITIES
// =============================
function qs(selector) { return document.querySelector(selector); }
function qsa(selector) { return document.querySelectorAll(selector); }

// -----------------------------
// 2.1 Page Navigation
// -----------------------------
function switchPage(pageName) {
  qsa('.page').forEach(p => p.classList.remove('active'));
  const target = qs('#page-' + pageName);
  if (target) target.classList.add('active');

  qsa('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageName);
  });

  // close mobile menu if open
  const mobileMenu = qs('#mobile-menu');
  if (mobileMenu && mobileMenu.classList.contains('open')) {
    mobileMenu.classList.remove('open');
    qs('#hamburger').classList.remove('active');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initTabNavigation() {
  qsa('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = btn.dataset.page;
      if (page) switchPage(page);
    });
  });
}

// -----------------------------
// 2.2 Topbar scroll effect
// -----------------------------
function initTopbarScroll() {
  const topbar = qs('#topbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) topbar.classList.add('scrolled');
    else topbar.classList.remove('scrolled');
  });
}

// -----------------------------
// 2.3 Mobile hamburger menu
// -----------------------------
function toggleMobileMenu() {
  const menu = qs('#mobile-menu');
  const burger = qs('#hamburger');
  if (menu && burger) {
    menu.classList.toggle('open');
    burger.classList.toggle('active');
  }
}

// -----------------------------
// 2.4 Modal handling
// -----------------------------
function openModal() { qs('#modal-overlay').classList.add('open'); }
function closeModal() { qs('#modal-overlay').classList.remove('open'); }
function closeModalOnBackdrop(event) {
  if (event.target === qs('#modal-overlay')) closeModal();
}

// Zalo QR Modal
function openZaloQR(event) {
  if (event && event.preventDefault) {
    event.preventDefault();
  }
  const modal = qs('#zalo-qr-modal');
  if (modal) modal.classList.add('open');
}

function closeZaloQR() {
  const modal = qs('#zalo-qr-modal');
  if (modal) modal.classList.remove('open');
}

function closeZaloQROnBackdrop(event) {
  if (event.target === qs('#zalo-qr-modal')) closeZaloQR();
}

// Make it callable from onclick
window.openZaloQR = openZaloQR;
window.closeZaloQR = closeZaloQR;
window.closeZaloQROnBackdrop = closeZaloQROnBackdrop;

// -----------------------------
// 2.5 Toast notification
// -----------------------------
function showToast(message) {
  const toast = qs('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// =============================
// 3. RENDERING FUNCTIONS
// =============================
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';

  const logo = document.createElement('div');
  logo.className = 'logo-circle';
  logo.style.background = product.color;
  logo.style.color = product.accent;
  logo.textContent = product.initials;

  const title = document.createElement('h3');
  title.textContent = product.product;
  title.style.fontFamily = 'var(--font-display)';

  const highlight = document.createElement('p');
  highlight.textContent = product.highlight;
  highlight.className = 'highlight-box';

  const infoGrid = document.createElement('div');
  infoGrid.className = 'info-grid';
  const infoItems = [
    { label: 'Hạn mức', value: `${product.min}-${product.max} triệu` },
    { label: 'Thời gian', value: product.duration },
    { label: 'Giải ngân', value: product.disbursement },
    { label: 'Miễn phí', value: product.area }
  ];
  infoItems.forEach(it => {
    const div = document.createElement('div');
    div.className = 'info-item';
    const lbl = document.createElement('label');
    lbl.textContent = it.label;
    const val = document.createElement('span');
    val.textContent = it.value;
    div.appendChild(lbl);
    div.appendChild(val);
    infoGrid.appendChild(div);
  });

  const btn = document.createElement('button');
  btn.className = 'btn-register green';
  btn.textContent = 'Đăng Ký Ngay →';
  btn.onclick = product.link ? () => { window.open(product.link, '_blank'); } : openModal;

  card.appendChild(logo);
  card.appendChild(title);
  card.appendChild(highlight);
  card.appendChild(infoGrid);
  card.appendChild(btn);
  return card;
}

function renderFeatured() {
  const container = qs('#featured-grid');
  if (!container) return;
  container.innerHTML = '';
  const ids = ['FE001', 'TNEX001', 'SHB001'];
  LOAN_PRODUCTS.filter(p => ids.includes(p.id)).forEach(p => {
    container.appendChild(createProductCard(p));
  });
}

function renderLoanProducts(filter = 'all') {
  const container = qs('#loan-grid');
  if (!container) return;
  container.innerHTML = '';
  let list = LOAN_PRODUCTS.slice();
  if (filter === 'high') list = list.filter(p => p.max >= 100);
  else if (filter === 'fast') list = list.filter(p => /2 giờ|15 phút/.test(p.disbursement));
  else if (filter === 'bad-debt') list = list.filter(p => /nợ xấu/.test(p.highlight));
  list.forEach(p => container.appendChild(createProductCard(p)));
}

function renderBankProducts() {
  const container = qs('#bank-grid');
  if (!container) return;
  container.innerHTML = '';
  BANK_PRODUCTS.forEach(p => {
    const card = document.createElement('div');
    card.className = 'bank-card';

    const top = document.createElement('div');
    top.className = 'bank-card-top';
    const logo = document.createElement('div');
    logo.className = 'bank-logo-circle';
    logo.style.background = p.color;
    logo.style.color = p.accent;
    logo.textContent = p.initials;
    const name = document.createElement('h3');
    name.textContent = p.bank;
    top.appendChild(logo);
    top.appendChild(name);

    const bottom = document.createElement('div');
    bottom.className = 'bank-card-bottom';
    const prod = document.createElement('p');
    prod.textContent = p.product;
    const ul = document.createElement('ul');
    ul.className = 'benefit-list';
    p.benefits.forEach(b => {
      const li = document.createElement('li');
      li.textContent = b;
      ul.appendChild(li);
    });
    const btn = document.createElement('button');
    btn.className = 'btn-register orange';
    btn.textContent = 'Mở Tài Khoản →';
    if (p.link) {
      btn.onclick = () => { window.open(p.link, '_blank'); };
    } else {
      btn.onclick = openModal;
    }
    bottom.appendChild(prod);
    bottom.appendChild(ul);
    bottom.appendChild(btn);

    card.appendChild(top);
    card.appendChild(bottom);
    container.appendChild(card);
  });
}

// =============================
// 4. INTERSECTION OBSERVERS
// =============================
function initKPICounter() {
  const section = qs('#kpi-section');
  if (!section) return;
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        qsa('.kpi-card').forEach(card => {
          const target = parseInt(card.dataset.count, 10);
          const suffix = card.dataset.suffix || '';
          const el = card.querySelector('.kpi-number');
          countUp(el, target, suffix);
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  observer.observe(section);
}

function countUp(element, target, suffix = '', duration = 1500) {
  let start = null;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    const percent = Math.min(progress / duration, 1);
    const value = Math.floor(percent * target);
    element.textContent = value + suffix;
    if (percent < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initScrollAnimations() {
  const els = qsa('.product-card, .why-card, .bank-card');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  els.forEach(el => observer.observe(el));
}

// =============================
// 5. MARQUEE DUPLICATION
// =============================
function initMarquee() {
  const track = qs('#marquee-track');
  if (!track) return;
  const clone = track.cloneNode(true);
  track.parentNode.appendChild(clone);
}

// =============================
// 6. FILTER PILL HANDLING
// =============================
function initFilters() {
  qsa('.pill').forEach(pill => {
    pill.addEventListener('click', () => {
      qsa('.pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;
      renderLoanProducts(filter);
    });
  });
}

// =============================
// 7. FORM SUBMISSION (Đã cập nhật Link & Fix lỗi CORS)
// =============================
const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycby9s9tACnKttljm62zl7Pa8Ghz2UVqpaACIfkAB0gcEeCbRBN5beIsirpLDo-vSrNxS/exec"; 
                    
async function submitForm(formType) {
  if (!WEBHOOK_URL || WEBHOOK_URL.includes('YOUR_APPS_SCRIPT_URL') || WEBHOOK_URL.includes('DÁN_LINK_VÀO_ĐÂY')) {
    showToast('⚠️ Chưa cấu hình URL Apps Script. Vui lòng cập nhật WEBHOOK_URL.');
    return;
  }

  const prefix = formType === 'modal' ? 'mf' : 'cf';
  const name = qs(`#${prefix}-name`).value.trim();
  const phone = qs(`#${prefix}-phone`).value.trim();
  
  if (!name || !phone) {
    showToast('⚠️ Vui lòng điền đầy đủ họ tên và số điện thoại');
    return;
  }

  const product = qs(`#${prefix}-product`).value;
  const amount = qs(`#${prefix}-amount`).value;
  const notes = qs(`#${prefix}-notes`).value;
  
  const data = {
    timestamp: new Date().toISOString(),
    fullName: name,
    phone: phone,
    productType: product,
    loanAmount: amount,
    notes: notes
  };

  const formId = formType === 'modal' ? 'modal-form' : 'contact-form';
  const submitBtn = qs(`#${formId} button[type='submit']`);
  if (submitBtn) submitBtn.textContent = 'Đang gửi...';

  try {
    const resp = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8' // Xử lý triệt để lỗi CORS của Google
      },
      body: JSON.stringify(data)
    });

    const result = await resp.json().catch(() => ({}));
    
    if (!resp.ok && resp.type !== 'opaque') {
      const message = result.message || result.error || 'Lỗi mạng hoặc API chưa hoạt động.';
      throw new Error(message);
    }

    showToast('✅ Đăng ký thành công! Chúng tôi sẽ liên hệ trong 30 phút.');
    qs(`#${formId}`).reset();
    if (formType === 'modal') closeModal();

  } catch (e) {
    console.error('Submit form error:', e);
    showToast(`❌ Gửi thất bại: Vui lòng thử lại sau.`);
  } finally {
    if (submitBtn) submitBtn.textContent = 'Gửi Đăng Ký →';
  }
}

// =============================
// 8. INITIALISATION
// =============================
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  renderLoanProducts();
  renderBankProducts();
  initKPICounter();
  initScrollAnimations();
  initTabNavigation();
  initTopbarScroll();
  initFilters();

  const modalForm = qs('#modal-form');
  if (modalForm) {
    modalForm.addEventListener('submit', e => {
      e.preventDefault();
      submitForm('modal');
    });
  }
  const contactForm = qs('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      submitForm('contact');
    });
  }
});

// expose functions for inline HTML handlers
window.switchPage = switchPage;
window.toggleMobileMenu = toggleMobileMenu;
window.openModal = openModal;
window.closeModal = closeModal;
window.closeModalOnBackdrop = closeModalOnBackdrop;