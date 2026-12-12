/* Renders everything from data.js. You normally don't need to edit this. */
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const S = SITE;
  const arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  /* ----- Fill content ----- */
  document.title = `${S.name} — ${S.title}`;
  $("brand").textContent = S.name;
  $("heroTitle").textContent = S.title;
  $("heroName").textContent = S.name;
  $("heroTag").textContent = S.tagline;
  $("aboutText").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");

  const cta = [`<a class="btn btn--solid" href="#contact">Get in touch</a>`, `<a class="btn btn--ghost" href="#experience">See my work</a>`];
  if (S.resumeFile) cta.push(`<a class="btn btn--ghost" href="${esc(S.resumeFile)}" download>Resume ${arrow}</a>`);
  $("heroCta").innerHTML = cta.join("");

  $("stats").innerHTML = S.stats.map((s, i) => `
    <div class="stat reveal" style="--d:${(i % 3) * .08}s">
      <div class="stat__num" ${s.value != null ? `data-count="${s.value}" data-prefix="${esc(s.prefix || "")}" data-suffix="${esc(s.suffix || "")}"` : ""}>${s.value != null ? "0" : esc(s.text)}</div>
      <div class="stat__label">${esc(s.label)}</div>
    </div>`).join("");

  $("jobs").innerHTML = S.experience.map((j) => `
    <article class="job reveal">
      <div class="job__meta">
        <div class="job__period">${esc(j.period)}</div>
        <div class="job__company">${esc(j.company)}</div>
        <div class="job__role">${esc(j.role)}</div>
      </div>
      <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </article>`).join("");

  $("skillGrid").innerHTML = S.skills.map((s, i) => `<span class="skill reveal" style="--d:${i * .04}s">${esc(s)}</span>`).join("");

  $("projectList").innerHTML = S.projects.map((p) => `
    <article class="project reveal">
      <div class="project__top"><h3>${esc(p.name)}</h3><span class="project__dur">${esc(p.duration)}</span></div>
      <p class="project__desc">${esc(p.description)}</p>
      <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    </article>`).join("");

  $("awardList").innerHTML = S.awards.map((a, i) => `
    <div class="award reveal" style="--d:${i * .1}s">
      <span class="award__icon">🏆</span>
      <div class="award__date">${esc(a.date)}</div>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.text)}</p>
    </div>`).join("");

  $("eduList").innerHTML = S.education.map((e) => `
    <div class="edu__item"><div>${esc(e.degree)} · ${esc(e.school)}</div><span>${esc(e.year)}</span></div>`).join("")
    + `<div class="edu__item"><div>Languages</div><span>${S.languages.map(esc).join(" · ")}</span></div>`;

  const links = [];
  if (S.email) links.push(`<a class="btn btn--solid" href="mailto:${esc(S.email)}">Email ${arrow}</a>`);
  if (S.phone) links.push(`<a class="btn btn--ghost" href="tel:${esc(S.phone.replace(/[^+\d]/g, ""))}">Call ${arrow}</a>`);
  if (S.linkedin) links.push(`<a class="btn btn--ghost" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn ${arrow}</a>`);
  if (S.github) links.push(`<a class="btn btn--ghost" href="${esc(S.github)}" target="_blank" rel="noopener">GitHub ${arrow}</a>`);
  $("contactRow").innerHTML = links.join("");
  $("footerText").textContent = `© ${new Date().getFullYear()} ${S.name} · ${S.location}`;

  /* ----- Typing rotator ----- */
  const rot = $("rotator"), words = S.rotating;
  let w = 0, c = 0, del = false;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) rot.textContent = words[0];
  else (function tick() {
    const word = words[w];
    rot.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1800); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 28 : 65);
  })();

  /* ----- Reveal + count-up ----- */
  const countUp = (el) => {
    const end = +el.dataset.count, pre = el.dataset.prefix, suf = el.dataset.suffix;
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + Math.round(end * e).toLocaleString("en-US") + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      const n = en.target.querySelector("[data-count]");
      if (n && !reduce) countUp(n); else if (n) n.textContent = n.dataset.prefix + (+n.dataset.count).toLocaleString("en-US") + n.dataset.suffix;
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".reveal").forEach((el, i) => { if (el.closest(".hero")) el.style.setProperty("--d", `${i * .12}s`); io.observe(el); });

  /* ----- Nav: border on scroll, active link ----- */
  const nav = $("nav");
  addEventListener("scroll", () => { nav.classList.toggle("scrolled", scrollY > 10); nav.classList.toggle("past-hero", scrollY > innerHeight * 0.6); }, { passive: true });
  const links2 = [...document.querySelectorAll(".nav__links a")];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links2.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach((s) => spy.observe(s));

  /* ----- Cursor glow + skill spotlight ----- */
  addEventListener("pointermove", (e) => {
    document.documentElement.style.setProperty("--mx", e.clientX + "px");
    document.documentElement.style.setProperty("--my", e.clientY + "px");
  }, { passive: true });
  document.querySelectorAll(".skill").forEach((el) => el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", e.clientX - r.left + "px");
    el.style.setProperty("--y", e.clientY - r.top + "px");
  }));

  /* ----- Mobile menu ----- */
  const burger = $("burger"), menu = $("menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width: 861px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  /* ----- Theme toggle ----- */
  $("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    document.querySelector('meta[name="theme-color"]').content = next === "light" ? "#fbfbfd" : "#000000";
  });
})();
