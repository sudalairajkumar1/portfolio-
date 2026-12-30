(function () {
  if (typeof lucide !== "undefined") lucide.createIcons();
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  // Preloader
  const fill = document.getElementById("preloaderFill");
  const pct = document.getElementById("preloaderPct");
  const pre = document.getElementById("preloader");
  let p = 0;
  const iv = setInterval(() => {
    p = Math.min(100, p + 25);
    if (fill) fill.style.width = p + "%";
    if (pct) pct.textContent = p + "%";
    if (p >= 100) {
      clearInterval(iv);
      setTimeout(() => pre?.classList.add("done"), 200);
    }
  }, 60);

  // Theme persistence
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("srk-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  toggle?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("srk-theme", next);
  });

  // Mobile Menu
  const btn = document.getElementById("mobileMenuBtn");
  const links = document.getElementById("navLinks");
  btn?.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  links?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

  // Navbar, Progress Bar & Active Rail
  const nav = document.getElementById("navbar");
  const prog = document.getElementById("scrollProgress");
  const railLinks = document.querySelectorAll(".section-rail a");
  const navItems = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  function updateScrollUI() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    nav?.classList.toggle("scrolled", y > 36);
    if (prog && h > 0) prog.style.width = (y / h) * 100 + "%";
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = en.target.id;
        navItems.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
        railLinks.forEach(a => a.classList.toggle("active", a.dataset.rail === id));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(s => obs.observe(s));

  // Typing role effect
  const el = document.getElementById("typingText");
  const roles = ["Python Developer", "Backend & API Builder", "AI & ML Explorer", "CSE Final Year"];
  let ri = 0, ci = 0, del = false;
  (function type() {
    if (!el) return;
    const cur = roles[ri];
    el.textContent = del ? cur.slice(0, ci--) : cur.slice(0, ci++);
    let d = del ? 45 : 85;
    if (!del && ci > cur.length) { d = 1400; del = true; }
    else if (del && ci < 0) { del = false; ri = (ri + 1) % roles.length; ci = 0; d = 350; }
    setTimeout(type, d);
  })();

  // Back to top
  document.getElementById("backToTop")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Lenis + GSAP ScrollTrigger sync
  if (typeof Lenis !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.3
    });
    if (typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }
  }
})();
