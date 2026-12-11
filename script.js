(function () {
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const shortMonthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
  ];

  let activeMonth = 11; // 11 = Desember
  let activeYear = 2026;

  const transactions = [
    {
      id: 1,
      description: 'Gaji Bulanan',
      amount: 0,
      type: 'income',
      date: '10 Des 2026',
      month: 11,
      year: 2026
    },
    {
      id: 2,
      description: 'Uang makan',
      amount: 0,
      type: 'expense',
      date: '10 Des 2026',
      month: 11,
      year: 2026
    }
  ];

  let currentFilter = 'all';

  const prevMonthBtn = document.getElementById('prev-month');
  const nextMonthBtn = document.getElementById('next-month');
  const currentMonthLabel = document.getElementById('current-month-label');
  const form = document.getElementById('transaction-form');
  const descInput = document.getElementById('tx-description');
  const amountInput = document.getElementById('tx-amount');
  const typeSelect = document.getElementById('tx-type');
  const listEl = document.getElementById('transaction-list');
  const emptyStateEl = document.getElementById('empty-state');
  const countBadgeEl = document.getElementById('tx-count-badge');
  const totalBalanceEl = document.getElementById('total-balance');
  const totalIncomeEl = document.getElementById('total-income');
  const totalExpenseEl = document.getElementById('total-expense');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function formatRupiah(num) {
    const absVal = Math.abs(num);
    return 'Rp ' + absVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getMonthlyTransactions() {
    return transactions.filter(function (t) {
      return t.month === activeMonth && t.year === activeYear;
    });
  }

  function updateMonthUI() {
    currentMonthLabel.textContent = monthNames[activeMonth] + ' ' + activeYear;
    updateSummary();
    renderList();
  }

  function updateSummary() {
    const monthlyTx = getMonthlyTransactions();
    const income = monthlyTx
      .filter(function (t) { return t.type === 'income'; })
      .reduce(function (sum, t) { return sum + t.amount; }, 0);
    const expense = monthlyTx
      .filter(function (t) { return t.type === 'expense'; })
      .reduce(function (sum, t) { return sum + t.amount; }, 0);
    const balance = income - expense;

    totalIncomeEl.textContent = formatRupiah(income);
    totalExpenseEl.textContent = formatRupiah(expense);
    totalBalanceEl.textContent = (balance < 0 ? '-' : '') + formatRupiah(balance);
  }

  function renderList() {
    const filtered = getMonthlyTransactions().filter(function (t) {
      return currentFilter === 'all' || t.type === currentFilter;
    });

    countBadgeEl.textContent = String(filtered.length);
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      listEl.classList.add('hidden');
      emptyStateEl.classList.remove('hidden');
      return;
    }

    listEl.classList.remove('hidden');
    emptyStateEl.classList.add('hidden');

    filtered.forEach(function (tx) {
      const isIncome = tx.type === 'income';
      const li = document.createElement('li');
      li.className = 'px-gutter-md py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm sm:gap-gutter-md hover:bg-light-surface-container-low/60 transition-colors duration-state-change';

      const badgeBg = isIncome ? 'bg-light-success-container text-light-on-success-container' : 'bg-light-error-container text-light-on-error-container';
      const iconName = isIncome ? 'arrow_downward' : 'arrow_upward';
      const amountColor = isIncome ? 'text-light-success' : 'text-light-error';
      const sign = isIncome ? '+ ' : '- ';
      const typeLabel = isIncome ? 'Income' : 'Expense';

      li.innerHTML =
        '<div class="flex items-center gap-gutter-md min-w-0">' +
          '<span class="w-10 h-10 rounded-full ' + badgeBg + ' flex items-center justify-center shrink-0" aria-hidden="true">' +
            '<span class="material-symbols-outlined text-[20px]">' + iconName + '</span>' +
          '</span>' +
          '<div class="flex flex-col min-w-0">' +
            '<span class="font-body text-title-md text-light-on-surface" data-design-text-token="title-md"></span>' +
            '<span class="font-mono text-mono-sm text-light-on-surface-variant" data-design-text-token="mono-sm">' + typeLabel + ' • ' + tx.date + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center justify-between sm:justify-end gap-gutter-sm shrink-0 pl-14 sm:pl-0">' +
          '<span class="font-headline text-title-md tabular-nums ' + amountColor + '" data-design-text-token="title-md">' + sign + formatRupiah(tx.amount) + '</span>' +
          '<button type="button" data-delete-id="' + tx.id + '" aria-label="Hapus transaksi" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">' +
            '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete_outline</span>' +
          '</button>' +
        '</div>';

      li.querySelector('[data-design-text-token="title-md"]').textContent = tx.description;
      listEl.appendChild(li);
    });
  }

  prevMonthBtn.addEventListener('click', function () {
    activeMonth--;
    if (activeMonth < 0) {
      activeMonth = 11;
      activeYear--;
    }
    updateMonthUI();
  });

  nextMonthBtn.addEventListener('click', function () {
    activeMonth++;
    if (activeMonth > 11) {
      activeMonth = 0;
      activeYear++;
    }
    updateMonthUI();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const desc = descInput.value.trim();
    const amount = parseInt(amountInput.value, 10);
    const type = typeSelect.value;

    if (!desc || isNaN(amount) || amount <= 0) return;

    const today = new Date().getDate();
    const formattedDate = today + ' ' + shortMonthNames[activeMonth] + ' ' + activeYear;

    transactions.unshift({
      id: Date.now(),
      description: desc,
      amount: amount,
      type: type,
      date: formattedDate,
      month: activeMonth,
      year: activeYear
    });

    descInput.value = '';
    amountInput.value = '';
    updateSummary();
    renderList();
  });

  listEl.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-delete-id]');
    if (!btn) return;
    const id = Number(btn.getAttribute('data-delete-id'));
    const idx = transactions.findIndex(function (t) { return t.id === id; });
    if (idx !== -1) {
      transactions.splice(idx, 1);
      updateSummary();
      renderList();
    }
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentFilter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        const active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.className = active
          ? 'filter-btn px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-md transition-colors duration-state-change'
          : 'filter-btn px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-body text-label-md hover:bg-light-tertiary-container transition-colors duration-state-change';
      });
      renderList();
    });
  });

  updateMonthUI();
})();