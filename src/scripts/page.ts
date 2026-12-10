// Page behaviour: mobile menu, header line on scroll, examination switcher, sticky contact bar, messenger choosers.
// Everything works as plain content without this script.
const mqDesktop = window.matchMedia("(min-width: 1024px)");

/* Mobile menu */
const burger = document.querySelector<HTMLButtonElement>("[data-burger]");
const navPanel = document.querySelector<HTMLElement>("[data-nav]");
const setMenu = (open: boolean) => {
  if (!burger || !navPanel) return;
  burger.setAttribute("aria-expanded", String(open));
  document.documentElement.classList.toggle("menu-open", open);
  if (open) navPanel.querySelector<HTMLElement>("a")?.focus();
};
burger?.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
navPanel?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (burger?.getAttribute("aria-expanded") === "true") { setMenu(false); burger.focus(); }
  document.querySelectorAll<HTMLDetailsElement>("details.msg[open]").forEach((d) => {
    d.open = false;
    d.querySelector("summary")?.focus();
  });
});
mqDesktop.addEventListener("change", () => setMenu(false));

/* Messenger choosers: one open at a time, close on outside click */
document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  document.querySelectorAll<HTMLDetailsElement>("details.msg[open]").forEach((d) => {
    if (!d.contains(target)) d.open = false;
  });
});

/* Header line after the first scroll, sticky bar after the hero */
const header = document.querySelector<HTMLElement>("[data-header]");
const hero = document.querySelector<HTMLElement>("[data-hero]");
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const contacts = document.getElementById("kontakty");
if ("IntersectionObserver" in window && hero) {
  let heroVisible = true;
  let contactsVisible = false;
  const sync = () => {
    bar?.classList.toggle("is-shown", !heroVisible && !contactsVisible);
  };
  new IntersectionObserver(([e]) => {
    header?.classList.toggle("is-scrolled", e.boundingClientRect.top < -8);
    heroVisible = e.isIntersecting;
    sync();
  }, { threshold: [0, 0.98] }).observe(hero);
  if (contacts) {
    new IntersectionObserver(([e]) => { contactsVisible = e.isIntersecting; sync(); }, { threshold: 0.15 }).observe(contacts);
  }
  window.addEventListener("scroll", () => header?.classList.toggle("is-scrolled", window.scrollY > 8), { passive: true });
}

/* Examination switcher: one item open; on desktop it is a column of names + one answer field */
const dx = document.querySelector<HTMLElement>("[data-dx]");
if (dx) {
  const triggers = Array.from(dx.querySelectorAll<HTMLButtonElement>("[data-dx-trigger]"));
  const panelOf = (t: HTMLButtonElement) => document.getElementById(t.getAttribute("aria-controls") || "");
  const open = (t: HTMLButtonElement | null) => {
    triggers.forEach((x) => {
      const on = x === t;
      x.setAttribute("aria-expanded", String(on));
      const p = panelOf(x);
      if (p) p.hidden = !on;
    });
  };
  open(triggers[0] ?? null);
  dx.classList.add("is-ready");
  triggers.forEach((t, i) => {
    t.addEventListener("click", () => {
      const isOpen = t.getAttribute("aria-expanded") === "true";
      if (isOpen && !mqDesktop.matches) { open(null); return; }
      open(t);
    });
    t.addEventListener("keydown", (e) => {
      if (!mqDesktop.matches) return;
      const next = e.key === "ArrowDown" ? i + 1 : e.key === "ArrowUp" ? i - 1 : -1;
      if (next < 0 || next >= triggers.length) return;
      e.preventDefault();
      triggers[next].focus();
      open(triggers[next]);
    });
  });
  mqDesktop.addEventListener("change", () => {
    if (mqDesktop.matches && !triggers.some((t) => t.getAttribute("aria-expanded") === "true")) open(triggers[0]);
  });
}
