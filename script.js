tailwind.config = {
  theme: {
    extend: {
      colors: {
        black: "#1f1610", // espresso – tmavé plochy, nadpisy, primární tlačítko
        white: "#fdfaf6", // smetanová bílá – karty, text na tmavém pozadí
        page: "#efe8df", // pozadí stránky
        bar: "#e5d9ca", // hlavička
        side: "#d7c6b2", // postranní menu
        "side-hover": "#cab59f", // najetí v postranním menu
        accent: "#8a6a50", // latte – karty nabídky, tlačítka, ikony, focus
        "accent-dark": "#5a4232", // najetí na latte prvky
        mid: "#6e5545", // malé nadpisky (eyebrow)
        body: "#35281f", // běžný text
        muted: "#6f6157", // popisky a doplňkový text
        line: "#d9cbbb", // jemné rámečky
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Arial", "Helvetica", "sans-serif"],
        display: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', "Arial", "sans-serif"],
      },
      maxWidth: {
        container: "1120px", // šířka obsahu
      },
      borderRadius: {
        card: "25px", // karty a velké bloky
        tile: "15px", // fotky v galerii
      },
    },
  },
};

/* Zbytek kódu pracuje s prvky stránky, proto běží až po jejím načtení. */
document.addEventListener("DOMContentLoaded", () => {
  /* ===== 1) Postranní menu (hamburger) ===== */
  const hamburger = document.getElementById("hamburger");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("backdrop");

  const isMenuOpen = () => hamburger.getAttribute("aria-expanded") === "true";

  function setMenu(open, { returnFocus = false } = {}) {
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Zavřít menu" : "Otevřít menu");
    sidebar.classList.toggle("-translate-x-full", !open);
    sidebar.inert = !open; // zavřené menu není dostupné klávesnicí ani čtečkou
    backdrop.classList.toggle("opacity-0", !open);
    backdrop.classList.toggle("pointer-events-none", !open);

    if (open) sidebar.querySelector("a").focus(); // focus na první odkaz v menu
    if (!open && returnFocus) hamburger.focus(); // po zavření zpět na tlačítko
  }

  hamburger.addEventListener("click", () => setMenu(!isMenuOpen()));
  backdrop.addEventListener("click", () => setMenu(false, { returnFocus: true }));
  sidebar.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen()) setMenu(false, { returnFocus: true });
  });
});