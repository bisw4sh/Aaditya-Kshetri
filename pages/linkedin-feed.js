// Renders the LinkedIn section of the Portfolio page from linkedin-config.js
(function () {
  const cfg = window.LINKEDIN_FEED || {};
  const root = document.getElementById("linkedin-feed");
  if (!root) return;

  const profileUrl = cfg.profileUrl || "https://www.linkedin.com/";
  const widget = cfg.widget || {};

  function loadScript(src) {
    const s = document.createElement("script");
    s.src = src;
    s.defer = true;
    document.body.appendChild(s);
  }

  // Turn any pasted post URL / URN / iframe snippet into an embed URL.
  function toEmbedUrl(input) {
    if (!input || typeof input !== "string") return null;
    const iframeSrc = input.match(/src=["']([^"']+)["']/);
    if (iframeSrc) return iframeSrc[1];
    const urn = input.match(/urn:li:(share|ugcPost|activity):(\d{15,25})/);
    if (urn) {
      return `https://www.linkedin.com/embed/feed/update/urn:li:${urn[1]}:${urn[2]}`;
    }
    const activity = input.match(/(activity|share|ugcPost)-(\d{15,25})/);
    if (activity) {
      return `https://www.linkedin.com/embed/feed/update/urn:li:${activity[1]}:${activity[2]}`;
    }
    return null;
  }

  function renderEmpty() {
    root.innerHTML = `
      <div class="li-empty">
        <i class="ri-linkedin-box-fill"></i>
        <h3>Latest updates live on LinkedIn</h3>
        <p>Research notes, project updates and field photos are shared there first.</p>
        <a class="li-btn" href="${profileUrl}" target="_blank" rel="noopener">
          View my LinkedIn activity <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>`;
  }

  // Option A: auto-sync widget
  if (widget.id && widget.provider === "sociablekit") {
    root.innerHTML = `<div class="sk-ww-linkedin-profile-post" data-embed-id="${widget.id}"></div>`;
    loadScript("https://widgets.sociablekit.com/linkedin-profile-posts/widget.js");
    return;
  }
  if (widget.id && widget.provider === "elfsight") {
    root.innerHTML = `<div class="elfsight-app-${widget.id}" data-elfsight-app-lazy></div>`;
    loadScript("https://static.elfsight.com/platform/platform.js");
    return;
  }

  // Option B: hand-picked posts via LinkedIn's official embed
  const urls = (cfg.posts || []).map(toEmbedUrl).filter(Boolean);
  if (!urls.length) return renderEmpty();

  const grid = document.createElement("div");
  grid.className = "li-grid";
  urls.forEach((url) => {
    const card = document.createElement("div");
    card.className = "li-card";
    const frame = document.createElement("iframe");
    frame.src = url;
    frame.loading = "lazy";
    frame.title = "LinkedIn post";
    frame.allowFullscreen = true;
    card.appendChild(frame);
    grid.appendChild(card);
  });
  root.innerHTML = "";
  root.appendChild(grid);
})();
