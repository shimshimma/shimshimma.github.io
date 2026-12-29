(function () {
  const sheets = Array.from(document.querySelectorAll(".comic-sheet"));
  const copyBtn = document.getElementById("copyBtn");
  const mcpUrl = document.getElementById("mcpUrl");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  // Click-to-zoom lightbox on comic pages
  if (lightbox && sheets.length) {
    sheets.forEach((sheet) => {
      const img = sheet.querySelector("img");
      const frame = sheet.querySelector(".sheet-frame");
      if (!img || !frame) return;
      frame.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = sheet.dataset.label || "";
        lightbox.hidden = false;
      });
    });

    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.src = "";
    };

    lightboxClose?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.hidden && e.key === "Escape") closeLightbox();
    });
  }

  // Copy MCP Connector URL
  if (copyBtn && mcpUrl) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(mcpUrl.textContent.trim());
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy URL";
        }, 1800);
      } catch {
        copyBtn.textContent = "Select & Copy";
      }
    });
  }
})();
