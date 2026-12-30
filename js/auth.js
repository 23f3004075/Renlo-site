// Renlo Auth & Account Portal Controller (Supabase JS v2 CDN + Local Demo Fallback)
(function () {
  // Replace these two values with your real Supabase Project URL & Anon Key
  const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
  const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

  const isConfigured =
    typeof window.supabase !== "undefined" &&
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_URL.includes("YOUR_SUPABASE") &&
    SUPABASE_ANON_KEY.length > 20 &&
    !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE");

  const client = isConfigured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
  const DEMO_KEY = "renlo_demo_user_v1";

  function buildRedirectUrl() {
    const target = "account.html" + (window.RenloLayout && window.RenloLayout.isEmbed ? "?embed=app" : "");
    return new URL(target, window.location.href).href;
  }

  function readDemoUser() {
    try {
      const raw = localStorage.getItem(DEMO_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_err) {
      localStorage.removeItem(DEMO_KEY);
      return null;
    }
  }

  function escapeCsvCell(value) {
    const s = String(value ?? "");
    const safe = /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
    return '"' + safe.replace(/"/g, '""') + '"';
  }

  const SAMPLE_RECORDS = [
    { vendor: "Adobe Creative Cloud", amount_inr: 1675, cycle: "monthly", rail: "UPI AutoPay", next_renewal: "2026-12-31", type: "trial" },
    { vendor: "Netflix Standard", amount_inr: 649, cycle: "monthly", rail: "UPI AutoPay", next_renewal: "2027-01-03", type: "subscription" },
    { vendor: "Airtel Xstream Fiber", amount_inr: 999, cycle: "monthly", rail: "UPI AutoPay", next_renewal: "2027-01-06", type: "subscription" },
    { vendor: "Sony WH-1000XM5", amount_inr: 26990, cycle: "warranty", rail: "Amazon India", next_renewal: "2027-03-14", type: "warranty" }
  ];

  async function getUser() {
    if (client) {
      const { data } = await client.auth.getUser();
      if (!data || !data.user) return null;
      return {
        id: data.user.id,
        email: data.user.email,
        provider: (data.user.app_metadata && data.user.app_metadata.provider) || "email",
        plan: (data.user.user_metadata && data.user.user_metadata.plan) || "Renlo Free",
        createdAt: data.user.created_at,
        demo: false
      };
    }
    return readDemoUser();
  }

  async function signInWithEmail(email) {
    if (client) {
      const redirectTo = buildRedirectUrl();
      const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
      if (error) throw error;
      return { magicLinkSent: true };
    }
    const user = {
      id: "demo-" + Math.random().toString(36).slice(2, 10),
      email,
      provider: "email (demo)",
      plan: "Renlo Pro · Annual",
      createdAt: new Date().toISOString(),
      demo: true
    };
    localStorage.setItem(DEMO_KEY, JSON.stringify(user));
    return { magicLinkSent: false, user };
  }

  async function signInWithGoogle() {
    if (client) {
      const redirectTo = buildRedirectUrl();
      const { error } = await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
      if (error) throw error;
      return { redirected: true };
    }
    const user = {
      id: "demo-google-9482",
      email: "alex@example.com",
      provider: "google (demo)",
      plan: "Renlo Pro · Annual",
      createdAt: new Date().toISOString(),
      demo: true
    };
    localStorage.setItem(DEMO_KEY, JSON.stringify(user));
    return { redirected: false, user };
  }

  async function signOut() {
    if (client) {
      const { error } = await client.auth.signOut();
      if (error) throw error;
    }
    localStorage.removeItem(DEMO_KEY);
  }

  async function deleteAccount() {
    if (client) {
      // TODO (when connecting Supabase): verify whether the backend exposes RPC
      // `delete_user_account` or Edge Function `delete-account` in E:\subscription_manager\supabase\functions\.
      const { error } = await client.rpc("delete_user_account");
      if (error) throw error;
      await client.auth.signOut({ scope: "local" }).catch(() => {});
      localStorage.removeItem(DEMO_KEY);
      return { deleted: true, mode: "live" };
    }
    localStorage.removeItem(DEMO_KEY);
    return { deleted: true, mode: "demo" };
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function exportData(format) {
    const user = await getUser();
    const payload = {
      exported_at: new Date().toISOString(),
      account: user || { email: "guest" },
      records: SAMPLE_RECORDS
    };
    if (format === "csv") {
      const headers = ["vendor", "amount_inr", "cycle", "rail", "next_renewal", "type"];
      const rows = SAMPLE_RECORDS.map((r) => headers.map((h) => escapeCsvCell(r[h])).join(","));
      downloadFile("renlo-export.csv", [headers.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    } else {
      downloadFile("renlo-export.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
    }
  }

  // Update navbar Sign In button if logged in
  getUser()
    .then((u) => {
      const link = document.getElementById("navAuthLink");
      if (link && u) {
        link.textContent = "Account";
        link.href = window.RenloLayout ? window.RenloLayout.withEmbed("account.html") : "account.html";
      }
    })
    .catch(() => {});

  window.RenloAuth = {
    isConfigured,
    getUser,
    signInWithEmail,
    signInWithGoogle,
    signOut,
    deleteAccount,
    exportData
  };
})();
