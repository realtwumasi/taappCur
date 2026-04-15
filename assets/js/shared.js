(function () {
  const storeKey = "tapPay.flow";

  const defaults = {
    country: "Zimbabwe",
    currency: "USD",
    amount: "250.00",
    recipient: "Tinashe Moyo",
    destinationMethod: "Bank Transfer",
    destinationDetail: "CBZ Bank · Account ending 4521",
    reference: "TXN-2025-84921"
  };

  function getFlow() {
    try {
      return { ...defaults, ...(JSON.parse(sessionStorage.getItem(storeKey) || "{}")) };
    } catch (e) {
      return { ...defaults };
    }
  }

  function setFlow(partial) {
    const next = { ...getFlow(), ...partial };
    sessionStorage.setItem(storeKey, JSON.stringify(next));
    return next;
  }

  function nav(active) {
    const navEl = document.querySelector("[data-bottom-nav]");
    if (!navEl) return;
    navEl.innerHTML = `
      <a class="nav-item ${active === "home" ? "is-current" : ""}" href="home.html"><i data-lucide="house"></i><span>Home</span></a>
      <a class="nav-item ${active === "transfers" ? "is-current" : ""}" href="transfers.html"><i data-lucide="arrow-left-right"></i><span>Transfers</span></a>
      <a class="nav-item ${active === "account" ? "is-current" : ""}" href="account.html"><i data-lucide="user"></i><span>Account</span></a>
    `;
    if (window.lucide) window.lucide.createIcons();
  }

  window.TapPay = {
    getFlow,
    setFlow,
    nav
  };

  document.addEventListener("DOMContentLoaded", function () {
    const current = document.body.dataset.nav;
    if (current) nav(current);
  });
})();
