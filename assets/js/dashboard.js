/**
 * Dashboard page interactions (frontend demo)
 */
document.addEventListener('edeson:ready', function () {
  const greetingEl = document.getElementById('welcomeGreeting');
  if (greetingEl && window.EdesonApp) {
    greetingEl.textContent = EdesonApp.getGreeting() + ', Endy Edeson';
  }

  // Refresh balance demo
  const refreshBtn = document.getElementById('refreshBalanceBtn');
  const balanceEl = document.getElementById('walletBalanceAmount');
  if (refreshBtn && balanceEl) {
    refreshBtn.addEventListener('click', function () {
      const icon = refreshBtn.querySelector('i');
      icon.classList.add('fa-spin');
      refreshBtn.disabled = true;
      setTimeout(function () {
        // demo: keep same balance but show feedback
        balanceEl.textContent = '₦18.50';
        icon.classList.remove('fa-spin');
        refreshBtn.disabled = false;
        EdesonApp.showToast('Balance refreshed', 'Wallet balance is up to date (demo).', 'success');
      }, 800);
    });
  }

  // Recent transactions
  const tbody = document.getElementById('recentTransactionsBody');
  if (tbody && window.EdesonApp) {
    const rows = EdesonApp.demoData.transactions.slice(0, 5);
    tbody.innerHTML = rows.map(t => {
      const statusClass = t.status === 'Completed' ? 'success' : (t.status === 'Pending' ? 'pending' : 'failed');
      return `
        <tr>
          <td><span class="fw-600" style="color:#1D2638;">${EdesonApp.escapeHtml(t.id)}</span></td>
          <td>${EdesonApp.niceDate(t.date)}</td>
          <td>${EdesonApp.escapeHtml(t.network)}</td>
          <td>${EdesonApp.formatNairaShort(t.amount)}</td>
          <td><span class="badge-status ${statusClass}">${EdesonApp.escapeHtml(t.status)}</span></td>
        </tr>`;
    }).join('');
  }
});
