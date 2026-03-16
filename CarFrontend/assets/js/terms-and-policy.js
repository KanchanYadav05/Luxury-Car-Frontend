(function () {
  const tabTerms = document.getElementById("tabTermsBtn");
  const tabPrivacy = document.getElementById("tabPrivacyBtn");
  const panelTerms = document.getElementById("termsPanel");
  const panelPrivacy = document.getElementById("privacyPanel");

  function showTerms() {
    tabTerms.classList.add("active");
    tabPrivacy.classList.remove("active");
    panelTerms.classList.add("active-panel");
    panelPrivacy.classList.remove("active-panel");
  }

  function showPrivacy() {
    tabPrivacy.classList.add("active");
    tabTerms.classList.remove("active");
    panelPrivacy.classList.add("active-panel");
    panelTerms.classList.remove("active-panel");
  }

  // Terms tab
  tabTerms.addEventListener("click", function () {
    showTerms();
    window.location.hash = "tabTermsBtn";
  });

  // Privacy tab
  tabPrivacy.addEventListener("click", function () {
    showPrivacy();
    window.location.hash = "tabPrivacyBtn";
  });

  // 🔥 detect URL hash on page load
  const hash = window.location.hash;

  if (hash === "#tabPrivacyBtn") {
    showPrivacy();
  } else {
    showTerms();
  }

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll(".lang-btn")
        .forEach((b) => b.classList.remove("active"));

      this.classList.add("active");

      const lang = this.getAttribute("data-lang");
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    });
  });

  // Back to home
  document.querySelectorAll(".back-to-home").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "index.html";
    });
  });
})();