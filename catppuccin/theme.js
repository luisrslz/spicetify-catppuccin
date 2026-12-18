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

  // Copy Spotify's language section, because class names differ between platforms
  function createSection(original) {
    const section = original.cloneNode(true);
    const label = section.querySelector("label");
    const select = section.querySelector("select");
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
    return section;
  }

  let section;
  function insertSection(tries = 50) {
    const language = document.getElementById("desktop.settings.selectLanguage")?.closest("[data-settings-row]").parentElement;
    if (language) {
      section ??= createSection(language);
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
