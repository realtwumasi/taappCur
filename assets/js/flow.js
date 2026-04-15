(function () {
  function mountLogin() {
    const btn = document.querySelector("[data-signin]");
    const pinToggle = document.querySelector("[data-pin-toggle]");
    const pinInput = document.querySelector("[data-pin-input]");
    if (pinToggle && pinInput) {
      pinToggle.addEventListener("click", function () {
        pinInput.type = pinInput.type === "password" ? "text" : "password";
        pinToggle.textContent = pinInput.type === "password" ? "Show" : "Hide";
      });
    }
    if (!btn) return;
    btn.addEventListener("click", function () {
      btn.classList.add("is-loading");
      btn.innerHTML = "<span>Signing in...</span>";
      setTimeout(function () { window.location.href = "home.html"; }, 850);
    });
  }

  function mountSignup() {
    const continueBtn = document.querySelector("[data-next]");
    if (continueBtn) {
      continueBtn.addEventListener("click", function () {
        window.location.href = continueBtn.dataset.next;
      });
    }
    const pinPad = document.querySelector("[data-pin-pad]");
    if (pinPad) {
      const dots = Array.from(document.querySelectorAll(".pin-dot"));
      let entered = "";
      pinPad.addEventListener("click", function (e) {
        const key = e.target.closest("button");
        if (!key) return;
        const val = key.dataset.key;
        if (val === "back") entered = entered.slice(0, -1);
        else if (entered.length < 5) entered += val;
        dots.forEach((d, i) => d.classList.toggle("filled", i < entered.length));
        if (entered.length === 5) setTimeout(() => window.location.href = "signup-step3.html", 500);
      });
    }
    const finish = document.querySelector("[data-complete-setup]");
    if (finish) {
      finish.addEventListener("click", function () {
        const confirmCheck = document.querySelector("[data-confirm-accuracy]");
        if (confirmCheck && !confirmCheck.checked) {
          confirmCheck.closest("label")?.classList.add("error-shake");
          return;
        }
        const screen = document.querySelector("[data-success-overlay]");
        screen.hidden = false;
        setTimeout(() => window.location.href = "home.html", 1200);
      });
    }
  }

  function mountHome() {
    const flow = TapPay.getFlow();
    const amount = document.querySelector("[data-amount]");
    const eq = document.querySelector("[data-equivalent]");
    const countryBtn = document.querySelector("[data-country-open]");
    const payNow = document.querySelector("[data-pay-now]");
    const recentWrap = document.querySelector("[data-recent]");
    const currencyToggle = document.querySelector(".currency-toggle");
    const dismissStrip = document.querySelector("[data-dismiss-strip]");
    const infoStrip = document.querySelector("[data-info-strip]");
    const backdrop = document.querySelector(".sheet-backdrop");
    const sheet = document.querySelector(".bottom-sheet");
    const sheetBody = document.querySelector("[data-sheet-body]");
    const sheetTitle = document.querySelector("[data-sheet-title]");
    const sheetContinue = document.querySelector("[data-sheet-continue]");
    const sheetHandle = document.querySelector(".sheet-handle");
    const sheetDragRegion = document.querySelector("[data-sheet-drag]");
    let step = 1;
    let selectedCountry = flow.country;
    let selectedCurrency = flow.currency;
    let selectedMethod = "Bank Transfer";
    let recipientVerified = false;
    let currentHeightVh = 45;
    const minVh = 36;
    const maxVh = 90;

    if (amount) amount.value = flow.amount;
    if (eq) eq.textContent = selectedCurrency === "USD" ? "≈ ZWL 3,200" : "≈ USD 250";
    if (recentWrap) {
      recentWrap.innerHTML = "";
      window.TAP_PAY_DATA.recent.forEach(function (r, i) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "send-card";
        card.dataset.recentItem = String(i);
        const initials = r.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
        const flag = window.TAP_PAY_DATA.countries.find((c) => c.name === r.country)?.flag || "";
        card.innerHTML = `
          <div class="avatar">${initials}</div>
          <div class="caption">${r.name.slice(0, 8)}</div>
          <div class="body" style="font-size:12px;">${r.amount}</div>
          <div>${flag}</div>
        `;
        recentWrap.appendChild(card);
      });
      recentWrap.addEventListener("click", function (e) {
        clearTimeout(pressTimer);
        const btn = e.target.closest("[data-recent-item]");
        if (!btn) return;
        const entry = window.TAP_PAY_DATA.recent[Number(btn.dataset.recentItem)];
        amount.value = entry.amount.replace(/[^\d.]/g, "");
        TapPay.setFlow({ recipient: entry.name, country: entry.country, destinationMethod: entry.method, amount: amount.value });
      });
      let pressTimer = null;
      recentWrap.addEventListener("pointerdown", function (e) {
        const btn = e.target.closest("[data-recent-item]");
        if (!btn) return;
        pressTimer = setTimeout(function () { btn.remove(); }, 700);
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
        recentWrap.addEventListener(ev, function () { clearTimeout(pressTimer); });
      });
    }
    if (currencyToggle && eq) {
      currencyToggle.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-currency]");
        if (!btn) return;
        selectedCurrency = btn.dataset.currency;
        currencyToggle.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
        eq.textContent = selectedCurrency === "USD" ? "≈ ZWL 3,200" : "≈ USD 250";
      });
    }
    if (dismissStrip && infoStrip) {
      dismissStrip.addEventListener("click", function () {
        infoStrip.style.display = "none";
      });
    }
    if (amount) {
      amount.addEventListener("input", function () {
        amount.value = amount.value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1");
      });
    }

    function openSheet() {
      backdrop.classList.add("open");
      sheet.classList.add("open");
      renderStep(1);
    }
    function closeSheet() {
      backdrop.classList.remove("open");
      sheet.classList.remove("open");
    }
    function renderStep(s) {
      step = s;
      recipientVerified = false;
      if (s === 1) {
        currentHeightVh = 45;
        sheet.style.height = `${currentHeightVh}vh`;
        sheetTitle.textContent = "Country Selection";
        sheetContinue.textContent = "Continue";
        sheetBody.innerHTML = window.TAP_PAY_DATA.countries.map((c) => `
          <div class="country-row ${c.name === selectedCountry ? "selected" : ""}" data-country="${c.name}">
            <div>${c.flag} <strong>${c.name}</strong></div>
            <div class="caption">${c.currencies.join(" / ")}</div>
          </div>`).join("");
      } else if (s === 2) {
        currentHeightVh = 50;
        sheet.style.height = `${currentHeightVh}vh`;
        sheetTitle.textContent = "Amount";
        sheetContinue.textContent = "Continue";
        sheetBody.innerHTML = `
          <div class="stack-4">
            <input class="amount-hero" data-sheet-amount value="${amount.value || "250.00"}">
            <div class="caption">≈ ${selectedCurrency === "USD" ? "ZWL 3,200" : "USD 250"}</div>
            <div class="numpad" data-sheet-pad>
              ${["1","2","3","4","5","6","7","8","9",".","0","back"].map(k => `<button data-key="${k}">${k === "back" ? "←" : k}</button>`).join("")}
            </div>
          </div>
        `;
      } else {
        currentHeightVh = 90;
        sheet.style.height = `${currentHeightVh}vh`;
        sheetTitle.textContent = "Payment Destination";
        sheetContinue.textContent = "Confirm & Continue";
        sheetBody.innerHTML = `
          <div class="stack-4">
            <div class="method-grid">
              ${["Bank Transfer", "Mobile Wallet", "QR Pay", "Billers"].map(m => `
                <button class="method-tile ${m === selectedMethod ? "selected" : ""}" data-method="${m}">
                  <i data-lucide="${m === "QR Pay" ? "qr-code" : m === "Billers" ? "receipt" : m === "Mobile Wallet" ? "smartphone" : "landmark"}"></i>
                  <div class="body" style="margin-top:10px;">${m}</div>
                </button>`).join("")}
            </div>
            <div class="field"><input data-destination placeholder="Enter account or phone"></div>
            <div id="recipientCard" class="card" style="padding:12px;display:none;background:var(--color-primary-pale);">
              <strong>✓ Tinashe Moyo</strong><div class="caption">CBZ Bank · Account ending 4521</div>
            </div>
          </div>
        `;
        if (window.lucide) window.lucide.createIcons();
      }
    }

    if (countryBtn) countryBtn.addEventListener("click", openSheet);
    if (backdrop) backdrop.addEventListener("click", closeSheet);
    if (sheetDragRegion && sheet) {
      let dragging = false;
      let startY = 0;
      let startHeight = 0;
      let startTime = 0;
      sheetDragRegion.addEventListener("pointerdown", function (e) {
        if (!sheet.classList.contains("open")) return;
        dragging = true;
        startY = e.clientY;
        startHeight = currentHeightVh;
        startTime = performance.now();
        sheet.classList.add("dragging");
        sheetDragRegion.setPointerCapture(e.pointerId);
      });
      sheetDragRegion.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        const dy = startY - e.clientY;
        const vhDelta = (dy / window.innerHeight) * 100;
        currentHeightVh = Math.max(minVh, Math.min(maxVh, startHeight + vhDelta));
        sheet.style.height = `${currentHeightVh}vh`;
      });
      function endDrag(e) {
        if (!dragging) return;
        dragging = false;
        sheet.classList.remove("dragging");
        const elapsed = Math.max(1, performance.now() - startTime);
        const velocity = (e.clientY - startY) / elapsed;
        if (currentHeightVh <= minVh + 2 || velocity > 1.15) {
          closeSheet();
          return;
        }
        const snapTarget = step === 1 ? 45 : step === 2 ? 50 : 90;
        currentHeightVh = Math.max(minVh, Math.min(maxVh, snapTarget));
        sheet.style.height = `${currentHeightVh}vh`;
      }
      sheetDragRegion.addEventListener("pointerup", endDrag);
      sheetDragRegion.addEventListener("pointercancel", endDrag);
    }
    if (sheetBody) {
      sheetBody.addEventListener("click", function (e) {
        const row = e.target.closest("[data-country]");
        if (row) {
          selectedCountry = row.dataset.country;
          renderStep(1);
        }
        const key = e.target.closest("[data-key]");
        if (key) {
          const input = sheetBody.querySelector("[data-sheet-amount]");
          if (!input) return;
          const val = key.dataset.key;
          if (val === "back") input.value = input.value.slice(0, -1);
          else if (!(val === "." && input.value.includes("."))) input.value += val;
        }
        const tile = e.target.closest("[data-method]");
        if (tile) {
          selectedMethod = tile.dataset.method;
          renderStep(3);
        }
      });
      sheetBody.addEventListener("input", function (e) {
        if (e.target.matches("[data-destination]")) {
          const card = document.getElementById("recipientCard");
          recipientVerified = false;
          card.style.display = "block";
          card.innerHTML = "<div class='skeleton' style='height:34px;border-radius:8px;'></div>";
          setTimeout(function () {
            if (e.target.value.includes("000")) {
              card.classList.remove("is-success");
              card.classList.add("is-error", "error-shake");
              card.innerHTML = "<strong>Account not found.</strong><div class='caption'>Please check the details and retry.</div>";
              recipientVerified = false;
            } else {
              card.classList.remove("is-error", "error-shake");
              card.classList.add("is-success");
              card.innerHTML = "<strong>✓ Tinashe Moyo</strong><div class='caption'>CBZ Bank · Account ending 4521</div>";
              recipientVerified = true;
            }
          }, 1200);
        }
      });
    }
    if (sheetContinue) {
      sheetContinue.addEventListener("click", function () {
        if (step === 1) return renderStep(2);
        if (step === 2) {
          const amountInput = sheetBody.querySelector("[data-sheet-amount]");
          const parsed = Number(amountInput?.value || "0");
          if (!parsed || parsed <= 0) {
            amountInput?.classList.add("is-error", "error-shake");
            return;
          }
          amount.value = amountInput.value;
          return renderStep(3);
        }
        const destinationInput = sheetBody.querySelector("[data-destination]");
        if (!destinationInput || !destinationInput.value.trim()) {
          destinationInput?.closest(".field")?.classList.add("is-error", "error-shake");
          return;
        }
        if (!recipientVerified) return;
        TapPay.setFlow({
          country: selectedCountry,
          currency: selectedCurrency,
          amount: amount.value,
          destinationMethod: selectedMethod
        });
        window.location.href = "tap-card.html";
      });
    }
    if (payNow) {
      payNow.addEventListener("click", function () {
        openSheet();
      });
    }
  }

  function mountTapCard() {
    const cardZone = document.querySelector("[data-tap-zone]");
    const cancel = document.querySelector("[data-tap-cancel]");
    if (cancel) {
      cancel.addEventListener("click", function () {
        window.location.href = "home.html";
      });
    }
    if (!cardZone) return;
    cardZone.addEventListener("click", function () {
      const rings = document.querySelectorAll(".ring");
      rings.forEach((r) => { r.style.animationPlayState = "paused"; r.style.opacity = "1"; });
      const card = document.querySelector(".tap-card");
      const flash = document.querySelector("[data-flash]");
      setTimeout(() => { card.style.transform = "perspective(800px) rotateX(12deg) translateY(-8px)"; }, 80);
      setTimeout(() => { flash.hidden = false; }, 220);
      setTimeout(() => { flash.hidden = true; }, 280);
      setTimeout(() => window.location.href = "pin-entry.html", 560);
    });
  }

  function mountPinEntry() {
    const pad = document.querySelector("[data-pin-pad]");
    const confirming = document.querySelector("[data-confirming]");
    // Guard against signup numpad pages that also use data-pin-pad.
    if (!pad || !confirming) return;
    const dots = Array.from(document.querySelectorAll(".pin-dot"));
    let pin = "";
    pad.addEventListener("click", function (e) {
      const key = e.target.closest("button");
      if (!key) return;
      const val = key.dataset.key;
      if (val === "back") pin = pin.slice(0, -1);
      else if (pin.length < 5) pin += val;
      dots.forEach((d, i) => d.classList.toggle("filled", i < pin.length));
      if (pin.length === 5) {
        confirming.hidden = false;
        setTimeout(() => window.location.href = "success.html", 900);
      }
    });
  }

  function mountSuccess() {
    const flow = TapPay.getFlow();
    const amount = document.querySelector("[data-receipt-amount]");
    const country = document.querySelector("[data-receipt-country]");
    const done = document.querySelector("[data-done]");
    if (amount) amount.textContent = `$${flow.amount}`;
    if (country) country.textContent = flow.country;
    if (done) done.addEventListener("click", () => window.location.href = "home.html?new=1");
  }

  function mountTransfers() {
    const list = document.querySelector("[data-transfer-list]");
    if (!list) return;
    list.innerHTML = window.TAP_PAY_DATA.transfers.map((t, i) => `
      <div class="txn-item" data-txn="${i}">
        <div class="txn-head">
          <div><div class="body"><strong>${t.name}</strong></div><div class="caption">${t.method}</div></div>
          <div style="text-align:right;"><div class="body"><strong>${t.amount}</strong></div><div class="caption">${t.date}</div></div>
        </div>
        <div class="txn-expand caption">
          <div>Reference: ${t.reference}</div><div>Method: ${t.method}</div><div>Country: ${t.country}</div>
          <div>Currency: ${t.currency}</div><div>Network fee: ${t.fee}</div><div>Processed: ${t.processed}</div>
          <button class="btn btn-outline" style="height:36px;margin-top:8px;">Send Again</button>
        </div>
      </div>`).join("");
    list.addEventListener("click", function (e) {
      const item = e.target.closest("[data-txn]");
      if (!item) return;
      document.querySelectorAll(".txn-item").forEach((el) => el.classList.remove("open"));
      item.classList.add("open");
    });
  }

  function mountAccount() {
    const toggles = document.querySelectorAll("[data-toggle]");
    toggles.forEach((t) => t.addEventListener("click", () => t.classList.toggle("is-active")));
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountLogin();
    mountSignup();
    mountHome();
    mountTapCard();
    mountPinEntry();
    mountSuccess();
    mountTransfers();
    mountAccount();
  });
})();
