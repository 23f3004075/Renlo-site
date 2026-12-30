// Renlo Shared Layout, Logo & App-Embed (?embed=app) Controller
(function () {
  const params = new URLSearchParams(window.location.search);
  const isEmbed = params.get("embed") === "app";
  if (isEmbed) {
    document.body.classList.add("embed-app");
  }

  const pageName = document.body.dataset.page || "home";
  const pageTitle = document.body.dataset.title || "Renlo";
  let logoUid = 0;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function withEmbed(href) {
    if (
      !isEmbed ||
      !href ||
      /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href) ||
      /[?&]embed=app(?:&|#|$)/.test(href)
    ) {
      return href;
    }
    const [path, hash] = href.split("#");
    const sep = path.includes("?") ? "&" : "?";
    return path + sep + "embed=app" + (hash ? "#" + hash : "");
  }

  function logoSvg(sizeClass) {
    const uid = ++logoUid;
    return `<svg class="${sizeClass}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="renlo-ce-bg-${uid}" x1="16" y1="12" x2="240" y2="244" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#7C6BFF"/>
          <stop offset="100%" stop-color="#A78BFA"/>
        </linearGradient>
        <radialGradient id="renlo-ce-sheen-${uid}" cx="196" cy="42" r="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="8" y="8" width="240" height="240" rx="56" ry="56" fill="url(#renlo-ce-bg-${uid})"/>
      <rect x="8" y="8" width="240" height="240" rx="56" ry="56" fill="url(#renlo-ce-sheen-${uid})"/>
      <rect x="10" y="10" width="236" height="236" rx="54" ry="54" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="2.5"/>
      <rect x="62.6" y="59.34" width="114.1" height="30.97" rx="15.485" ry="15.485" fill="#FFFFFF"/>
      <rect x="62.6" y="104.98" width="127.14" height="30.97" rx="15.485" ry="15.485" fill="#FFFFFF" fill-opacity="0.9"/>
      <rect x="62.6" y="150.62" width="40.75" height="44.01" rx="15.485" ry="15.485" fill="#FFFFFF"/>
      <path d="M119.65 150.62H160.4L189.74 194.63H145.73L119.65 150.62Z" fill="#09090B" fill-opacity="0.88"/>
    </svg>`;
  }

  const navLinks = [
    { id: "home", label: "Overview", href: "index.html" },
    { id: "pricing", label: "Pricing", href: "index.html#pricing" },
    { id: "support", label: "Support", href: "support.html" },
    { id: "privacy", label: "Privacy", href: "privacy.html" }
  ];

  // Compact top bar shown only when opened from inside the Renlo mobile app (?embed=app)
  const embedBarHtml = `
    <div id="appEmbedBar" class="hidden sticky top-0 z-40 items-center justify-between gap-3 border-b r-border bg-[#09090B]/95 backdrop-blur-md px-4 py-3">
      <div class="flex items-center gap-2.5 min-w-0">
        ${logoSvg("w-7 h-7 shrink-0")}
        <span class="font-display text-sm font-extrabold truncate">${escapeHtml(pageTitle)}</span>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <a href="${withEmbed("support.html")}" class="text-xs font-semibold r-muted hover:text-white transition">Support</a>
        <span class="text-white/20">·</span>
        <a href="${withEmbed("account.html")}" class="text-xs font-semibold text-[#7C6BFF]">Account</a>
      </div>
    </div>
  `;

  // Full marketing header for web visitors
  const headerHtml = `
    <header id="siteHeader" class="sticky top-0 z-40 border-b r-border bg-[#09090B]/85 backdrop-blur-md">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="index.html" class="flex items-center gap-2.5 group">
          ${logoSvg("w-9 h-9 shrink-0 transition-transform group-hover:scale-105")}
          <span class="font-display text-lg font-extrabold tracking-tight text-white">Renlo</span>
        </a>

        <nav class="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          ${navLinks
            .map(
              (l) => `<a href="${l.href}" data-nav-id="${l.id}" class="text-sm font-medium transition ${
                pageName === l.id ? "text-[#7C6BFF] font-semibold" : "text-[#9898A6] hover:text-white"
              }">${l.label}</a>`
            )
            .join("")}
        </nav>

        <div class="hidden md:flex items-center gap-2.5">
          <a href="login.html" id="navAuthLink" class="r-btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold">Sign In</a>
          <a href="index.html#download" class="r-btn-primary px-4 py-2 rounded-xl text-xs font-extrabold">Get Renlo</a>
        </div>

        <button id="mobileMenuBtn" type="button" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobileDrawer" class="md:hidden r-raised w-10 h-10 rounded-xl flex items-center justify-center text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <line x1="4" y1="7" x2="20" y2="7"/>
            <line x1="4" y1="12" x2="20" y2="12"/>
            <line x1="4" y1="17" x2="20" y2="17"/>
          </svg>
        </button>
      </div>

      <div id="mobileDrawer" class="hidden md:hidden border-t r-border bg-[#131317] px-4 py-4 space-y-2">
        ${navLinks
          .map(
            (l) => `<a href="${l.href}" data-mobile-nav-id="${l.id}" class="block px-3 py-2.5 rounded-xl text-sm font-semibold ${
              pageName === l.id ? "bg-[#1C1C22] text-[#7C6BFF]" : "text-[#FAFAFA] hover:bg-[#1C1C22]"
            }">${l.label}</a>`
          )
          .join("")}
        <div class="pt-2 grid grid-cols-2 gap-2">
          <a href="login.html" class="r-btn-secondary text-center py-2.5 rounded-xl text-xs font-bold">Sign In</a>
          <a href="account.html" class="r-btn-primary text-center py-2.5 rounded-xl text-xs font-extrabold">Account</a>
        </div>
      </div>
    </header>
  `;

  const footerHtml = `
    <footer id="siteFooter" class="border-t r-border bg-[#09090B] mt-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div class="space-y-3">
          <div class="flex items-center gap-2.5">
            ${logoSvg("w-8 h-8 shrink-0")}
            <span class="font-display text-base font-extrabold">Renlo</span>
          </div>
          <p class="text-xs leading-relaxed r-muted">
            Privacy-first renewal, UPI AutoPay &amp; warranty vault. Zero ads, zero bank logins, zero SMS reading.
          </p>
        </div>

        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-white mb-3">Product</div>
          <ul class="space-y-2 text-xs r-muted">
            <li><a href="index.html#features" class="hover:text-white transition">Features</a></li>
            <li><a href="index.html#pricing" class="hover:text-white transition">Pricing</a></li>
            <li><a href="support.html" class="hover:text-white transition">Help &amp; UPI Guides</a></li>
          </ul>
        </div>

        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-white mb-3">Account</div>
          <ul class="space-y-2 text-xs r-muted">
            <li><a href="login.html" class="hover:text-white transition">User Login</a></li>
            <li><a href="account.html" class="hover:text-white transition">Account Info &amp; Export</a></li>
            <li><a href="delete-account.html" class="hover:text-[#FF4D6D] transition">Delete Account &amp; Data</a></li>
          </ul>
        </div>

        <div>
          <div class="text-xs font-bold uppercase tracking-wider text-white mb-3">Legal</div>
          <ul class="space-y-2 text-xs r-muted">
            <li><a href="privacy.html" class="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="terms.html" class="hover:text-white transition">Terms of Service</a></li>
            <li><a href="refunds.html" class="hover:text-white transition">Refund &amp; Cancellation</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t r-border">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] r-muted">
          <span>© ${new Date().getFullYear()} Renlo. All rights reserved.</span>
          <span>Support: <a href="mailto:support@renlo.app" class="text-[#7C6BFF] hover:underline">support@renlo.app</a></span>
        </div>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML("afterbegin", embedBarHtml + headerHtml);
  document.body.insertAdjacentHTML("beforeend", footerHtml);

  // Mobile drawer toggle with ARIA state, Escape & link close
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  function setDrawerOpen(open) {
    if (!menuBtn || !drawer) return;
    drawer.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => setDrawerOpen(drawer.classList.contains("hidden")));
    drawer.querySelectorAll("a[href]").forEach((a) => {
      a.addEventListener("click", () => setDrawerOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.classList.contains("hidden")) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });
  }

  // Highlight Pricing vs Overview on index.html when hash changes
  function syncActiveNav() {
    if (pageName !== "home") return;
    const activeId = window.location.hash === "#pricing" ? "pricing" : "home";
    document.querySelectorAll("[data-nav-id]").forEach((a) => {
      const active = a.getAttribute("data-nav-id") === activeId;
      a.className = "text-sm font-medium transition " + (active ? "text-[#7C6BFF] font-semibold" : "text-[#9898A6] hover:text-white");
    });
    document.querySelectorAll("[data-mobile-nav-id]").forEach((a) => {
      const active = a.getAttribute("data-mobile-nav-id") === activeId;
      a.className = "block px-3 py-2.5 rounded-xl text-sm font-semibold " + (active ? "bg-[#1C1C22] text-[#7C6BFF]" : "text-[#FAFAFA] hover:bg-[#1C1C22]");
    });
  }
  syncActiveNav();
  window.addEventListener("hashchange", syncActiveNav);

  // Keep ?embed=app sticky across internal links when opened inside the mobile app
  if (isEmbed) {
    document.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      const updated = withEmbed(href);
      if (updated && updated !== href) {
        a.setAttribute("href", updated);
      }
    });
  }

  window.RenloLayout = { isEmbed, withEmbed, logoSvg };
})();
