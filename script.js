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

  /* ===== 2) Slider nabídky ===== */
  // Uživatelé s nastaveným „omezit pohyb“ dostanou posun bez animace
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollBehavior = reduceMotion ? "auto" : "smooth";

  const track = document.getElementById("slider-track");
  const cards = Array.from(track.children);
  const dotsWrap = document.getElementById("slider-dots");

  const step = () => Math.max(1, cards[1].offsetLeft - cards[0].offsetLeft); // šířka karty + mezera
  const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
  const pageCount = () => Math.max(1, cards.length - perView() + 1);
  const scrolledIndex = () => Math.min(Math.round(track.scrollLeft / step()), pageCount() - 1);
  let index = 0; // cílová pozice (i během plynulého posunu)

  function goTo(i) {
    const count = pageCount();
    index = (i + count) % count; // na konci skočí zpět na začátek
    track.scrollTo({ left: index * step(), behavior: scrollBehavior });
    updateDots();
  }

  // Tečka = tlačítko 24 px vysoké (dostatečná plocha pro prst), uvnitř malá značka
  function renderDots() {
    dotsWrap.innerHTML = "";
    for (let i = 0; i < pageCount(); i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "flex h-6 min-w-[24px] items-center justify-center rounded-full px-1";
      dot.setAttribute("aria-label", `Zobrazit položku ${i + 1}`);
      dot.innerHTML = '<span class="block h-2 w-2 rounded-full bg-accent transition-all duration-300"></span>';
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    }
    updateDots();
  }

  function updateDots() {
    Array.from(dotsWrap.children).forEach((dot, i) => {
      const isActive = i === index;
      const mark = dot.firstElementChild;
      mark.classList.toggle("bg-accent-dark", isActive);
      mark.classList.toggle("w-6", isActive);
      mark.classList.toggle("bg-accent", !isActive);
      mark.classList.toggle("w-2", !isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  document.getElementById("slider-prev").addEventListener("click", () => goTo(index - 1));
  document.getElementById("slider-next").addEventListener("click", () => goTo(index + 1));

  // po dojetí posunu (i ručním tažením / swipem) srovnáme pozici a tečky
  let scrollTimer;
  track.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      index = scrolledIndex();
      updateDots();
    }, 120);
  });

  let lastPages = 0;
  function onResize() {
    index = scrolledIndex();
    if (pageCount() !== lastPages) {
      lastPages = pageCount();
      renderDots();
    } else {
      updateDots();
    }
  }
  // Šířka karet se mění po načtení stylů Tailwindu i při změně velikosti okna,
  // proto tečky přepočítáme pokaždé, když se karta změní (poprvé hned po vykreslení).
  new ResizeObserver(onResize).observe(cards[0]);

  /* ===== 3) Podrobnosti v kartách (rozbalení obsahu) ===== */
  document.querySelectorAll("[data-detail]").forEach((button) => {
    button.addEventListener("click", () => {
      const box = document.getElementById(button.getAttribute("aria-controls"));
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      button.textContent = isOpen ? "Podrobnosti" : "Skrýt";
      box.classList.toggle("hidden", isOpen);
      box.classList.toggle("flex", !isOpen);
    });
  });

  /* ===== 4) Odběr novinek =====
     Pouze frontend: e–mail se jen zkontroluje a nikam se neodesílá. */
  const form = document.getElementById("newsletter");
  const email = document.getElementById("newsletter-email");
  const message = document.getElementById("newsletter-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = email.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    email.setAttribute("aria-invalid", String(!isValid));
    message.classList.add("font-semibold", "text-black");
    message.classList.remove("text-muted");

    if (!isValid) {
      message.textContent = "Zadejte prosím platný e–mail, třeba jana@email.cz.";
      email.focus();
      return;
    }

    message.textContent = `Děkujeme! Novinky budeme posílat na ${value}.`;
    form.reset();
  });

  email.addEventListener("input", () => email.removeAttribute("aria-invalid"));
});