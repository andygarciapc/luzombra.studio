/* =======================================
   Luzombra Studio - Main JavaScript
   Header state, mobile nav, scroll reveal,
   decorative video handling, devlog helpers
   ======================================= */

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header background on scroll ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 60);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("active"));
  }

  /* ---------- Decorative background videos ---------- */
  // These are ambience only: block picture-in-picture / pop-out and honour reduced motion.
  document.querySelectorAll(".hero-video").forEach((video) => {
    video.disablePictureInPicture = true;
    video.addEventListener("contextmenu", (e) => e.preventDefault());
    video.addEventListener("enterpictureinpicture", () => {
      if (document.pictureInPictureElement === video) document.exitPictureInPicture().catch(() => {});
    });
    if (reduceMotion) {
      video.removeAttribute("autoplay");
      video.pause();
    }
  });

  /* ---------- Devlog tag filter ---------- */
  const chips = document.querySelectorAll(".tag-chip");
  const cards = document.querySelectorAll("#post-grid .post-card");
  const emptyMsg = document.querySelector(".empty-filter");
  if (chips.length && cards.length) {
    const applyFilter = (tag) => {
      let shown = 0;
      cards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ");
        const match = !tag || tags.includes(tag);
        card.hidden = !match;
        if (match) { shown++; card.classList.add("active"); }
      });
      chips.forEach((c) => {
        const on = c.dataset.tag === tag;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      if (emptyMsg) emptyMsg.hidden = shown > 0;
      const url = new URL(window.location);
      tag ? url.searchParams.set("tag", tag) : url.searchParams.delete("tag");
      history.replaceState(null, "", url);
    };
    chips.forEach((c) => c.addEventListener("click", () => applyFilter(c.dataset.tag)));
    const initial = new URLSearchParams(window.location.search).get("tag");
    if (initial) applyFilter(initial);
  }
});
