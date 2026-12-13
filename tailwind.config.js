// Kavárna Štraser – konfigurace Tailwind CSS
// Stejný soubor používá prohlížeč (Tailwind CDN) i rozšíření Tailwind CSS IntelliSense ve VS Code.

const config = {
  content: ["./index.html", "./script.js"],
  theme: {
    // Body zlomu ve správném pořadí (od nejmenšího), aby se třídy správně přepisovaly
    screens: {
      xs: "400px", // hlavička: celý text tlačítka Rezervovat
      galerie: "480px", // galerie ve 2 sloupcích
      "slider-2": "520px", // slider ukazuje 2 karty
      sm: "640px",
      md: "768px",
      "slider-3": "950px", // slider ukazuje 3 karty
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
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
      fontSize: {
        mini: "13px", // tlačítko v hlavičce
        nav: "15px", // navigace, malá tlačítka, pole formuláře
        hero: "clamp(52px, 8vw, 104px)", // H1 v úvodu
        cta: "clamp(44px, 8vw, 104px)", // nadpis tmavé sekce
      },
      lineHeight: {
        hero: "0.92",
        cta: "0.95",
        nadpis: "1.05",
      },
      letterSpacing: {
        eyebrow: "0.2em", // malé nadpisky verzálkami
        display: "-0.03em", // velké nadpisy
      },
      spacing: {
        0.75: "3px", // čáry ikony menu, okraj kolem fotky
        1.875: "7.5px", // posun čar při změně na křížek
        4.5: "18px", // výška ikony menu
        6.5: "26px", // šířka ikony menu
        karta: "25px", // mezera mezi kartami slideru, výřez karty
        foto: "150px", // kulatá fotka v kartě
      },
      minHeight: {
        "screen-90": "90vh",
      },
      maxWidth: {
        container: "1120px", // šířka obsahu
      },
      borderRadius: {
        card: "25px", // karty a velké bloky
        tile: "15px", // fotky v galerii
      },
      boxShadow: {
        tlacitko: "0 6px 16px rgba(31, 22, 16, 0.2)",
        "tlacitko-tmave": "0 6px 16px rgba(0, 0, 0, 0.3)",
        foto: "0 20px 40px rgba(31, 22, 16, 0.18)",
        stitek: "0 10px 30px rgba(31, 22, 16, 0.15)",
        formular: "0 20px 40px rgba(0, 0, 0, 0.35)",
      },
      aspectRatio: {
        foto: "4 / 3",
        portret: "4 / 5",
      },
      gridTemplateColumns: {
        hlavicka: "auto 1fr auto",
        uvod: "1.15fr 1fr",
        paticka: "1fr auto 1fr",
      },
      flexBasis: {
        "slide-2": "calc((100% - 25px) / 2)",
        "slide-3": "calc((100% - 50px) / 3)",
      },
      backgroundImage: {
        // výřez vpravo dole v horním bloku karty nabídky
        vyrez: "radial-gradient(circle at 0 100%, transparent 24.5px, #8a6a50 25px)",
      },
      content: {
        prazdny: "''",
      },
      outlineWidth: {
        3: "3px",
      },
      sepia: {
        35: ".35",
      },
      zIndex: {
        60: "60",
      },
    },
  },
  plugins: [
    function ({ addUtilities, addVariant }) {
      // skrytý posuvník u slideru
      addUtilities({
        ".scrollbar-none": { "scrollbar-width": "none" },
        ".scrollbar-none::-webkit-scrollbar": { display: "none" },
      });
      // focus rámeček pro všechny odkazy a tlačítka uvnitř prvku
      addVariant("focus-odkazy", "& :is(a, button):focus-visible");
    },
  ],
};

// Prohlížeč: předá nastavení Tailwind CDN. VS Code (IntelliSense): exportuje ho jako modul.
if (typeof module !== "undefined") {
  module.exports = config;
} else {
  tailwind.config = config;
}
