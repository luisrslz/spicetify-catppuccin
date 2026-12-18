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

  // Settings section with the same structure as Spotify's own
  const section = document.createElement("div");
  section.className = "x-settings-section";
  section.innerHTML = `
    <h2 class="encore-text-body-medium-bold encore-internal-color-text-base">Catppuccin</h2>
    <div class="x-settings-row" data-settings-row>
      <div class="x-settings-firstColumn">
        <label class="encore-text-body-small encore-internal-color-text-subdued" for="catppuccin-accent">Choose an accent color</label>
      </div>
      <div class="x-settings-secondColumn">
        <select class="main-dropDown-dropDown" id="catppuccin-accent">${accents.map((a) => `<option>${a}</option>`).join("")}</select>
      </div>
    </div>`;
  const select = section.querySelector("select");
  select.value = localStorage.getItem("catppuccin-accentColor") ?? "none";
  select.onchange = () => {
    localStorage.setItem("catppuccin-accentColor", select.value);
    setAccent(select.value);
  };
  setAccent(select.value);

  function insertSection(tries = 50) {
    const header = document.querySelector(".x-settings-headerContainer");
    if (header) header.after(section);
    else if (tries) setTimeout(insertSection, 100, tries - 1);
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
