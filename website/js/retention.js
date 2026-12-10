/* ===================================================================
   Customer Churn Prediction System - Retention & Customer Explorer Engine
   Dynamic filtering, pagination, column sorting, and targeted retention playbooks
   Supports browsing all 7,043 customer accounts seamlessly
   =================================================================== */

const CustomerExplorer = {
  customers: [],
  filtered: [],
  currentPage: 1,
  pageSize: 15,
  sortColumn: 'customer_id',
  sortDirection: 'asc',

  init: function () {
    const tableBody = document.getElementById('customerTableBody');
    if (!tableBody) return;

    fetch('data/customer-risk-demo.json')
      .then(res => res.json())
      .then(data => {
        this.customers = data;
        this.filtered = [...this.customers];
        this.sortData();
        this.render();
      })
      .catch(err => {
        console.error("Could not load customer demo data via fetch, using fallback:", err);
        this.customers = [
          {
            "customer_id": "CUST-7821", "name": "Sarah Jenkins", "tenure_months": 3,
            "contract": "Month-to-month", "monthly_charges": 89.50, "risk_tier": "High",
            "churn_probability": 0.88, "recommended_action": "Urgent: Offer 20% discount on 1-year contract migration + free 6mo Trade Merchandising & Seeds Mix tasting kit."
          },
          {
            "customer_id": "CUST-4912", "name": "Marcus Vance", "tenure_months": 7,
            "contract": "Month-to-month", "monthly_charges": 74.20, "risk_tier": "High",
            "churn_probability": 0.74, "recommended_action": "Onboarding Call: Schedule store check-in & deliver complimentary Seeds Mix 4-flavour tasting trial."
          },
          {
            "customer_id": "CUST-3108", "name": "Elena Rostova", "tenure_months": 18,
            "contract": "One year", "monthly_charges": 65.00, "risk_tier": "Medium",
            "churn_probability": 0.48, "recommended_action": "Renewal Trigger: Send early-bird renewal incentive with 100% damaged/expiry stock return cover."
          },
          {
            "customer_id": "CUST-6523", "name": "David Chen", "tenure_months": 24,
            "contract": "Month-to-month", "monthly_charges": 55.40, "risk_tier": "Medium",
            "churn_probability": 0.42, "recommended_action": "Loyalty Plan: Transition to guaranteed 2-year distributor wholesale pricing."
          },
          {
            "customer_id": "CUST-1049", "name": "Robert Miller", "tenure_months": 52,
            "contract": "Two year", "monthly_charges": 105.20, "risk_tier": "Low",
            "churn_probability": 0.12, "recommended_action": "VIP Care: Quarterly executive appreciation gift & branded countertop Seeds Mix snack dispenser."
          },
          {
            "customer_id": "CUST-8834", "name": "Anita Patel", "tenure_months": 68,
            "contract": "Two year", "monthly_charges": 24.50, "risk_tier": "Low",
            "churn_probability": 0.05, "recommended_action": "Maintain Service: Standard automated billing & periodic satisfaction survey."
          },
          {
            "customer_id": "CUST-2991", "name": "Jordan Taylor", "tenure_months": 2,
            "contract": "Month-to-month", "monthly_charges": 95.80, "risk_tier": "High",
            "churn_probability": 0.92, "recommended_action": "Critical Outreach: Direct KAM manager store visit & invoice discount adjustment."
          },
          {
            "customer_id": "CUST-5420", "name": "Grace Hopper", "tenure_months": 36,
            "contract": "One year", "monthly_charges": 82.10, "risk_tier": "Low",
            "churn_probability": 0.31, "recommended_action": "Mid-tier Retention: Complimentary Trade Merchandising trial upon 2nd contract."
          }
        ];
        this.filtered = [...this.customers];
        this.sortData();
        this.render();
      });

    // Attach filter event listeners
    const searchInput = document.getElementById('searchCustomer');
    const riskFilter = document.getElementById('filterRiskTier');
    const contractFilter = document.getElementById('filterContract');

    if (searchInput) searchInput.addEventListener('input', () => this.applyFilters());
    if (riskFilter) riskFilter.addEventListener('change', () => this.applyFilters());
    if (contractFilter) contractFilter.addEventListener('change', () => this.applyFilters());

    // Attach column sorting listeners
    document.querySelectorAll('.sortable-th').forEach(th => {
      th.addEventListener('click', () => {
        const col = th.getAttribute('data-col');
        if (!col) return;
        if (this.sortColumn === col) {
          this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
          this.sortColumn = col;
          this.sortDirection = col === 'churn_probability' || col === 'monthly_charges' || col === 'tenure_months' ? 'desc' : 'asc';
        }
        this.sortData();
        this.currentPage = 1;
        this.render();
      });
    });
  },

  sortData: function () {
    if (!this.sortColumn) return;
    const col = this.sortColumn;
    const dir = this.sortDirection === 'asc' ? 1 : -1;

    this.filtered.sort((a, b) => {
      let valA = a[col];
      let valB = b[col];

      if (typeof valA === 'string') {
        return valA.localeCompare(valB || '') * dir;
      }
      return ((valA || 0) - (valB || 0)) * dir;
    });
  },

  applyFilters: function () {
    const search = (document.getElementById('searchCustomer')?.value || '').toLowerCase().trim();
    const risk = document.getElementById('filterRiskTier')?.value || 'All';
    const contract = document.getElementById('filterContract')?.value || 'All';

    this.filtered = this.customers.filter(c => {
      const matchSearch = !search ||
        (c.customer_id && c.customer_id.toLowerCase().includes(search)) ||
        (c.name && c.name.toLowerCase().includes(search));
      const matchRisk = risk === 'All' || c.risk_tier === risk;
      const matchContract = contract === 'All' || c.contract === contract;
      return matchSearch && matchRisk && matchContract;
    });

    this.sortData();
    this.currentPage = 1;
    this.render();
  },

  goToPage: function (page) {
    const totalPages = Math.ceil(this.filtered.length / this.pageSize) || 1;
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    this.currentPage = page;
    this.renderTable();
    this.renderPagination();
  },

  changePageSize: function (size) {
    this.pageSize = parseInt(size, 10) || 15;
    this.currentPage = 1;
    this.render();
  },

  render: function () {
    this.updateSortHeaders();
    this.renderTable();
    this.renderPagination();
  },

  updateSortHeaders: function () {
    document.querySelectorAll('.sortable-th').forEach(th => {
      const col = th.getAttribute('data-col');
      const indicator = th.querySelector('.sort-indicator');
      if (col === this.sortColumn) {
        th.classList.add('sorted');
        if (indicator) indicator.textContent = this.sortDirection === 'asc' ? '▲' : '▼';
      } else {
        th.classList.remove('sorted');
        if (indicator) indicator.textContent = '⇅';
      }
    });
  },

  renderTable: function () {
    const tbody = document.getElementById('customerTableBody');
    const countEl = document.getElementById('customerCountDisplay');
    if (!tbody) return;

    tbody.innerHTML = '';
    const totalRecords = this.filtered.length;

    if (totalRecords === 0) {
      if (countEl) countEl.innerText = '0 customer records found';
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 2.5rem; color: #64748b;">No customer records matching selected filters.</td></tr>`;
      return;
    }

    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = Math.min(startIndex + this.pageSize, totalRecords);
    const pageData = this.filtered.slice(startIndex, endIndex);

    if (countEl) {
      countEl.innerText = `Showing ${(startIndex + 1).toLocaleString('en-IN')}–${endIndex.toLocaleString('en-IN')} of ${totalRecords.toLocaleString('en-IN')} customer records`;
    }

    pageData.forEach(c => {
      let badgeClass = 'badge-neon badge-neon-emerald';
      if (c.risk_tier === 'High') badgeClass = 'badge-neon badge-neon-rose';
      else if (c.risk_tier === 'Medium') badgeClass = 'badge-neon badge-neon-amber';

      const probPercent = Math.round(c.churn_probability * 100);

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight: 700; color: var(--color-primary); font-family: monospace; font-size: 0.88rem;">${c.customer_id}</td>
        <td><strong style="color: var(--text-primary);">${c.name || 'Anonymous Customer'}</strong></td>
        <td>${c.tenure_months} mos</td>
        <td><span class="badge-neon badge-neon-purple">${c.contract}</span></td>
        <td style="font-weight: 600;">₹${parseFloat(c.monthly_charges).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        <td>
          <span class="${badgeClass}">${c.risk_tier} (${probPercent}%)</span>
        </td>
        <td style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.4;">${c.recommended_action}</td>
      `;
      tbody.appendChild(tr);
    });
  },

  renderPagination: function () {
    const container = document.getElementById('tablePagination');
    if (!container) return;

    const totalRecords = this.filtered.length;
    if (totalRecords === 0) {
      container.innerHTML = '';
      return;
    }

    const totalPages = Math.ceil(totalRecords / this.pageSize) || 1;
    const current = this.currentPage;
    const startIndex = (current - 1) * this.pageSize + 1;
    const endIndex = Math.min(current * this.pageSize, totalRecords);

    // Build page number list with ellipsis
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (current > 3) pages.push('...');
      const start = Math.max(2, current - 1);
      const end = Math.min(totalPages - 1, current + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }
      if (current < totalPages - 2) pages.push('...');
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }

    let buttonsHtml = `
      <button class="pagination-btn" ${current === 1 ? 'disabled' : ''} onclick="CustomerExplorer.goToPage(1)" title="First Page">« First</button>
      <button class="pagination-btn" ${current === 1 ? 'disabled' : ''} onclick="CustomerExplorer.goToPage(${current - 1})" title="Previous Page">‹ Prev</button>
    `;

    pages.forEach(p => {
      if (p === '...') {
        buttonsHtml += `<span class="pagination-ellipsis">…</span>`;
      } else {
        buttonsHtml += `
          <button class="pagination-btn ${p === current ? 'active' : ''}" onclick="CustomerExplorer.goToPage(${p})">${p}</button>
        `;
      }
    });

    buttonsHtml += `
      <button class="pagination-btn" ${current === totalPages ? 'disabled' : ''} onclick="CustomerExplorer.goToPage(${current + 1})" title="Next Page">Next ›</button>
      <button class="pagination-btn" ${current === totalPages ? 'disabled' : ''} onclick="CustomerExplorer.goToPage(${totalPages})" title="Last Page">Last »</button>
    `;

    container.innerHTML = `
      <div class="pagination-info">
        <span>Showing <strong>${startIndex.toLocaleString('en-IN')}–${endIndex.toLocaleString('en-IN')}</strong> of <strong>${totalRecords.toLocaleString('en-IN')}</strong></span>
        <div class="pagination-page-size-selector">
          <label for="pageSizeSelect">Per page:</label>
          <select id="pageSizeSelect" onchange="CustomerExplorer.changePageSize(this.value)">
            <option value="15" ${this.pageSize === 15 ? 'selected' : ''}>15</option>
            <option value="25" ${this.pageSize === 25 ? 'selected' : ''}>25</option>
            <option value="50" ${this.pageSize === 50 ? 'selected' : ''}>50</option>
            <option value="100" ${this.pageSize === 100 ? 'selected' : ''}>100</option>
          </select>
        </div>
      </div>
      <div class="pagination-controls">
        ${buttonsHtml}
      </div>
    `;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  CustomerExplorer.init();
});
