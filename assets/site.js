(() => {
  const data = window.BUSINESS;
  if (!data) return;

  document.querySelectorAll("[data-business-name]").forEach((el) => { el.textContent = data.name; });
  document.querySelectorAll("[data-business-full]").forEach((el) => { el.textContent = data.legalName; });
  document.querySelectorAll("[data-business-location]").forEach((el) => { el.textContent = data.location; });
  document.querySelectorAll("[data-business-address]").forEach((el) => { el.textContent = data.address; });
  document.querySelectorAll("[data-business-phone]").forEach((el) => {
    el.textContent = data.phoneDisplay;
    el.setAttribute("href", data.phoneHref);
  });
  document.querySelectorAll("[data-facebook]").forEach((el) => { el.setAttribute("href", data.facebook); });
  document.querySelectorAll("[data-source-site]").forEach((el) => { el.setAttribute("href", data.sourceWebsite); });
  document.querySelectorAll("[data-map]").forEach((el) => { el.setAttribute("href", data.mapUrl); });
  document.querySelectorAll("[data-image]").forEach((el) => {
    const key = el.getAttribute("data-image");
    if (data.images[key]) el.setAttribute("src", data.images[key]);
  });

  const services = document.querySelector("#servicesGrid");
  data.services.forEach((service, index) => {
    const card = document.createElement("article");
    card.className = "service-card reveal";
    card.innerHTML = `
      <div class="service-mark" aria-hidden="true"></div>
      <div class="service-number">0${index + 1}</div>
      <h3>${service.name}</h3>
      <p>${service.detail}</p>
      <span class="service-arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </span>`;
    services.appendChild(card);
  });

  const nav = document.querySelector(".nav-shell");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 18);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const menuButton = document.querySelector("#menuButton");
  const mobileMenu = document.querySelector("#mobileMenu");
  menuButton?.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  mobileMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));

  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
      const parent = img.parentElement;
      if (!parent.querySelector(".gallery-placeholder")) {
        const fallback = document.createElement("div");
        fallback.className = "gallery-placeholder";
        fallback.innerHTML = `<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 19h16V5H4v14Z"/><path d="m4 15 4-4 4 4 3-3 5 5"/><circle cx="9" cy="8.5" r="1.5"/></svg><strong>Approved clinic photo placeholder</strong><p>Replace with a production-ready image if the source asset is unavailable.</p></div>`;
        parent.prepend(fallback);
      }
    });
  });
})();
