---
name: Crowdin Docs
description: The reference and how-to layer of the Crowdin app, built on the Raven design system.
colors:
  graphite: "#262626"
  graphite-text: "#262626DE"
  graphite-muted: "#262626AB"
  control-border: "#26262633"
  hairline: "#2626261A"
  code-wash: "#26262614"
  hover-wash: "#2626260D"
  page-white: "#FFFFFF"
  panel-gray: "#FAFAFA"
  well-gray: "#EEEEEE"
  active-wash: "#2626261A"
  highlight-lavender: "#E3D6FF"
  indigo-ink: "#372C8F"
  indigo-mist: "#F3F2FB"
  forest-ink: "#166534"
  mint-mist: "#F0FDF4"
  umber-ink: "#653208"
  apricot-mist: "#FFF1E5"
  brick-ink: "#9B2A1D"
  rose-mist: "#FBEEEC"
typography:
  display:
    fontFamily: "Manrope Variable, Manrope, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 600
    lineHeight: "64px"
    letterSpacing: "-0.5px"
  headline:
    fontFamily: "Manrope Variable, Manrope, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: "40px"
    letterSpacing: "-0.3px"
  title:
    fontFamily: "Manrope Variable, Manrope, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: "32px"
    letterSpacing: "-0.2px"
  title-sm:
    fontFamily: "Manrope Variable, Manrope, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: "28px"
  body:
    fontFamily: "Inter Variable, Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'cv11', 'ss01'"
  body-ui:
    fontFamily: "Inter Variable, Inter, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "Inter Variable, Inter, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "22px"
    letterSpacing: "0.25px"
  badge:
    fontFamily: "Inter Variable, Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0.5px"
  code:
    fontFamily: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: "20px"
rounded:
  sm: "0.25rem"
  default: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "2rem"
  pill: "50rem"
spacing:
  "1": "4px"
  "1_5": "6px"
  "2": "8px"
  "2_5": "10px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
components:
  button-primary:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.page-white}"
    typography: "{typography.label}"
    rounded: "{rounded.default}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "#262626CC"
    textColor: "{colors.page-white}"
  button-outlined:
    textColor: "{colors.graphite-text}"
    typography: "{typography.label}"
    rounded: "{rounded.default}"
    padding: "0 16px"
    height: "40px"
  button-outlined-hover:
    backgroundColor: "{colors.hover-wash}"
    textColor: "{colors.graphite}"
  button-sm:
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "32px"
  select-ghost:
    textColor: "{colors.graphite-muted}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.default}"
    padding: "0 28px 0 30px"
    height: "32px"
  select-ghost-hover:
    backgroundColor: "{colors.hover-wash}"
    textColor: "{colors.graphite}"
  input:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.graphite}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.default}"
    padding: "8px 12px"
    height: "40px"
  search-hero:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.graphite-muted}"
    rounded: "{rounded.default}"
    padding: "0 16px"
    height: "48px"
  nav-item:
    textColor: "{colors.graphite-text}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.default}"
    padding: "6px 12px"
  nav-item-hover:
    backgroundColor: "{colors.hover-wash}"
    textColor: "{colors.graphite}"
  nav-item-current:
    backgroundColor: "{colors.active-wash}"
    textColor: "{colors.graphite}"
  badge:
    backgroundColor: "{colors.code-wash}"
    textColor: "{colors.graphite}"
    typography: "{typography.badge}"
    rounded: "{rounded.default}"
    padding: "4px 8px"
  callout-note:
    backgroundColor: "{colors.indigo-mist}"
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.default}"
    padding: "16px"
  callout-tip:
    backgroundColor: "{colors.mint-mist}"
    textColor: "{colors.forest-ink}"
    rounded: "{rounded.default}"
    padding: "16px"
  callout-caution:
    backgroundColor: "{colors.apricot-mist}"
    textColor: "{colors.umber-ink}"
    rounded: "{rounded.default}"
    padding: "16px"
  callout-danger:
    backgroundColor: "{colors.rose-mist}"
    textColor: "{colors.brick-ink}"
    rounded: "{rounded.default}"
    padding: "16px"
  card:
    backgroundColor: "{colors.page-white}"
    rounded: "{rounded.md}"
    padding: "24px"
  link-card:
    backgroundColor: "{colors.page-white}"
    rounded: "{rounded.md}"
    padding: "16px 20px"
  link-card-hover:
    backgroundColor: "{colors.panel-gray}"
  code-block:
    backgroundColor: "{colors.panel-gray}"
    textColor: "{colors.graphite}"
    typography: "{typography.code}"
    rounded: "{rounded.default}"
  inline-code:
    backgroundColor: "{colors.code-wash}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.sm}"
---

# Design System: Crowdin Docs

## 1. Overview

**Creative North Star: "The Reference Desk"**

The docs are the quiet desk inside the Crowdin app where an expert answers one precise question and sends you back to work. People arrive mid-task, from a link in the app, a search result or the in-app help iframe, so the page must feel like the same product they just left: the same Raven tokens, the same Inter and Manrope, the same monochrome controls, the same gray "you are here". The interface steps back. Article text, screenshots, tables and code get the contrast and the space; the header, sidebar and table of contents recede into hairlines and muted text.

The system is the Raven design system, not a docs theme. Every color, size, radius, shadow and z-index is a `--crowdin-*` token, vendored from Raven into `src/style/raven/`. Starlight's own variables (`--sl-*`) are mapped onto those tokens once in `src/style/global.css`; because Raven switches its tokens on `data-theme`, the same mapping serves light and dark. Density is a product's density, not a magazine's: a fixed type scale, a 45rem reading column, 8px radii, 1px hairlines.

What it rejects, in PRODUCT.md's words: the "default Starlight / Docusaurus template look", "marketing landing-page tropes: gradients, aurora / northern-lights blobs, glassmorphism, decorative glow effects", and "the legacy Material-green Crowdin palette (#43A047 accent, blue-tinted grays)".

**Key Characteristics:**
- Monochrome by default: Raven's primary is graphite in light and near-white in dark.
- Color only for meaning: status callouts and badges. The current location is gray, as it is in the app.
- Flat surfaces separated by hairlines and tonal steps; shadows only on things that float.
- Manrope 600 for headings, Inter for everything you read or click.
- A fixed product type scale, no fluid headings in articles.
- Light and dark each meet WCAG 2.1 AA on their own.
- State changes take 0.15s on `cubic-bezier(0.25, 1, 0.5, 1)`, and every animation has a reduced-motion fallback.

## 2. Colors: The Graphite Palette

One ink, its alpha steps, and four status pairs; everything else is white and near-white.

The values below are the light theme. Raven flips each token for dark mode on `:root[data-theme='dark']`:

| Role | Light | Dark |
|---|---|---|
| Graphite (primary, titles) | `#262626` | `#F4F4F4` |
| Graphite text (body, 87%) | `rgba(38,38,38,.87)` | `rgba(244,244,244,.87)` |
| Graphite muted | `rgba(38,38,38,.67)` | `rgba(244,244,244,.54)` |
| Hairline | `rgba(38,38,38,.10)` | `rgba(244,244,244,.10)` |
| Page white (`--crowdin-body-bg`) | `#FFFFFF` | `#1C1C1C` |
| Panel gray (`--crowdin-level-1-bg`) | `#FAFAFA` | `#181818` |
| Floating surface (`--crowdin-level-3-bg`) | `#FFFFFF` | `#262626` |
| Hover wash (`--crowdin-btn-hover-bg`) | `rgba(38,38,38,.05)` | `rgba(244,244,244,.05)` |
| Active wash (`--crowdin-btn-active-bg`) | `rgba(38,38,38,.10)` | `rgba(244,244,244,.10)` |
| Highlight lavender | `#E3D6FF` | `#403C62` |
| Indigo ink / mist (note) | `#372C8F` on `#F3F2FB` | `#BEB5FF` on `#403C62` |
| Forest ink / mint mist (tip) | `#166534` on `#F0FDF4` | `#81C784` on `#0E3A1F` |
| Umber ink / apricot mist (caution) | `#653208` on `#FFF1E5` | `#FFC66D` on `#653208` |
| Brick ink / rose mist (danger) | `#9B2A1D` on `#FBEEEC` | `#FF8A80` on `#58151C` |

### Primary
- **Graphite** (`#262626`, `--crowdin-primary`): titles, the primary button fill, the focus ring, the selected tab's underline, the text you emphasize with `strong`. In dark mode it becomes near-white `#F4F4F4`; it is never a hue.

### Neutral
- **Graphite Text** (`#262626DE`, `--crowdin-body-color`): article body and sidebar links; 10.05:1 on white, 11.96:1 in dark.
- **Graphite Muted** (`#262626AB`, `--crowdin-text-muted`): secondary text such as descriptions, the table of contents, page meta, footer links, list markers and carets; 5.10:1 on white. Inside articles, authors apply it with `class="text-muted"`, never with Tailwind's fixed gray steps.
- **Control Border** (`#26262633`, `--crowdin-gray-02` / `--crowdin-btn-border`): outlines of buttons and inputs; 30% on hover.
- **Hairline** (`#2626261A`, `--crowdin-border-color`): the header's edge, table borders, card borders, the tab list and the nested-sidebar guide.
- **Code Wash** (`#26262614`, `--crowdin-gray-008`): inline code, default badges, the 'dev portal' and 'enterprise' labels on search results, the example resource the API reference's introduction highlights and the project type after its title.
- **Hover Wash** (`#2626260D`, `--crowdin-btn-hover-bg`): hover on sidebar items, the API reference menu, header controls and ghost buttons. Rows that never show a current item (search results, tabs) keep the app's list hover, `--crowdin-item-hover-bg`, which is 8% in dark.
- **Active Wash** (`#2626261A`, `--crowdin-btn-active-bg`): "you are here". The current sidebar page, the current portal in the header, the selected operation in the API reference, the "More" and mobile menu buttons while open, and the keyboard-focused search result. It is the fill of the app's active ghost button, twice Hover Wash in both themes.
- **Page White** (`#FFFFFF`, `--crowdin-body-bg`): the page, the header and cards.
- **Panel Gray** (`#FAFAFA`, `--crowdin-level-1-bg`): table headers, code frames, blockquotes, help banners and card hover.
- **Well Gray** (`#EEEEEE`, `--crowdin-level-0-bg`): the tab bar and title bar of code frames.

### Tertiary: state and status
- **Highlight Lavender** (`#E3D6FF`, `--crowdin-accent`): highlighted text (text selection and search matches, `mark`, in the docs and in the API reference) and the Tip badge.
- **Indigo, Forest, Umber and Brick inks on their mists**: the note, tip, caution and danger callouts and badges. The ink is the readable text on the tint.

### Named Rules
**The Graphite Voice Rule.** The only accent is the ink itself. Hierarchy comes from weight, size and spacing, never from coloring a heading or a link.

**The Status-Only Hue Rule.** Indigo, green, amber and red appear only where they carry meaning: callouts, badges, the error message of a form. Never as decoration, never as a large fill and never to brighten a page.

**The Strong Token Rule.** Text on a status tint uses the strong token of its family (`--docs-info-accent`, `--docs-success-accent`, `--docs-warning-accent`, `--docs-danger-accent`). Raven's `--crowdin-warning-color` and `--crowdin-danger-color` fail AA on their own tints in the light theme (2.65:1 and 3.48:1); they may color an icon or a border, never text.

**The Gray Location Rule.** The current place is marked the way the app marks it: Active Wash, Graphite and weight, never a tint. Hover is Hover Wash, half as strong, so a hovered row never passes for the current one. Lavender marks highlighted text, the Tip badge and the homepage's "Popular:" badges, never a row. If two items look current in the same navigation level, one of them is wrong.

## 3. Typography

**Display Font:** Manrope Variable (with Manrope, sans-serif)
**Body Font:** Inter Variable (with Inter, sans-serif), features `cv11` and `ss01`
**Label/Mono Font:** the system monospace stack (SFMono-Regular, Menlo, Monaco, Consolas, monospace)

**Character:** The Crowdin app's own pairing: Manrope's open, slightly rounded geometry for titles, set at 600, against Inter's neutral texture for everything read or clicked. The contrast is in role and weight, not decoration. On Chinese pages (`:root:lang(zh)`) both families fall back to Raven's CJK stack for the glyphs they lack.

### Hierarchy
- **Display** (600, 3.5rem / 64px, -0.5px; 2.5rem / 48px below 50rem): the homepage hero heading only.
- **Headline** (600, 2rem / 40px, -0.3px): the page title (`h1`). Raven heading-3. No rule runs under it: the article starts 24px below.
- **Title** (600, 1.5rem / 32px, -0.2px): article `h2`, with 48px above it. `h3` is 1.25rem / 28px and `h4` is 1.125rem / 24px (Raven heading-5 and heading-6); `h5` and `h6` drop to Inter at 1rem / 24px.
- **Body** (400, 1rem, line-height 1.625): article prose in a 45rem column (about 75 characters), `text-wrap: pretty`. Headings use `text-wrap: balance`.
- **Body UI** (400, 0.875rem / 20px): the sidebar, tables, card bodies and form controls. The table of contents uses 0.8125rem / 18px.
- **Label** (500, 0.875rem / 22px, +0.25px): buttons and header navigation. Badges use Inter 600 at 0.75rem / 16px, +0.5px (0.6875rem / 14px in the sidebar).
- **Code** (400, 0.8125rem / 20px): code blocks. Inline code is 0.875em on Code Wash.

### Named Rules
**The Fixed Scale Rule.** Article headings use Raven's fixed steps, never `clamp()`. The only size that changes with the viewport is the homepage display heading, and it changes once, at 50rem.

**The Weight, Not Color Rule.** Emphasis is `font-weight: 600` in Graphite. Links are Graphite at weight 500 with a 1px underline at 30% Graphite (`--crowdin-gray-03`) that turns to the text color on hover; they are never blue. A link that is a whole card is marked `not-content` and takes none of this: only its call to action is underlined.

## 4. Elevation

The system is flat and tonal. Regions are separated by 1px hairlines and by stepping between Page White, Panel Gray and Well Gray, the same levels the app uses (`--crowdin-level-0/1/2/3-bg`). Cards and link cards have no shadow at rest or on hover; hover changes the border to Control Border and the surface to Panel Gray. Shadows exist for exactly two jobs: the 1px lift that makes an outlined button read as pressable, and the deep shadow of something that floats above the page.

### Shadow Vocabulary
- **Button rest** (`box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05)`, `--crowdin-shadow-btn-outlined`): outlined Raven buttons. Ghost and primary buttons have none.
- **Float** (`box-shadow: 0 11px 15px rgba(38, 38, 38, 0.20), 0 24px 38px rgba(38, 38, 38, 0.14), 0 9px 46px rgba(38, 38, 38, 0.12)`, `--crowdin-shadow-dropdown`): the portal "More" menu, the search dialog, the mobile table of contents and modals, always on the Floating surface (`--crowdin-level-3-bg`).
- **Ambient** (`box-shadow: 0 5px 20px rgba(38, 38, 38, 0.10)`, `--crowdin-shadow-primary`): Starlight's medium shadow slot only; don't reach for it in new work.

### Named Rules
**The Float-Only Shadow Rule.** A surface gets a shadow only if it sits above the page (menus, dialogs, popovers). Anything in the document flow is flat. Overlays stack on Raven's named z-index scale (`--crowdin-z-index-dropdown` 1000 through `--crowdin-z-index-toast` 1080), never on an arbitrary number.

## 5. Components

Refined and restrained: the app's controls, at the app's sizes, with nothing added for the docs. The docs' own components use token-only `rvn-*` classes that mirror the app's `.btn`, `.badge` and `.form-control`; Starlight's built-in components are restyled to match rather than replaced.

### Buttons
- **Shape:** 8px corners (`--crowdin-btn-md-border-radius`), 40px tall; small buttons are 32px with 4px corners.
- **Primary** (`.rvn-btn--primary`, Starlight `LinkButton variant="primary"`): Graphite fill, white label (inverted in dark), 0 16px padding, Label type.
- **Outlined** (`.rvn-btn`, `LinkButton variant="secondary"`): transparent with a Control Border outline and the button-rest shadow, Graphite Text label.
- **Hover / Focus:** outlined buttons take Hover Wash and a 30% border; primary fades to 80% of its fill. Pressed and `aria-pressed='true'` use the 10% active wash. Every control shows a 2px solid Graphite focus ring with a 2px offset. Colors transition with Raven's `--crowdin-transition-btn` (0.15s).
- **Ghost and icon** (`.rvn-btn--ghost`, `.rvn-btn--icon`): borderless, no shadow; icon buttons are square (40px or 32px). The feedback thumbs are icon buttons and the modal's close button uses the same ghost treatment; both carry an `aria-label`.
- **Minimal** (`LinkButton variant="minimal"`): text only, underlined on hover.

### Chips
- **Style:** the homepage "Popular:" shortcuts are badges like the blog's tags: Raven's badge size and corners (24px tall, `--crowdin-badge-*`), Manrope at weight 500, Graphite on the blog's lavender (`--color-purple-200`), one lavender step deeper on hover. In the dark theme they are deep lavender (`--color-purple-900`) with a `--color-purple-700` edge and lavender text at 80%.
- **Badges:** Raven badge tokens. The default is Code Wash with Graphite text; note, success, caution and danger use their mist with the strong ink; Tip uses Highlight Lavender. On the current sidebar row a badge sits on the Floating surface, so its Code Wash doesn't merge with the row's Active Wash.

### Cards / Containers
- **Corner Style:** 12px (`--crowdin-border-radius-md`) for cards, link cards, images and the feedback box; 16px for help and formats banners; 8px for callouts, tables and code frames.
- **Background:** Page White for cards; Panel Gray for banners, blockquotes, the file tree and code frames.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px Hairline. Callouts have no border; their tint is the container.
- **Internal Padding:** 24px for cards, 16px × 20px for link cards, 16px for callouts, 10px × 12px for table cells.
- **Card icons:** an icon stands bare before the card title, 20px, in Graphite, 8px from the title: no tile, no tint, no color per card. `IconCard` (`src/components/IconCard.astro`) takes an outline Material Design Icon (`mdi:*`), the set the app uses; Starlight's `Card` icons get the same treatment. Hub pages, where every card in a group stands for a product, an integration or a tool, put a logo before the link card's title the same way (`IconLinkCard`): single-color Graphite, never the brand's colors, each cropped to its content so all show at one size (`src/icons/logos`). Cross-links between articles stay plain.
- **Repository cards** (`src/components/RepoCard.astro`): the whole card is one link to the GitHub repository, so it carries a single underline, under "View and Install", which darkens on hover with the card's Panel Gray fill. The title and the star and fork counts stay plain.
- **Callouts (asides):** the app's alerts. Note on Indigo Mist, Tip on Mint Mist, Caution on Apricot Mist, Danger on Rose Mist; the title is Inter 600 at 1rem / 24px in the strong ink, the body stays Graphite Text.
- **Tables:** 1px Hairline with an 8px outer radius, header row on Panel Gray in semibold, 0.875rem text.

### Images
- **Style:** screenshots and diagrams take the column's width (or a `width-*` class) with 12px corners and a 1px Hairline frame; `no-shadow` drops the frame and `crowdin-modal` takes the larger modal radius.
- **Heading links:** as on the blog, a heading's link sits in the gutter before its first line, never after the text: Starlight's link icon at 16px in Graphite Muted, 8px from the heading and centered on its first line. It shows while the heading is hovered or the link has keyboard focus and turns Graphite on hover; a click goes to the section, as any anchor does. The heading text links to its section too (`rehype-autolink-headings`): it keeps the heading's look and underlines on hover. The gutter holds the icon from 72rem; below that it is hidden. All of it is CSS on Starlight's markup (`src/style/theme/content.css`). The API reference's deep links look the same.

### Inputs / Fields
- **Style:** 1px Control Border, 8px corners, Page White fill, 8px × 12px padding, Body UI type, placeholder in Graphite Muted.
- **Focus:** the border turns Graphite and gains a 1px Graphite ring; no glow, no color.
- **Error / Disabled:** `aria-invalid='true'` switches the border to the danger color and the message below (`.rvn-field-error`, announced with `role="alert"`) uses Brick Ink. Disabled buttons drop to 65% opacity (`--crowdin-btn-disabled-opacity`); docs inputs have no disabled state yet.
- **Search:** the header search trigger is a 40px Raven input with the shortcut in a small Hover Wash key. It sizes its content to the room the header leaves it, not to the viewport: an icon button while the label doesn't fit, then the label, then the label and the shortcut. On the homepage it becomes a 48px field that keeps its label and shortcut at every width. In the search dialog, results sit directly on the Floating surface like dropdown items: Hover Wash on hover, Active Wash with an inset 2px focus ring on keyboard focus, matches highlighted in Highlight Lavender.
- **Theme and language selects:** Starlight's selects as ghost controls at the small button size: 32px tall, 8px corners, 0.875rem Inter 400 in Graphite Muted, with a 16px icon and a 16px caret each 8px in from the edges, so the fill and the focus ring leave them the same room on both sides. On hover the text turns Graphite on Hover Wash. Each select is as wide as its current value (as its longest option where the browser can't size it to the value), so no translation is cut off. In the footer, their icon and caret line up with the text edges around them and their fills reach 8px past.

### Navigation
- **Header:** 64px (`--crowdin-header-height`), Page White with a bottom Hairline. It starts with Crowdin's product logo, unaltered as the brand book asks, 24px tall, the file's own size and the size the Crowdin website gives it, and "Docs" set beside it as text rather than drawn into the logo: Manrope 600 in Graphite at 20px with -0.2px tracking, the step of the type scale under the size that would match the wordmark's x-height, on its baseline, 6px away. The header's hairline comes out of its bottom padding, so the logo and the controls sit on whole pixels and the two baselines share a pixel row on a 1x screen. Both fit beside the search and menu buttons down to 320px. The portal switcher (Crowdin, Enterprise, Developer Portal) uses ghost buttons, 32px tall, 0.875rem at weight 500, Hover Wash on hover; the current portal sits on Active Wash at weight 600, and "More" takes Active Wash while its menu is open. "More" opens a Raven dropdown: Floating surface, Float shadow, 192px minimum width, fading in as it slides 4px down into place. Below 73rem the portals move into "More" too, and from 92rem the external links leave it and sit inline; both widths leave room for the longest translation. On documentation pages the search box ends the header, at its edge; the homepage, whose search is in the hero, ends it with the social links. The theme and the language, which readers set once and leave, are chosen in the footer.
- **Sidebar:** Page White like the article, with no edge: its column and its items' spacing set it apart. Items are Body UI with 6px × 12px padding and 8px corners. Hover is Hover Wash; the current page is Active Wash, Graphite, weight 500, with no side stripe. Nested levels hang off a 1px Hairline guide instead of blank indentation. Group labels are Graphite at 600 with muted carets.
- **Table of contents:** "On this page" at Body UI weight 500 after a 16px list icon (`mdi:format-align-left`). The entries hang off a 1px Hairline rail, nested ones 12px further in per level: 0.8125rem / 18px Graphite Muted with 6px above and below. The section being read turns Graphite and darkens its stretch of the rail; its weight stays, so no entry rewraps during scrolling. A heading's badge follows its entry at 12px. The list is Starlight's own, as `starlight-heading-badges` renders it, restyled in `src/style/theme/chrome.css`.
- **Footer:** documentation pages end with a bar under a Hairline: the social links at the start, 16px Graphite Muted icons 20px apart, and the theme and language selects at the end. 64px of space under the bar lets the page scroll the language select clear of the Help Scout button, which stays in the bottom right corner of the window, in its bottom 100px. The homepage footer is one row where it fits: the copyright, the legal links in Graphite Muted, then the selects, which wrap to a row of their own at the end. Embedded pages show neither: the theme select would replace the theme the app passes in.
- **Mobile:** the menu toggle is a 40px ghost square that turns Active Wash while the sidebar is open, and the menu ends with its navigation: the social links and the selects stay in the page footer at every width. The mobile table of contents opens on the Floating surface with the Float shadow, as a menu: 14px rows with touch-sized padding and hairlines between them, the current entry at weight 500 with a check.

### API reference (Redoc)
The API reference pages are static Redoc pages outside Starlight. `src/style/api/api.scss` imports the same Raven tokens and maps Redoc's CSS variables onto them, so the reference shares the site's surfaces, type, links and focus ring: a Panel Gray sidebar with the docs sidebar's Hover Wash and Active Wash, Manrope headings, code samples on Panel Gray. Nested menu items hang off a 1px Hairline guide under their group's chevron that is always there, and their fills start to the right of it, so the guide never crosses a highlighted row. JSON samples are two-tone (keys in Graphite, values in Indigo Ink). HTTP methods are Raven badges: GET on Mint Mist, POST on Indigo Mist, PUT and PATCH on Apricot Mist, DELETE on Rose Mist, each in its strong ink. In the lists of operations, the sidebar and the search results, they take Raven's small badge (20px tall), so they stay quieter than the names beside them; in the sidebar and in the introduction's method list all methods share one width, so the labels line up. Deprecated operations get an outlined neutral tag. Deep links before headings, parameters and properties look like the docs' heading links rather than Redoc's button-like tile: the same icon, 8px before the text, shown on hover. The logo is the docs header's, the same file at the same 24px and in the same place, 24px in and centred in a 64px band, so it stays put between the docs and the reference; the search box and the menu's fills line up 24px in under it. Each API has two references, for file-based and for string-based projects, whose pages are otherwise alike, so a project-type switch sits between the logo and the search box: one 32px outlined control, File-based and String-based, with the current type on Active Wash at weight 600, as the docs header marks the current portal, and the other a link to its reference. The title names the type too, in a default badge after it, so the two references still differ at a glance where the sidebar is collapsed or scrolled away.

### Search-first hero (signature)
The homepage hero is a two-column grid from 64rem (7fr / 5fr). On the left: the Display heading, a Graphite Muted tagline at 1.125rem / 28px, the 48px search field and a row of "Popular:" badges. On the right, a `nav` labelled "Documentation portals" holds three portal rows (Crowdin Help, Enterprise Help, Developer Portal), each with its product's mark at 32px in Graphite (Crowdin, Crowdin Enterprise, as the Crowdin website draws them; the Developer Portal's is the Enterprise frame around a code glyph), a Manrope name, a short muted description and an arrow that moves 4px toward the reading direction on hover. Below it, under one Hairline, the directory of topics: a Manrope `h2` per group, named as the portals are, over a plain list of links, with no rule under the headings. No hero image, no gradient.

## 6. Do's and Don'ts

### Do:
- **Do** take every value from a `--crowdin-*` token; when Raven lacks one, request it from Raven rather than inventing a one-off. Never edit the vendored copy in `src/style/raven/` by hand.
- **Do** map Starlight onto Raven through `--sl-*` variables in `src/style/global.css`, and restyle Starlight components in `src/style/theme/` instead of forking them.
- **Do** use `.rvn-btn`, `.rvn-input` and `.rvn-field-error` for the docs' own controls, at Raven's 40px / 32px sizes.
- **Do** mark "you are here" with Active Wash, Graphite and weight, as the app does, and keep lavender for highlighted text.
- **Do** use the strong `--docs-*-accent` token for any text on a status tint.
- **Do** keep the article column at 45rem and body text at 1rem with a 1.625 line height.
- **Do** check contrast in light and dark separately: 4.5:1 for text, 3:1 for large text and UI boundaries.
- **Do** keep a visible 2px Graphite focus ring on every interactive element and keep menus, the sidebar and search usable by keyboard.
- **Do** animate state changes with `0.15s cubic-bezier(0.25, 1, 0.5, 1)` and give every animation a `prefers-reduced-motion` fallback.
- **Do** test long German and Portuguese strings and CJK pages; headings wrap with `text-wrap: balance`, and buttons and navigation labels must wrap or fit rather than clip.

### Don't:
- **Don't** let the site read as the "default Starlight / Docusaurus template look": no stock accent hue, no rotating card-icon colors, no Starlight pill buttons.
- **Don't** use "marketing landing-page tropes: gradients, aurora / northern-lights blobs, glassmorphism, decorative glow effects", gradient text or backdrop blur.
- **Don't** bring back "the legacy Material-green Crowdin palette (#43A047 accent, blue-tinted grays)" anywhere, including banners, badges and illustrations.
- **Don't** use a colored side stripe (`border-left` or `border-right` wider than 1px) on sidebar items, callouts or cards; the current item is a gray fill, and the table of contents marks it on its 1px rail.
- **Don't** hard-code hex, rgb or px values for color, spacing, radius, shadow or z-index; no `z-index: 999`.
- **Don't** color text with `--crowdin-warning-color` (2.65:1) or `--crowdin-danger-color` (3.48:1) on their tints.
- **Don't** add shadows to cards, tables, code blocks or banners; only floating surfaces get the Float shadow.
- **Don't** use `clamp()` or viewport units for article headings.
- **Don't** add small uppercase tracked eyebrows above sections or numbered section markers.
- **Don't** use color to rank content: a blue link, a colored heading or a tinted panel "to make it pop".
