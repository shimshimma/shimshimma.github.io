// Shim Shimma site interactivity.
//
// TO ADD YOUR YOUTUBE WALKTHROUGH VIDEO:
// Paste the 11-character YouTube video ID between the quotes below, e.g.:
//   const YOUTUBE_VIDEO_ID = "dQw4w9WgXcQ";
// The placeholder automatically upgrades to a click-to-load embed.
const YOUTUBE_VIDEO_ID = "";
const YOUTUBE_VIDEO_TITLE = "Shim Shimma: drop a whole server into your AI chat";

(function initTheme() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  const syncLabel = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "Light" : "Dark";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  };

  syncLabel();
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("shimshimma-docs-theme", next);
    } catch {
      // Ignore restricted storage contexts.
    }
    syncLabel();
  });
})();

(function initYouTubeSlot() {
  const stage = document.getElementById("video-stage");
  const placeholder = document.getElementById("video-placeholder");
  if (!stage || !placeholder) return;

  const cleanId = YOUTUBE_VIDEO_ID.trim();
  if (!/^[a-zA-Z0-9_-]{11}$/.test(cleanId)) return;

  const note = placeholder.querySelector(".video-note");
  const playBtn = placeholder.querySelector(".video-play-btn");
  if (note) {
    note.textContent = "Click play to watch the walkthrough on YouTube.";
  }
  if (!playBtn) return;

  playBtn.removeAttribute("aria-disabled");
  playBtn.setAttribute("aria-label", `Play video: ${YOUTUBE_VIDEO_TITLE}`);
  playBtn.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${cleanId}?autoplay=1&rel=0`;
    iframe.title = YOUTUBE_VIDEO_TITLE;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    stage.replaceChildren(iframe);
  });
})();

(function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      if (!value) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copied";
      } catch {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        btn.textContent = "Copied";
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    });
  });
})();
