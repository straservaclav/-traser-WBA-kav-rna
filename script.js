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
});