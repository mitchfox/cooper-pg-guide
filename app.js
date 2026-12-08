// Draws the guide. All the wording lives in content.js.
// Addresses look like #/amberley-park/pages, so every screen can be bookmarked.
(function () {
  const app = document.getElementById("app");
  const btn = document.getElementById("switch-btn");
  const menu = document.getElementById("switch-menu");
  const order = Object.keys(SITES);
  const CHEVRON = '<svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg>';

  function route() {
    const [site, topic] = location.hash.replace(/^#\/?/, "").split("/");
    if (!SITES[site]) return {};
    const topics = topicsFor(site);
    return { site, topics, topic: topics.find((t) => t.id === topic) || topics[0] };
  }

  // Switching site keeps you on the same topic when the other site has it.
  function siteLink(id, topicId) {
    const same = topicId && topicsFor(id).some((t) => t.id === topicId);
    return "#/" + id + (same && topicId !== "overview" ? "/" + topicId : "");
  }

  function drawSwitch(current, topicId) {
    const s = SITES[current];
    btn.innerHTML = (s ? `<img src="${s.icon}" alt="" width="26" height="26"><span>${s.name}</span>` : "<span>Choose a site</span>") + CHEVRON;
    btn.setAttribute("aria-label", s ? `Site: ${s.name}. Change site` : "Choose a site");
    menu.innerHTML = order.map((id) =>
      `<li><a href="${siteLink(id, topicId)}"${id === current ? ' aria-current="true"' : ""}><img src="${SITES[id].icon}" alt="" width="32" height="32"><span>${SITES[id].name}</span></a></li>`
    ).join("") + `<li class="all"><a href="#/"${s ? "" : ' aria-current="true"'}>All sites</a></li>`;
  }

  function toggle(open) {
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  }

  function home() {
    document.body.removeAttribute("data-site");
    return `<main id="main" class="home" tabindex="-1">
      <h1>How to update your websites</h1>
      <p class="lede">Pick a site to see how to change its wording, photos and contact details. No coding needed.</p>
      <div class="tiles">${order.map((id) => {
        const s = SITES[id];
        return `<a class="tile" data-site="${id}" href="#/${id}"><span class="logo"><img src="${s.logo}" alt=""></span><span class="cap"><strong>${s.name}</strong><span>${s.blurb}</span></span></a>`;
      }).join("")}</div>
      ${HOME_HTML}
    </main>`;
  }

  function page(r) {
    const s = SITES[r.site];
    document.body.dataset.site = r.site;
    const href = (t) => "#/" + r.site + (t.id === "overview" ? "" : "/" + t.id);
    const nav = r.topics.map((t) => `<li><a href="${href(t)}"${t === r.topic ? ' aria-current="page"' : ""}>${t.label}</a></li>`).join("");
    const i = r.topics.indexOf(r.topic);
    const next = r.topics[i + 1];
    const prev = r.topics[i - 1];
    const overview = r.topic.id === "overview";
    const head = overview
      ? `<div class="band"><img src="${s.logo}" alt=""><div><h1>${s.name}</h1><p>${s.blurb}</p><div class="links">${
          s.adminUrl ? `<a class="open" href="${s.adminUrl}" target="_blank" rel="noopener">Open the admin</a>` : ""}${
          s.websiteUrl ? `<a class="open alt" href="${s.websiteUrl}" target="_blank" rel="noopener">View the website</a>` : ""}</div></div></div>${
          s.temporary ? '<p class="temp">The website is on a temporary address for now. It will change when the site gets its own domain.</p>' : ""}`
      : `<h1>${r.topic.title || r.topic.label}</h1><p class="lede">${r.topic.lede}</p>`;
    return `<div class="layout">
      <nav class="side" aria-label="${s.name} guide"><ul>${nav}</ul></nav>
      <details class="mside"><summary>${r.topic.label}${CHEVRON}</summary><ul>${nav}</ul></details>
      <main id="main" tabindex="-1">${head}${r.topic.html}
        <div class="pager">${prev ? `<a href="${href(prev)}"><small>Previous</small>${prev.label}</a>` : "<span></span>"}${next ? `<a class="n" href="${href(next)}"><small>Next</small>${next.label}</a>` : ""}</div>
      </main></div>`;
  }

  let first = true;
  function render() {
    if (location.hash === "#main") return; // the skip link
    const r = route();
    toggle(false);
    app.innerHTML = r.site ? page(r) : home();
    drawSwitch(r.site, r.topic && r.topic.id);
    document.title = (r.site ? `${r.topic.label} | ${SITES[r.site].name}` : "Website guide | Cooper Property Group");
    window.scrollTo(0, 0);
    if (!first) document.getElementById("main").focus({ preventScroll: true });
    first = false;
  }

  btn.addEventListener("click", () => toggle(menu.hidden));
  document.addEventListener("click", (e) => { if (!e.target.closest(".switch")) toggle(false); });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) toggle(false); });
  document.querySelector(".switch").addEventListener("keydown", (e) => {
    if (e.key === "Escape") { toggle(false); btn.focus(); return; }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    if (menu.hidden) toggle(true);
    const links = [...menu.querySelectorAll("a")];
    const at = links.indexOf(document.activeElement);
    const step = e.key === "ArrowDown" ? at + 1 : (at < 0 ? links.length : at) - 1;
    links[(step + links.length) % links.length].focus();
  });
  document.querySelector(".skip").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("main").focus();
  });
  window.addEventListener("hashchange", render);
  render();
})();
