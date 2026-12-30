(function () {
  const params = new URLSearchParams(window.location.search);
  if (params.get("embed") === "1") {
    document.body.classList.add("embed-mode");
  }

  window.PlatformUI = {
    isEmbed: params.get("embed") === "1",
    toast(message) {
      let el = document.getElementById("platform-toast");
      if (!el) {
        el = document.createElement("div");
        el.id = "platform-toast";
        el.className = "toast";
        el.setAttribute("role", "status");
        el.setAttribute("aria-live", "polite");
        document.body.appendChild(el);
      }
      el.textContent = message;
      el.classList.add("show");
      clearTimeout(el._timer);
      el._timer = setTimeout(() => el.classList.remove("show"), 2300);
    },
    async copyText(text, successMsg = "تم النسخ بنجاح") {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      this.toast(successMsg);
    },
    initHeader(activeId, basePath) {
      const root = basePath || "";
      const header = document.getElementById("siteHeader");
      if (!header) return;

      const links = [
        { id: "home", label: "الرئيسية", href: `${root}index.html` },
        { id: "calligraphy", label: "مرسم الخط", href: `${root}calligraphy/index.html` },
        { id: "whiteboard", label: "السبورة", href: `${root}whiteboard/index.html` },
        { id: "games", label: "الألعاب", href: `${root}games/index.html` },
        { id: "assessments", label: "الاختبارات", href: `${root}assessments/index.html` },
        { id: "videos", label: "الفيديوهات", href: `${root}videos/index.html` },
        { id: "medad", label: "مِداد للمعلم", href: `${root}tools/medad/index.html` }
      ];

      const navHtml = links
        .map(
          (l) =>
            `<a class="nav-link ${l.id === activeId ? "active" : ""}" href="${l.href}">${l.label}</a>`
        )
        .join("");

      header.className = "site-header";
      header.innerHTML = `
        <div class="container header-inner">
          <a class="brand" href="${root}index.html">
            <span class="brand-mark" aria-hidden="true">خ</span>
            <span class="brand-text">
              <strong>Khatarbi · خط عربي</strong>
              <small>منصة المعلم مصطفى عمارة</small>
            </span>
          </a>
          <button type="button" class="nav-toggle" id="navToggle" aria-label="فتح القائمة" aria-expanded="false">☰</button>
          <nav class="main-nav" id="mainNav" aria-label="التنقل الرئيسي">
            ${navHtml}
            <a class="nav-link nav-link-external" href="https://khatarbi.pages.dev/" target="_blank" rel="noopener">الموقع الرئيسي ↗</a>
          </nav>
        </div>
      `;

      const toggle = document.getElementById("navToggle");
      const nav = document.getElementById("mainNav");
      if (toggle && nav) {
        toggle.addEventListener("click", () => {
          const open = nav.classList.toggle("open");
          toggle.setAttribute("aria-expanded", String(open));
        });
      }
    },
    initFooter(basePath) {
      const root = basePath || "";
      const footer = document.getElementById("siteFooter");
      if (!footer) return;
      footer.className = "site-footer";
      footer.innerHTML = `
        <div class="container footer-inner">
          <div>
            <strong>Khatarbi · منصة المعلم مصطفى عمارة التعليمية</strong> —
            <a href="https://khatarbi.pages.dev/" target="_blank" rel="noopener" style="color:var(--primary);font-weight:700;">khatarbi.pages.dev</a>
          </div>
          <div class="footer-links">
            <a href="https://khatarbi.pages.dev/murajaat.html" target="_blank" rel="noopener">المراجعات</a>
            <a href="https://khatarbi.pages.dev/downloads.html" target="_blank" rel="noopener">التحميلات</a>
            <a href="https://youtube.com/@mostafaomara" target="_blank" rel="noopener">يوتيوب</a>
            <a href="https://linktr.ee/Khatarbi" target="_blank" rel="noopener">التواصل</a>
            <a href="https://github.com/khat-arbi/Mustafa-Educational-AI-Projects" target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
      `;
    }
  };
})();
