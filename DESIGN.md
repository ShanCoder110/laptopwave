---
name: LaptopWave
description: A white laptop showroom with electric-lime controls and a matching shop workspace.
colors:
  paper: "#FFFFFF"
  ink: "#0A0A0B"
  muted: "#52525B"
  studio: "#F3F4F6"
  line: "#E5E7EB"
  lime: "#C6F806"
  lime-hover: "#B4E600"
  pale: "#EFFDD4"
  focus: "#455C00"
  field-line: "#81848E"
  card-line: "#DDDFE3"
  error: "#A02021"
typography:
  display:
    fontFamily: "Plus Jakarta Sans Variable, sans-serif"
    fontSize: "clamp(3.3rem, 7.05vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.056em"
  headline:
    fontFamily: "Plus Jakarta Sans Variable, sans-serif"
    fontSize: "clamp(1.8rem, 2.93vw, 2.8rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Plus Jakarta Sans Variable, sans-serif"
    fontSize: "clamp(.92rem, 1.62vw, 1.36rem)"
    fontWeight: 800
    lineHeight: 1.16
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Plus Jakarta Sans Variable, sans-serif"
    lineHeight: 1.55
  action:
    fontFamily: "Plus Jakarta Sans Variable, sans-serif"
    fontWeight: 800
    lineHeight: 1.2
  label:
    fontFamily: "Plus Jakarta Sans Variable, sans-serif"
    fontSize: ".82rem"
    fontWeight: 750
  price:
    fontFamily: "Plus Jakarta Sans Variable, sans-serif"
    fontSize: "clamp(1.12rem, 2.14vw, 1.85rem)"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.045em"
rounded:
  field: "9px"
  stage: "10px"
  table: "12px"
  tile: "13px"
  banner: "14px"
  panel: "16px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(16px, 1.85vw, 32px)"
  grid-gap: "clamp(9px, 1vw, 18px)"
  card-inset: "clamp(6px, .95vw, 14px)"
  section-gap: "clamp(20px, 2.35vw, 38px)"
  filter-inset: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: ".65em 1.16em"
  button-primary-hover:
    backgroundColor: "{colors.lime-hover}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: ".65em 1.16em"
  button-outline-hover:
    backgroundColor: "{colors.studio}"
  quick-add:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    width: "clamp(31px, 3.2vw, 44px)"
  quick-add-hover:
    backgroundColor: "{colors.lime-hover}"
  search-field:
    backgroundColor: "{colors.studio}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    width: "clamp(152px, 21vw, 330px)"
  form-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: ".54rem .56rem"
  navigation:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  product-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.card-inset}"
  product-stage:
    backgroundColor: "{colors.studio}"
    rounded: "{rounded.stage}"
  category-tile:
    backgroundColor: "{colors.studio}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  trust-strip:
    backgroundColor: "{colors.pale}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  admin-nav-active:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: ".69rem .65rem"
  admin-kpi:
    backgroundColor: "{colors.studio}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "1.05rem"
---

# Design System: LaptopWave

## Overview

**Creative North Star** — “Volt showroom”

LaptopWave follows the supplied Volt reference with pure white surfaces, tightly tracked black type and electric-lime actions. Laptops are the largest visual elements. Keep the merchandising compact enough that buyers can scan product names, specifications and PKR prices together.

The shop workspace uses the same typography, palette and controls. Tables, filters and active navigation support daily inventory and order work with a sparse layout.

**Key characteristics**

- Oversized, tightly tracked headings and compact supporting copy.
- Cool gray image stages with crisp laptop silhouettes.
- Electric-lime action pills and circular quick-add controls.
- Flat panels and hairline dividers across the storefront and admin.

## Colors

### Primary

- **Electric Lime** marks primary actions, quick-add circles, the brand bolt and selected controls. Its deeper hover shade keeps the same black foreground.
- **Pale Lime** groups trust and shop-verification content. The admin uses it for success feedback and the revenue tile.
- **Deep Olive** provides the keyboard focus outline and text caret. **Error Red** identifies inline errors.

### Neutral

- **Pure White** is the page canvas, product-card surface and field fill. **Jet Black** anchors type and line icons, including icons on lime.
- **Studio Gray** supports category tiles, product stages, the filter panel and admin table headings. **Muted Slate** gives supporting copy less emphasis.
- **Hairline Gray** separates table rows and panel edges. Product cards use their own slightly stronger hairline. Fields use the darker control stroke.

## Typography

Use self-hosted Plus Jakarta Sans Variable and the sans-serif fallback throughout. Headings and product names sit at weight 800 with tight tracking. The hero uses the most compressed display style and switches to a smaller responsive scale on phones. Keep supporting paragraphs at a line height of 1.55, with tighter leading for product specs and hero copy.

Product names lead the card body. Use bold tabular numerals for aligned PKR prices, totals, and admin figures. Field labels use weight 750. Buttons use weight 800 and sentence case.

## Layout

The hero spans the viewport. Main storefront content uses fluid side gutters and a 1600px content cap. At wide widths the header is a single row and the trust strip, use-case tiles and product grids each use four columns. The compare banner sets copy on the left and overlapping laptop art on the right.

At 1050px and below, the header tightens, WhatsApp becomes an icon action, and the catalog filters use three columns. At 720px and below, the header stacks into wordmark and actions, a full-width search field, and a visible navigation row. The trust strip becomes a two-by-two grid and the catalog, category tiles and filters also use two columns. The hero crops toward the laptop and adds a light gradient behind the left-aligned copy. The compare art shifts to the lower right. At 420px and below, the hero image anchors at the lower right under a vertical fade and the ordering steps stack into one column.

Admin uses a 230px sticky sidebar beside a flexible main pane. At 720px and below, navigation becomes a wrapping top row, and the KPI blocks and editor fields shift from three columns to two. Admin and comparison tables scroll within their own regions.

## Elevation & Depth

Use surface color and hairlines for resting depth. Studio photography supplies the cast shadows for laptops. The compare banner adds a lime gradient and a diagonal light streak behind the devices.

Modal surfaces use a directional shadow and a translucent jet-black backdrop. The right-side drawer enters in 240ms. Category and product photos use a restrained hover scale over 280ms. The reduced-motion preference turns off smooth scrolling and shortens transitions and animation.

## Shapes

Use 16px corners for product cards and larger panels, 13px for category tiles and the trust strip, and 10px for photo stages. The compare banner uses 14px corners. Search and text buttons are pills, while quick-add and wishlist actions use circles. Form inputs use a slightly tighter 9px radius.

## Components

### Buttons and icon actions

Use a lime pill for the primary action and a white pill with a hairline for secondary actions. Enabled lime actions deepen on hover, and secondary actions take on Studio Gray. Use a 2px Deep Olive keyboard outline. On the product card, anchor the lime quick-add circle at bottom right across from the price. Keep its plus icon black and provide an accessible name that identifies the laptop. Show a disabled quick-add with an explicit stock label when the laptop is unavailable.

### Product and category cards

A white product card frames a rounded, cool gray photo stage above the product name, short specs and price. The stage and title open the details. The wishlist heart sits at the upper right of the stage and fills on save, with lime behind it. A category tile centers its label below the image. Use the radial image mask to let the photo edges blend into the tile.

Use the Volt hero and four use-case studio images for the lead storefront visuals. Product photos use cover cropping in their stages. The broader catalog can present supplied studio references or inventory images, and some supplied photos carry a warmer backdrop in the image itself. The compare banner reuses the gaming and creator photos. An SVG luminance matte softens the gaming photo's light backdrop into the gradient. An SVG clip path follows the mirrored creator laptop's outline to keep its silver deck visible.

### Search and fields

The header search puts an icon and text input inside a cool gray pill. Catalog, checkout and admin fields use white fill, a darker border and explicit labels. Use the same visible focus treatment in the storefront and admin. The filter panel groups fields on a cool gray surface.

### Navigation and workspace

Pair the black wordmark with the lime bolt. Storefront text links underline on hover, and shopping icons use small lime count markers. In admin navigation, a lime rounded row and `aria-current="page"` identify the active section. Use cool gray table headers, compact rows and tabular numerals. Inventory switches pair a change in knob position with a lime selected track.

### Drawers and comparison

Product details, cart and wishlist open as white right-side panels up to 530px wide, with a bordered heading and a scrolling content area. When present, the action footer stays separate from the scroll area. Comparison uses a centered wide dialog with an independently scrolling table for side-by-side specs and price.

## Do's and Don'ts

- **Do** use electric lime for the brand mark, primary actions and selected controls, and pale lime for trust and success surfaces.
- **Do** pair the bottom-right quick-add circle with a readable PKR price on every product card.
- **Do** preserve the catalog's clear photo, name, specs and price hierarchy as grids collapse.
- **Do** carry the storefront's white, black and lime palette into the admin workspace.
- **Don't** introduce beige surfaces or blue accents into the interface palette.
- **Don't** apply decorative shadows to resting cards or admin tables.
