# Catppuccin for Spicetify (Unofficial)

A flat, lightweight [Catppuccin](https://catppuccin.com) theme for current Spotify versions, originally based on [catppuccin/spicetify](https://github.com/catppuccin/spicetify). This project is not affiliated with or endorsed by the Catppuccin organization.

[![View on GitHub](https://img.shields.io/badge/View_on_GitHub-cba6f7?style=for-the-badge&logo=github&logoColor=cdd6f4&labelColor=1e1e2e)](https://github.com/luisrslz/spicetify-catppuccin) [![Report an issue](https://img.shields.io/badge/Report_an_issue-b4befe?style=for-the-badge&logo=github&logoColor=cdd6f4&labelColor=1e1e2e)](https://github.com/luisrslz/spicetify-catppuccin/issues/new/choose)

![Spicetify Theme Preview](assets/preview.webp)

## Features

- All four flavors: Latte, Frappé, Macchiato and Mocha
- Accent color of your choice in Spotify's settings
- Flat pages without color gradients, including lyrics and the expanded now playing view
- Themed progress bar, sticky headers and playing indicator
- Readable Latte flavor, also on photos and colored cards
- Window buttons on Windows blend into the title bar
- Plain CSS without a build step, only rules that still apply to current Spotify

## Previews

<details>
<summary>🌻 Latte</summary>
<img src="assets/catppuccin-latte.webp"/>
</details>
<details>
<summary>🪴 Frappé</summary>
<img src="assets/catppuccin-frappe.webp"/>
</details>
<details>
<summary>🌺 Macchiato</summary>
<img src="assets/catppuccin-macchiato.webp"/>
</details>
<details>
<summary>🌿 Mocha</summary>
<img src="assets/catppuccin-mocha.webp"/>
</details>

## Installation

### Marketplace

1. Install [Spicetify Marketplace](https://github.com/spicetify/marketplace).
2. Open Marketplace in Spotify, go to the themes tab and search for **Catppuccin (Unofficial)**.

### Manual

1. Install [Spicetify](https://spicetify.app/docs/getting-started).
2. Clone or download this repository and copy the `catppuccin` folder into your Spicetify `Themes` directory:

   ```sh
   # Linux / macOS
   cp -r catppuccin ~/.config/spicetify/Themes/
   ```

   ```powershell
   # Windows
   Copy-Item catppuccin "$(spicetify path userdata)\Themes\" -Recurse
   ```

3. Select the theme and a color scheme (`latte`, `frappe`, `macchiato` or `mocha`):

   ```sh
   spicetify config current_theme catppuccin color_scheme mocha
   spicetify config inject_css 1 inject_theme_js 1 replace_colors 1 overwrite_assets 1
   spicetify apply
   ```

## Accent color

Open Spotify's settings page and pick an accent color in the Catppuccin section.

## Issues and contributing

Found a bug or have an idea? [Open an issue](https://github.com/luisrslz/spicetify-catppuccin/issues/new/choose) and include your Spotify version, Spicetify version, operating system and flavor. A screenshot helps too. Pull requests are welcome.

Please report problems with this theme here and not to the Catppuccin organization.

## Development

The theme is plain CSS without a build step: edit `catppuccin/user.css` directly. `catppuccin/theme.js` adds the accent color setting.

## Credits

Colors from the [Catppuccin](https://catppuccin.com) palette. Originally based on [catppuccin/spicetify](https://github.com/catppuccin/spicetify), which also provides the color schemes and equalizer animations. It was created by [davidbgonz](https://github.com/davidbgonz) and maintained by [OlaoluwaM](https://github.com/OlaoluwaM), [ghostx31](https://github.com/ghostx31) and [OhItsTom](https://github.com/ohitstom).

## License

[MIT](LICENSE)
