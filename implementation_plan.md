# Redesign Layout and Display Logic

## Goal Description

Refactor the website **Tài Chính Quảng Trị** to provide a clean, page‑specific UI:
- Home page shows partner grid (no marquee) and a simple footer with only site information.
- Loan page shows only the loan product list.
- Bank page shows only bank account/card products; each product button opens a registration link directly, with a special placeholder for Lotte Finance.
- Contact page shows only the contact section.
- Remove all partner/logo sections from footers on non‑home pages.
- Fix horizontal overflow and ensure responsive design on mobile and desktop.

## User Review Required

> [!IMPORTANT]
> Please provide the **registration URL for Lotte Finance** (the loan product with id `LOTTE001`).
>
> Also confirm the content you would like in the site‑information footer (e.g., company name, address, phone, social links). If you have a preferred number of columns for the partner grid on the home page, let us know.

## Open Questions

> [!QUESTION]
> 1. Lotte Finance registration link?
> 2. Footer site‑information details (text, links)?
> 3. Desired partner‑grid layout (e.g., 4‑column grid on desktop, 2‑column on mobile)?

## Proposed Changes

### HTML (`index.html`)
- **Home page**:
  - Replace existing marquee `<section class="marquee-section">` with a new `<section id="partners-grid" class="partners-grid-section">` containing a `<div class="partner-grid"></div>` that will be populated by JavaScript.
  - Keep existing hero, KPI, featured, why sections.
  - Add a new `<footer id="site-footer">` containing only site‑information (placeholder for now).
- **Loan page (`#page-loan`)**:
  - Remove the marquee, featured, why sections from DOM (or hide via JS).
  - Ensure only the loan grid remains.
- **Bank page (`#page-bank`)**:
  - Same removal of marquee, featured, why.
  - Keep only bank grid.
- **Contact page (`#page-contact`)**:
  - Remove marquee, featured, why.
  - Keep only contact‑info and contact‑form.
- Add `data-page="home"` etc. to existing navigation remains unchanged.

### CSS (`style.css`)
- New partner‑grid styles:
  ```css
  .partner-grid {
    display: grid;
    gap: 24px;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    max-width: 1200px;
    margin: auto;
    padding: 48px 24px;
  }
  .partner-card {
    background: white;
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .partner-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.1); }
  .partner-card img, .partner-card .partner-logo { margin-bottom: 8px; }
  .partner-card span { font-weight: 500; font-size: 1rem; }
  ```
- Footer styles (`#site-footer`): simple dark/footer background, typography.
- Global overflow fix:
  ```css
  html, body { overflow-x: hidden; }
  ```
- Ensure mobile breakpoints keep grids responsive.

### JavaScript (`script.js`)
- **Partner Grid Rendering**:
  ```js
  function renderPartnerGrid() {
    const container = qs('#partner-grid');
    if (!container) return;
    const partners = [
      // replicate existing partner objects (logo, name, colors) from current markup
    ];
    partners.forEach(p => {
      const card = document.createElement('div');
      card.className = 'partner-card';
      if (p.logoImg) {
        const img = document.createElement('img');
        img.src = p.logoImg; img.alt = p.name; img.className = 'partner-img';
        card.appendChild(img);
      } else {
        const logo = document.createElement('div');
        logo.className = 'partner-logo';
        logo.style.background = p.bg; logo.style.color = p.color; logo.textContent = p.initials;
        card.appendChild(logo);
      }
      const name = document.createElement('span');
      name.textContent = p.name;
      card.appendChild(name);
      container.appendChild(card);
    });
  }
  ```
- **Page Visibility Logic** – extend `switchPage` to hide/show sections:
  ```js
  function updatePageVisibility(page) {
    const hideSelectors = ['#partners-grid', '.featured-section', '.why-section', '#site-footer .partner-grid'];
    hideSelectors.forEach(sel => {
      const el = qs(sel);
      if (el) el.style.display = (page === 'home') ? '' : 'none';
    });
    // Footer always visible but partner part hidden on non‑home via CSS class
    const footer = qs('#site-footer');
    if (footer) footer.style.display = (page === 'home') ? '' : '';
  }
  // call after page switch
  function switchPage(pageName) { ... existing code ... updatePageVisibility(pageName); }
  ```
- **Loan Card Button** – modify `createProductCard`:
  ```js
  const btn = document.createElement('button');
  btn.className = 'btn-register green';
  if (product.id === 'LOTTE001' && product.link) {
    btn.textContent = 'Đăng Ký Ngay →';
    btn.onclick = () => window.open(product.link, '_blank');
  } else {
    btn.textContent = 'Đăng Ký Ngay →';
    btn.onclick = openModal;
  }
  ```
- **Bank Card Button** – already opens link; ensure all `BANK_PRODUCTS` have a valid `link` field (Lotte is a loan product, not a bank product, so unchanged).
- **Overflow Fix** – after DOM ready, add `document.body.style.overflowX = 'hidden';` or rely on CSS.
- **Initialisation** – call `renderPartnerGrid()` on DOMContentLoaded.

### Data Adjustments
- Add placeholder for Lotte Finance link in `LOAN_PRODUCTS` (to be replaced once user provides URL).
- Create an array `PARTNERS` mirroring the markup currently in the marquee (logo src / initials, background color, name).

### Verification Plan
- **Manual**: Open the site in a browser, navigate through tabs, verify:
  1. Home shows partner grid, no marquee, footer without partner logos.
  2. Loan page shows only loan list, no partner grid, no featured/why sections.
  3. Bank page shows only bank list, each button opens its registration link; Lotte button opens placeholder link.
  4. Contact page shows only contact info.
  5. No horizontal scroll on any viewport width.
- **Responsive**: Resize window to mobile widths (<768px) and ensure grids collapse, navigation hamburger works, and no overflow.

---
*After receiving the missing Lotte URL and footer details, I will proceed with the implementation.*
