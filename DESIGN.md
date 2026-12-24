---
name: LaptopWave
description: A light architectural hardware studio for comparing laptops in Pakistan.
colors:
  cobalt: "#0f52ba"
  cobalt-hover: "#0b438f"
  blue-tint: "#eaf1fc"
  emerald: "#15803d"
  emerald-hover: "#116832"
  emerald-ink: "#176838"
  green-tint: "#ecf6ee"
  canvas: "#f7f7f5"
  studio: "#fff"
  ink: "#111214"
  muted: "#5a5f66"
  line: "#e4e4e0"
  warm-paper: "#efeee9"
  control-line: "#d5d6d2"
  imported-paper: "#fdfcf8"
  imported-ink: "#564833"
  new-paper: "#edf5ff"
  new-ink: "#204f86"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontWeight: 700
    lineHeight: 0.99
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.038em"
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: "-0.023em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "15px"
    lineHeight: 1.55
  action:
    fontFamily: "Inter, sans-serif"
    fontSize: "13px"
    fontWeight: 650
    lineHeight: 1.25
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "11px"
    fontWeight: 650
    lineHeight: 1.25
  technical:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    lineHeight: 1.45
  price:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "22px"
    fontWeight: 700
    letterSpacing: "-0.045em"
rounded:
  badge: "4px"
  field: "5px"
  button: "6px"
  surface: "8px"
spacing:
  control-gap: "8px"
  card-inset: "15px"
  mobile-gutter: "16px"
  desktop-card-gap: "17px"
  section-gap: "28px"
  medium-gutter: "32px"
  desktop-gutter: "56px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.studio}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "9px 14px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-hover}"
  button-outline:
    backgroundColor: "{colors.studio}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "9px 14px"
  button-whatsapp:
    backgroundColor: "{colors.emerald}"
    textColor: "{colors.studio}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "9px 14px"
  button-whatsapp-hover:
    backgroundColor: "{colors.emerald-hover}"
  button-whatsapp-soft:
    backgroundColor: "{colors.green-tint}"
    textColor: "{colors.emerald-ink}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "9px 14px"
  search-field:
    rounded: "{rounded.field}"
    padding: "6px 9px"
  navigation:
    backgroundColor: "{colors.studio}"
    textColor: "{colors.ink}"
  category-selected:
    backgroundColor: "{colors.blue-tint}"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.field}"
    padding: "6px 13px"
  condition-imported:
    backgroundColor: "{colors.imported-paper}"
    textColor: "{colors.imported-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "5px 8px"
  condition-new:
    backgroundColor: "{colors.new-paper}"
    textColor: "{colors.new-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "5px 8px"
  product-card:
    backgroundColor: "{colors.studio}"
    rounded: "{rounded.surface}"
  trust-strip:
    backgroundColor: "{colors.studio}"
    rounded: "{rounded.surface}"
  drawer:
    backgroundColor: "{colors.studio}"
    textColor: "{colors.ink}"
---
# Design System: LaptopWave

## Overview

**Creative North Star: "Architectural Hardware Studio"**

An alabaster canvas and studio photography frame the hardware. The display type gives the lead message scale, then aligned specifications, condition labels, and prices make the catalog easy to compare.

Fine borders give the page structure. Signal cobalt identifies controls and active states. Emerald belongs to WhatsApp, from the compact storefront actions to the full-width order button in the cart.

**Key Characteristics:**

- Restrained light palette with warm image stages and white panels.
- Geometric headings paired with monospaced hardware details and tabular prices.
- Hairline dividers that connect catalog, trust, and detail surfaces.
- Right-edge drawers with stationary headers and action rows around scrollable content.

## Colors

### Primary

- **Signal Cobalt** drives the principal browse action, links, selected categories, focus rings, and trust icons. **Blue Tint** backs low-emphasis utility surfaces and selected controls.

### Secondary

- **WhatsApp Emerald** fills direct-order and shop contact actions. **Green Tint** and **Emerald Ink** compose the softer treatment in the header and catalog.

### Neutral

- **Warm Alabaster** is the page canvas. **Studio White** carries cards, filters, navigation, and drawers. **Warm Paper** backs image stages.
- **Deep Ink** carries headings, controls, and prices. **Technical Ink** carries explanatory copy and metadata.
- **Hairline** divides cards and rows. **Control Line** adds definition to fields and outlined actions.
- **Imported Paper and Ink** give imported condition badges a warm cast. **New Paper and Ink** set off the box-pack badge in blue.

**The WhatsApp Color Rule.** Use emerald for WhatsApp actions. Keep browsing, selection, and keyboard focus cobalt.

## Typography

Space Grotesk sets the wordmark and headings. Inter carries reading copy, buttons, navigation, and badges. JetBrains Mono carries hardware specifications, telemetry values, and prices.

- **Display** scales with the hero using `clamp(40px, 5.05vw, 78px)`. At 670px and below, it uses `clamp(39px, 10.7vw, 65px)`, with a `10.5vw` override at 360px and below.
- **Headline** uses `clamp(34px, 4vw, 53px)` for standard section headings. **Title** uses `clamp(19px, 1.8vw, 25px)` for catalog model names.
- **Body** uses muted ink for supporting copy. Standard section descriptions can run to 70ch. The hero description is capped at 43ch.
- **Technical** keeps catalog specifications compact. The **Price** role uses a bold, nonwrapping line with tabular numerals and tight tracking.

**The Comparison Rule.** Keep model names in display type and repeat the same technical typography for comparable specs and PKR prices across the catalog.

## Layout

The page uses a centered container capped at 1,280px. Side gutters are 56px at full width, 32px at 1,050px and below, and 16px at 670px and below. The desktop hero places editorial copy and actions beside a 16:9 featured image. A four-cell trust strip follows immediately. The catalog pairs a full-width filter panel with a three-column grid.

At 850px and below, navigation switches to a disclosure, the catalog becomes two columns, the trust strip becomes a two-by-two grid, and search spans the filter grid. At 670px and below, the hero, ordering steps, shop proofs, and FAQ stack. At 510px and below, the catalog becomes a single column. Cart and specification drawers occupy the rightmost 540px or the full available width.

## Elevation & Depth

Cards and panels use tone, spacing, and 1px borders to establish hierarchy. The mobile disclosure menu uses a light shadow (`0 8px 24px #11121416`). Modal drawers use a stronger side shadow (`-12px 0 45px #11121429`) and a tinted backdrop (`#15223466`).

**The Flat Surface Rule.** Use hairlines at rest and reserve shadows for the navigation disclosure and active drawer.

## Shapes

Panels have restrained 8px corners. Actions use 6px corners, fields and category controls use 5px, and condition badges use 4px. Photo stages clip imagery to the panel edge. The circular feature indicator and pill-shaped cart count are the roundest details.

## Components

### Buttons

The 44px-minimum base button uses a 1px border and compact horizontal padding. The primary action is cobalt. The outline action uses a white surface and the stronger control border. Solid emerald marks a direct WhatsApp order or shop contact. The tinted WhatsApp variant fits dense rows.

Hover changes surface, border, or text over 160ms. A cobalt outline provides keyboard focus (2px stroke, 4px offset). Reduced motion disables the button transition.

### Fields and chips

Search and native selects use 43px-minimum outlined rows. The cobalt field focus outline sits 2px from the frame. Category buttons wrap and show selection with a blue tint. Condition filtering uses a neutral selected state. Product condition badges always include the written grade.

### Navigation

The sticky white header combines the wordmark, section links, search, a live cart count, and WhatsApp. On smaller widths, a native disclosure contains the section links. At 670px and below, the WhatsApp header control becomes icon-only with an accessible name.

### Product card and trust strip

The product card leads with a wide studio photo (1.64:1) and condition badge. Model and specifications follow, then a ruled price row with the full-specs link and a pair of purchase controls. The trust strip uses short title-and-detail pairs with cobalt outline icons and rules between cells.

### Drawers

Product details and cart use native modal dialogs. The drawer keeps the title and close control at the top and actions at the bottom. The central region scrolls independently. The shell slides in from the right over 280ms and opens immediately under reduced motion. Escape and the close control dismiss the drawer, with focus restored to the prior control when available.

## Do's and Don'ts

### Do

- **Do** use the supplied studio photographs with warm staging and clear condition labels.
- **Do** align comparable specs and prices in JetBrains Mono with tabular numerals.
- **Do** preserve visible focus and put sticky or persistent actions outside scrolling drawer content.

### Don't

- **Don't** use purple or indigo gradients or a dark treatment for the storefront.
- **Don't** apply emerald to generic filters or non-WhatsApp actions.
- **Don't** add resting shadows to catalog cards or trust panels.
