/**
 * Print Recharge Cards page (frontend demo)
 */
document.addEventListener('edeson:ready', function () {
  const networkSelect = document.getElementById('networkSelect');
  const denomSelect = document.getElementById('denominationSelect');
  const qtyInput = document.getElementById('quantityInput');
  const templateSelect = document.getElementById('templateSelect');
  const previewMount = document.getElementById('voucherPreviewMount');
  const printArea = document.getElementById('printArea');
  const previewArea = document.getElementById('printPreviewArea');

  if (!networkSelect || !previewMount) return;

  const networkMeta = {
    MTN: { className: 'mtn', logo: 'MTN', instruction: 'Dial *311*PIN# to recharge. Dial *310# to check balance.' },
    Airtel: { className: 'airtel', logo: 'Airtel', instruction: 'Dial *311*PIN# to recharge. Dial *310# to check balance.' },
    Glo: { className: 'glo', logo: 'Glo', instruction: 'Dial *311*PIN# to recharge. Dial #124*1# to check balance.' },
    '9mobile': { className: 'mobile9', logo: '9mobile', instruction: 'Dial *311*PIN# to recharge. Dial *310# to check balance.' }
  };

  function getQty() {
    const n = parseInt(qtyInput.value, 10);
    return Number.isFinite(n) ? n : 0;
  }

  function formatMoney(n) {
    return '₦' + Number(n).toLocaleString('en-NG');
  }

  function samplePin(index) {
    // clearly fake/sample placeholder PINs for preview only
    const base = String(1000000000000000 + (index * 111111111111111));
    const s = base.slice(0, 16);
    return s.replace(/(.{4})/g, '$1-').slice(0, 19);
  }

  function sampleSerial(network, denom, index) {
    const prefix = { MTN: 'MTN', Airtel: 'AIR', Glo: 'GLO', '9mobile': '9MOB' }[network] || 'NET';
    return prefix + '-' + denom + '-' + String(10000 + index).slice(-5);
  }

  function escapeHtml(str) {
    return EdesonApp.escapeHtml(str);
  }

  function buildVoucherHTML(opts) {
    const meta = networkMeta[opts.network] || networkMeta.MTN;
    const template = opts.template || 'template-1';
    const denomText = formatMoney(opts.denomination);
    return `
      <div class="voucher-card ${template}">
        <div class="voucher-top">
          <div class="voucher-brand">
            <div class="voucher-brand-mark">E</div>
            <div class="voucher-brand-name">EDESON<span>Recharge Voucher</span></div>
          </div>
          <span class="voucher-network-badge ${meta.className}">${escapeHtml(meta.logo === 'Airtel' ? 'Airtel' : opts.network)}</span>
        </div>
        <div class="voucher-denom">
          <span class="label">${escapeHtml(opts.network)} Recharge Card</span>
          <span class="value">${denomText}</span>
        </div>
        <div class="voucher-pin-box">
          <span class="label">Recharge PIN (Sample Placeholder)</span>
          <span class="pin">${escapeHtml(opts.pin)}</span>
        </div>
        <div class="voucher-meta">
          <span><strong>Serial:</strong> ${escapeHtml(opts.serial)}</span>
          <span><strong>Date:</strong> ${escapeHtml(opts.date)}</span>
        </div>
        <div class="voucher-instruction">
          <strong>How to recharge:</strong> ${escapeHtml(meta.instruction)}
        </div>
        <div class="voucher-footer">Powered by EDESON Recharge Card Printing Software</div>
      </div>`;
  }

  function renderPreview() {
    const network = networkSelect.value;
    const denomination = parseInt(denomSelect.value, 10);
    const qty = getQty();
    const template = templateSelect.value;
    const date = EdesonApp.niceDate(EdesonApp.todayISO());

    const validQty = qty >= 1 && qty <= 100 ? qty : 0;
    document.getElementById('availablePinsValue').textContent = 'N/A';
    document.getElementById('totalQtyValue').textContent = validQty ? String(validQty) : '0';
    document.getElementById('estimatedValue').textContent = formatMoney(validQty * denomination);
    document.getElementById('previewTemplateLabel').textContent = templateSelect.options[templateSelect.selectedIndex].text;

    const sNet = document.getElementById('summaryNetwork');
    const sDen = document.getElementById('summaryDenom');
    const sQty = document.getElementById('summaryQty');
    const sTpl = document.getElementById('summaryTemplate');
    if (sNet) sNet.textContent = network;
    if (sDen) sDen.textContent = formatMoney(denomination);
    if (sQty) sQty.textContent = validQty ? String(validQty) : '0';
    if (sTpl) sTpl.textContent = templateSelect.options[templateSelect.selectedIndex].text.replace(/^Template \d+ - /, '');

    previewMount.innerHTML = buildVoucherHTML({
      network,
      denomination,
      template,
      pin: samplePin(1),
      serial: sampleSerial(network, denomination, 1),
      date
    });
  }

  function validateQty() {
    const qty = getQty();
    const err = document.getElementById('qtyError');
    if (!qty || qty < 1 || qty > 100) {
      qtyInput.classList.add('is-invalid');
      err.classList.add('show');
      return false;
    }
    qtyInput.classList.remove('is-invalid');
    err.classList.remove('show');
    return true;
  }

  function buildPrintSet() {
    const network = networkSelect.value;
    const denomination = parseInt(denomSelect.value, 10);
    const qty = Math.min(Math.max(getQty(), 1), 100);
    const template = templateSelect.value;
    const date = EdesonApp.niceDate(EdesonApp.todayISO());
    const count = Math.min(qty, 10); // preview/print demo limited to 10 sample cards
    let html = '';
    for (let i = 1; i <= count; i++) {
      html += buildVoucherHTML({
        network, denomination, template,
        pin: samplePin(i),
        serial: sampleSerial(network, denomination, i),
        date
      });
    }
    return { html, count, qty };
  }

  function openPreview() {
    if (!validateQty()) return;
    const { html, count, qty } = buildPrintSet();
    previewArea.innerHTML = html;
    printArea.innerHTML = html;
    document.getElementById('previewCountText').textContent = count + (qty > count ? ` (showing ${count} of ${qty} for demo)` : '');
    EdesonApp.openModal('printPreviewModal');
  }

  function doPrint() {
    if (!validateQty()) return;
    const { html, count, qty } = buildPrintSet();
    printArea.innerHTML = html;
    previewArea.innerHTML = html;
    document.getElementById('previewCountText').textContent = count + (qty > count ? ` (showing ${count} of ${qty} for demo)` : '');
    // Small delay ensures DOM is ready for print
    setTimeout(function () { window.print(); }, 150);
  }

  // Events
  [networkSelect, denomSelect, qtyInput, templateSelect].forEach(el => {
    el.addEventListener('change', renderPreview);
    el.addEventListener('input', renderPreview);
  });

  document.getElementById('previewBtn').addEventListener('click', openPreview);
  document.getElementById('printBtn').addEventListener('click', doPrint);
  document.getElementById('confirmPrintBtn').addEventListener('click', function () {
    // keep modal content as print source
    printArea.innerHTML = previewArea.innerHTML;
    setTimeout(function () { window.print(); }, 100);
  });

  document.getElementById('resetBtn').addEventListener('click', function () {
    setTimeout(function () {
      qtyInput.classList.remove('is-invalid');
      document.getElementById('qtyError').classList.remove('show');
      document.getElementById('printAlert').className = 'inline-alert';
      renderPreview();
    }, 0);
  });

  renderPreview();
});
