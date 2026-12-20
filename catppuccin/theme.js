(function catppuccin() {
  const { Platform, Config } = window.Spicetify ?? {};
  if (!Platform?.History || !Config) return setTimeout(catppuccin, 100);

  const accents = ["none", "rosewater", "flamingo", "pink", "maroon", "red", "peach", "yellow", "green", "teal", "sapphire", "blue", "sky", "mauve", "lavender"];
  const assets = document.querySelector("script.marketplaceScript")
    ? "https://cdn.jsdelivr.net/gh/luisrslz/spicetify-catppuccin@main/catppuccin/assets/"
    : "";
  const style = document.documentElement.style;

  function setAccent(accent) {
    for (const property of ["--spice-text", "--spice-button-active"]) {
      if (accent === "none") style.removeProperty(property);
      else style.setProperty(property, `var(--spice-${accent})`);
    }
    const gif = `${Config.color_scheme || "frappe"}/equalizer-animated-${accent === "none" ? "text" : accent}.gif`;
    style.setProperty("--spice-equalizer", `url("${assets}${gif}")`);
  }

  const storageKey = "catppuccin-accentColor";
  setAccent(localStorage.getItem(storageKey) ?? "none");

  function setGradients(enabled) {
    style.setProperty("--ctp-gradient", enabled ? "color-mix(in srgb, var(--spice-text) 25%, var(--spice-main))" : "");
  }

  const gradientsKey = "catppuccin-gradients";
  setGradients(localStorage.getItem(gradientsKey) !== "false");

  // Crying cats shoot out of the card when it is closed
  function cryingCats({ left, top, width }) {
    for (let i = 0; i < 24; i++) {
      const cat = document.createElement("span");
      cat.className = "ctp-cat";
      cat.textContent = "😿";
      cat.style.left = `${left + width / 2}px`;
      cat.style.top = `${top + 16}px`;
      document.body.append(cat);

      const timing = { duration: 2400, delay: i * 45, fill: "backwards" };
      const height = 250 + Math.random() * 350;
      cat.animate({ translate: ["-50%", `${(Math.random() - 0.5) * 1000}px`] }, timing);
      cat.animate({ scale: [0, 1] }, { ...timing, duration: 300 });
      cat.animate([
        { transform: "none", easing: "ease-out" },
        { transform: `translateY(-${height}px)`, offset: 0.4, easing: "ease-in" },
        { transform: `translateY(100vh) rotate(${(Math.random() - 0.5) * 720}deg)` },
      ], timing).onfinish = () => cat.remove();
    }
  }

  // Ask for a star once, a week after the first start
  const starKey = "catppuccin-firstStart";
  const firstStart = localStorage.getItem(starKey) ?? Date.now();
  localStorage.setItem(starKey, firstStart);
  if (firstStart !== "asked" && Date.now() - firstStart > 7 * 24 * 60 * 60 * 1000) {
    const card = document.createElement("div");
    card.className = "ctp-star-card";
    card.innerHTML = `
      <button aria-label="Close">✕</button>
      <strong>Hey, glad you're still here 👋</strong>
      <p>Enjoying this theme?<br>A star helps others find it too! :)</p>
      <a href="https://github.com/luisrslz/spicetify-catppuccin" target="_blank">★ Star on GitHub</a>`;
    card.onclick = ({ target }) => {
      if (!target.closest("a, button")) return;
      localStorage.setItem(starKey, "asked");
      if (target.closest("button")) {
        cryingCats(card.getBoundingClientRect());
        Spicetify.showNotification("No worries, I won't ask again!", false, 4000);
      }
      card.remove();
    };
    document.body.append(card);
  }

  // Copy Spotify's language section and a toggle, because class names differ between platforms
  function createSection(original, toggleRow) {
    const section = original.cloneNode(true);
    const label = section.querySelector("label");
    const select = section.querySelector("select");
    // Newer settings pages have more rows in this section and a hint next to the label
    section.querySelectorAll("[data-settings-row]").forEach((row) => row.contains(select) || row.remove());
    label.parentElement.replaceChildren(label);
    section.querySelector("h2").textContent = "Catppuccin";
    label.textContent = "Choose an accent color";
    label.removeAttribute("id");
    label.htmlFor = select.id = "catppuccin-accent";
    select.removeAttribute("aria-labelledby");
    select.replaceChildren(...accents.map((accent) => new Option(accent)));
    select.value = localStorage.getItem(storageKey) ?? "none";
    select.onchange = () => {
      localStorage.setItem(storageKey, select.value);
      setAccent(select.value);
    };

    const row = toggleRow.cloneNode(true);
    const toggleLabel = row.querySelector("label");
    const toggle = row.querySelector("input");
    toggleLabel.parentElement.replaceChildren(toggleLabel);
    toggleLabel.textContent = "Enable gradients";
    toggleLabel.removeAttribute("id");
    toggleLabel.htmlFor = toggle.id = "catppuccin-gradients";
    toggle.removeAttribute("aria-labelledby");
    toggle.disabled = false;
    toggle.checked = localStorage.getItem(gradientsKey) !== "false";
    toggle.onchange = () => {
      localStorage.setItem(gradientsKey, toggle.checked);
      setGradients(toggle.checked);
    };
    select.closest("[data-settings-row]").after(row);
    return section;
  }

  let section;
  function insertSection(tries = 50) {
    const language = document.getElementById("desktop.settings.selectLanguage")?.closest("[data-settings-row]").parentElement;
    const toggleRow = document.querySelector("[data-settings-row]:has([type='checkbox'])");
    if (language && toggleRow) {
      section ??= createSection(language, toggleRow);
      document.querySelector("[data-settings-row]").parentElement.before(section);
    } else if (tries) setTimeout(insertSection, 100, tries - 1);
  }
  const onPage = ({ pathname }) => pathname === "/preferences" && insertSection();
  onPage(Platform.History.location);
  Platform.History.listen(onPage);

  // The window button backdrop lags behind the window while resizing, so hide it meanwhile
  let resizing;
  addEventListener("resize", () => {
    document.body.classList.add("ctp-resizing");
    clearTimeout(resizing);
    resizing = setTimeout(() => document.body.classList.remove("ctp-resizing"), 200);
  });
})();
