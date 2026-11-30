/* CXD101 page renderer. Edit content.js for copy; edit styles.css for appearance. */
(function () {
  "use strict";

  const data = window.CXD_CONTENT;
  const root = document.getElementById("app");
  if (!data || !root) {
    root.innerHTML = '<main class="load-error"><h1>页面内容暂时无法读取</h1><p>请确认 content.js 与页面入口位于正确位置。</p></main>';
    return;
  }

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const lines = (value) => esc(value).replace(/\n/g, "<br>");
  // 资源路径相对于本脚本所在目录解析，避免入口页面处于不同目录层级时相对路径失效
  const scriptSrc = document.currentScript ? document.currentScript.src : "";
  const assetBase = scriptSrc ? scriptSrc.slice(0, scriptSrc.lastIndexOf("/") + 1) : "";
  const asset = (path) => (/^(?:[a-z]+:|\/)/i.test(path) ? path : assetBase + path);
  const link = (item, classes = "") => `<a class="${classes}" href="${esc(item.href)}">${esc(item.label)}${item.suffix ? ` <span aria-hidden="true">${esc(item.suffix)}</span>` : ""}</a>`;

  function render() {
    document.title = data.meta.title;
    document.querySelector('meta[name="description"]').content = data.meta.description;
    root.innerHTML = `
      <header class="wrap top" id="top">
        <a class="brand" href="#top" aria-label="${esc(data.brand.name)} 首页">
          <img class="mark" src="${esc(asset(data.brand.favicon || data.brand.logo))}" alt="" width="34" height="34"><span>${esc(data.brand.name)}<small>${esc(data.brand.subtitle)}</small></span>
        </a>
        <nav class="nav" aria-label="主导航">${data.navigation.map((item) => link(item, item.style === "pill" ? "pill" : "")).join("")}</nav>
      </header>
      <main>
        <section class="wrap hero" aria-labelledby="hero-title">
          <div>
            <div class="eyebrow">${esc(data.hero.eyebrow)}</div>
            <h1 id="hero-title">${esc(data.hero.title)}<br><em>${esc(data.hero.emphasis)}</em></h1>
            <p class="intro">${esc(data.hero.intro)}</p>
            <div class="actions">${link(data.hero.primaryAction, "btn primary")}${link(data.hero.secondaryAction, "btn")}</div>
            <p class="hint">${esc(data.hero.note)}</p>
          </div>
          <div class="art">
            <div class="orbit"><div class="ellipse"></div><span class="dot"></span><span class="dot v"></span>
              <img class="owl" src="${esc(asset(data.brand.logo))}" alt="CXD 字母与猫头鹰意象结合的标志">
            </div>
            <div class="art-note">${lines(data.hero.artworkNote)}</div>
          </div>
        </section>
        <div class="ticker" aria-hidden="true"><div>${esc(data.ticker)} <b>✳</b> 人的归属 · 关系的质量 · 社区的韧性 <b>✳</b> Human + Agent <b>✳</b> ${esc(data.ticker)}</div></div>
        ${renderDefinition()}
        ${renderMethod()}
        ${renderServices()}
        ${renderTheory()}
        ${renderApproach()}
        ${renderAbout()}
        ${renderContact()}
      </main>
      <footer><div class="wrap foot"><span>${esc(data.meta.copyright)}</span><span>${esc(data.footer)}</span></div></footer>`;
  }

  function sectionHeading(section) {
    return `<div class="heading"><div class="label">${esc(section.eyebrow)}</div><h2>${lines(section.title)}</h2><p>${esc(section.summary)}</p></div>`;
  }

  function renderDefinition() {
    const d = data.definition;
    return `<section class="definition"><div class="wrap">${sectionHeading(d)}<div class="defgrid">
      <blockquote class="quote">${d.quote.slice(0, -1).map((part) => `${esc(part)}<br>`).join("")}<span>${esc(d.quote.at(-1))}</span></blockquote>
      <div class="defcopy">${d.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        <div class="principles">${d.principles.map((p) => `<div class="principle"><b>${esc(p.title)}</b><span>${esc(p.text)}</span></div>`).join("")}</div>
      </div></div></div></section>`;
  }

  function renderMethod() {
    const m = data.method;
    return `<section id="method"><div class="wrap">${sectionHeading(m)}<div class="methodgrid">
      ${m.rings.map((r) => `<article class="methodcard"><span class="n">${esc(r.number)}</span><h3>${esc(r.title)}</h3><p>${esc(r.question)}</p></article>`).join("")}
      </div><div class="methodfoot"><span><b>${esc(m.agenticLabel)}</b>：${esc(m.agenticQuestion)}</span><span>${esc(m.sequence)}</span></div></div></section>`;
  }

  function renderServices() {
    const s = data.services;
    return `<section class="services" id="services"><div class="wrap">${sectionHeading(s)}<div class="servicelist">
      ${s.items.map((item) => `<article class="service"><span class="num">${esc(item.number)}</span><h3>${esc(item.title)}<small>${esc(item.format)}</small></h3><p>${esc(item.description)}</p><span class="tag">${esc(item.tag)}</span></article>`).join("")}
      </div><p class="service-note">${esc(s.note)}</p></div></section>`;
  }

  function renderTheory() {
    const t = data.theory;
    return `<section class="theory" id="theory"><div class="wrap">${sectionHeading(t)}<div class="theorygrid">
      ${t.sources.map((item) => `<article class="theorycard"><span class="type">${esc(item.category)}</span><h3>${esc(item.title)}</h3><p>${esc(item.summary)}</p><cite>${esc(item.citation)}</cite></article>`).join("")}
      </div><p class="source-note">${esc(t.note)}</p></div></section>`;
  }

  function renderApproach() {
    const a = data.approach;
    return `<section><div class="wrap">${sectionHeading(a)}<div class="approachgrid">
      <div class="approachcopy">${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      <div class="steps">${a.steps.map((step) => `<div class="step"><span class="n">${esc(step.number)}</span><div><b>${esc(step.title)}</b><span>${esc(step.description)}</span></div></div>`).join("")}</div>
      </div></div></section>`;
  }

  function renderAbout() {
    const a = data.about;
    return `<section class="about"><div class="wrap aboutgrid"><div class="stamp"><strong>Chris<br>YANG</strong><span>${lines(a.role)}</span></div>
      <div class="aboutcopy"><div class="label">${esc(a.eyebrow)}</div><h2>${lines(a.title)}</h2>${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <div class="chips">${a.topics.map((topic) => `<span>${esc(topic)}</span>`).join("")}</div></div></div></section>`;
  }

  function renderContact() {
    const c = data.contact;
    return `<section class="contact" id="contact"><div class="wrap"><div class="eyebrow">${esc(c.eyebrow)}</div><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p>
      ${link(c.action, "btn primary")}<p class="small">${esc(c.note)}</p></div></section>`;
  }

  render();
})();
