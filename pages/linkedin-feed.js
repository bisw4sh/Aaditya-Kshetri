// Renders the LinkedIn post slider on the Portfolio page from linkedin-config.js
(function () {
  const cfg = window.LINKEDIN_FEED || {};
  const root = document.getElementById("linkedin-feed");
  if (!root) return;

  const profileUrl = cfg.profileUrl || "https://www.linkedin.com/";
  const activityUrl = cfg.activityUrl || profileUrl;
  const posts = (cfg.posts || []).filter((p) => p && (p.text || (p.images || []).length));

  const esc = (s) =>
    String(s || "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  if (!posts.length) {
    root.innerHTML = `
      <div class="li-empty">
        <i class="ri-linkedin-box-fill"></i>
        <h3>Latest updates live on LinkedIn</h3>
        <p>Research notes, project updates and field photos are shared there first.</p>
        <a class="li-btn" href="${esc(activityUrl)}" target="_blank" rel="noopener">
          View my LinkedIn activity <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>`;
    return;
  }

  const cards = posts
    .map((p, i) => {
      const imgs = p.images || [];
      const cover = imgs[0]
        ? `<div class="li-cover">
             <img src="${esc(imgs[0])}" alt="Photo from LinkedIn post" loading="lazy" />
             ${imgs.length > 1 ? `<span class="li-count"><i class="ri-image-line"></i> ${imgs.length}</span>` : ""}
           </div>`
        : "";
      return `
        <article class="li-post" data-index="${i}">
          ${cover}
          <div class="li-body">
            <div class="li-meta">
              <i class="ri-linkedin-box-fill"></i>
              <span>Aaditya Kshetri</span>
              ${p.date ? `<time>· ${esc(p.date)}</time>` : ""}
            </div>
            <p class="li-text">${esc(p.text)}</p>
            <div class="li-actions">
              <button type="button" class="li-more" data-open="${i}">Read more</button>
              ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">View on LinkedIn <i class="ri-arrow-right-up-line"></i></a>` : ""}
            </div>
          </div>
        </article>`;
    })
    .join("");

  root.innerHTML = `
    <div class="li-slider">
      <button type="button" class="li-nav li-prev" aria-label="Previous posts"><i class="ri-arrow-left-s-line"></i></button>
      <div class="li-track" tabindex="0">${cards}</div>
      <button type="button" class="li-nav li-next" aria-label="Next posts"><i class="ri-arrow-right-s-line"></i></button>
    </div>
    <div class="li-dots"></div>
    <div class="li-cta">
      <a class="li-btn" href="${esc(activityUrl)}" target="_blank" rel="noopener">
        See more on LinkedIn <i class="ri-arrow-right-up-line"></i>
      </a>
    </div>
    <dialog class="li-modal" aria-label="LinkedIn post">
      <button type="button" class="li-close" aria-label="Close"><i class="ri-close-line"></i></button>
      <div class="li-modal-body"></div>
    </dialog>`;

  const track = root.querySelector(".li-track");
  const prev = root.querySelector(".li-prev");
  const next = root.querySelector(".li-next");
  const dotsEl = root.querySelector(".li-dots");
  const modal = root.querySelector(".li-modal");
  const modalBody = root.querySelector(".li-modal-body");

  // ----- slider -----
  const perView = () => {
    const card = track.querySelector(".li-post");
    if (!card) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return Math.max(1, Math.round((track.clientWidth + gap) / (card.offsetWidth + gap)));
  };
  const pageCount = () => Math.max(1, Math.ceil(posts.length / perView()));
  const currentPage = () => {
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return 0;
    return Math.round((track.scrollLeft / max) * (pageCount() - 1));
  };
  const goTo = (page) => {
    const max = track.scrollWidth - track.clientWidth;
    const pages = pageCount();
    const left = pages > 1 ? (max * page) / (pages - 1) : 0;
    track.scrollTo({ left, behavior: "smooth" });
  };

  function renderDots() {
    const pages = pageCount();
    dotsEl.innerHTML =
      pages > 1
        ? Array.from({ length: pages }, (_, i) => `<button type="button" aria-label="Go to page ${i + 1}" data-page="${i}"></button>`).join("")
        : "";
    update();
  }

  function update() {
    const page = currentPage();
    const pages = pageCount();
    prev.disabled = page <= 0;
    next.disabled = page >= pages - 1;
    root.querySelector(".li-slider").classList.toggle("is-static", pages <= 1);
    dotsEl.querySelectorAll("button").forEach((b, i) => b.classList.toggle("active", i === page));
  }

  prev.addEventListener("click", () => goTo(Math.max(0, currentPage() - 1)));
  next.addEventListener("click", () => goTo(Math.min(pageCount() - 1, currentPage() + 1)));
  dotsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-page]");
    if (b) goTo(+b.dataset.page);
  });
  let t;
  track.addEventListener("scroll", () => {
    clearTimeout(t);
    t = setTimeout(update, 60);
  });
  window.addEventListener("resize", renderDots);
  renderDots();

  // Hide "Read more" when the caption already fits
  requestAnimationFrame(() => {
    root.querySelectorAll(".li-post").forEach((card) => {
      const txt = card.querySelector(".li-text");
      const imgs = (posts[+card.dataset.index].images || []).length;
      if (txt.scrollHeight <= txt.clientHeight + 2 && imgs <= 1) {
        card.querySelector(".li-more").hidden = true;
      }
    });
  });

  // ----- full post popup -----
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    const p = posts[+b.dataset.open];
    const imgs = (p.images || [])
      .map((src) => `<img src="${esc(src)}" alt="Photo from LinkedIn post" loading="lazy" />`)
      .join("");
    modalBody.innerHTML = `
      <div class="li-meta">
        <i class="ri-linkedin-box-fill"></i><span>Aaditya Kshetri</span>
        ${p.date ? `<time>· ${esc(p.date)}</time>` : ""}
      </div>
      <p class="li-full">${esc(p.text)}</p>
      ${imgs ? `<div class="li-gallery">${imgs}</div>` : ""}
      ${p.url ? `<a class="li-btn" href="${esc(p.url)}" target="_blank" rel="noopener">View on LinkedIn <i class="ri-arrow-right-up-line"></i></a>` : ""}`;
    modal.showModal();
  });
  root.querySelector(".li-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
})();
