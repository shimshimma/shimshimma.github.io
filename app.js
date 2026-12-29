(function () {
  // Open an inline <details> section when linked by URL hash (e.g. #why-amplify, #shimmy)
  const openHashDetails = () => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target && target.tagName === "DETAILS") {
      target.open = true;
    }
  };

  openHashDetails();
  window.addEventListener("hashchange", openHashDetails);
})();
