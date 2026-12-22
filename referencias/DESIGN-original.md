---
name: Monochrome Blueprint Wireframe
colors:
  surface: '#f8f9ff'
  surface-dim: '#d4dae7'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e7eefb'
  surface-container-high: '#e2e8f5'
  surface-container-highest: '#dce3f0'
  on-surface: '#151c25'
  on-surface-variant: '#45464c'
  inverse-surface: '#2a313b'
  inverse-on-surface: '#eaf1fe'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#575e70'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#141b2b'
  on-primary-container: '#7d8497'
  inverse-primary: '#c0c6db'
  secondary: '#585f6c'
  on-secondary: '#ffffff'
  secondary-container: '#dce2f3'
  on-secondary-container: '#5e6572'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#261906'
  on-tertiary-container: '#968065'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce2f7'
  primary-fixed-dim: '#c0c6db'
  on-primary-fixed: '#141b2b'
  on-primary-fixed-variant: '#404758'
  secondary-fixed: '#dce2f3'
  secondary-fixed-dim: '#c0c7d6'
  on-secondary-fixed: '#151c27'
  on-secondary-fixed-variant: '#404754'
  tertiary-fixed: '#f9debf'
  tertiary-fixed-dim: '#dcc2a4'
  on-tertiary-fixed: '#261906'
  on-tertiary-fixed-variant: '#55442d'
  background: '#f8f9ff'
  on-background: '#151c25'
  surface-variant: '#dce3f0'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-placeholder:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.02em
spacing:
  gutter: 1.5rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system is engineered specifically for low-fidelity architectural prototyping, structural wireframing, and schematic UX modeling. It treats interface design as structural engineering rather than surface decoration, evoking an intentional, precise, and systematic blueprint aesthetic.

The primary audience includes product managers, systems architects, UX researchers, and engineering leads who need to evaluate spatial hierarchy, information architecture, and core workflow ergonomics without the cognitive distraction of brand styling, decorative illustrations, or visual polish.

The visual signature is utilitarian, architectural, and strictly monochrome. It relies on crisp stroke weights, visible alignment matrices, diagrammatic placeholders, and standardized structural container boundaries. The emotional tone is pragmatic, technical, objective, and analytical—channeling the rigor of technical drafting and architectural floor plans into a modular digital interface.

## Colors

The color system operates on an absolute grayscale spectrum, strictly prohibiting chromatic accents or brand hues. Value contrasts define visual weight, interactivity, and structural depth.

- **Canvas & Backgrounds**: Base background is crisp pure white (`#ffffff`). Subtle surface offsets utilize `slate-100` (`#f1f5f9`) for section grouping and `gray-100` (`#f3f4f6`) for container fills.
- **Wireframe Strokes & Outlines**: Primary boundaries use solid `gray-900` (`#111827`) or solid `gray-700` (`#374151`) for dominant active modules. Secondary layout bounds, empty states, and inactive card borders rely on `gray-400` (`#9ca3af`) or `gray-200` (`#e5e7eb`) in solid and dashed iterations.
- **Structural Text & Annotations**: Primary reading typography is anchored by `gray-900` (`#111827`). Secondary metadata, contextual helpers, and schematic dimensions use `gray-700` (`#374151`). Structural placeholder tags and tokenized labels use `gray-400` (`#9ca3af`).
- **Interactive Wireframe States**: Focus rings and active interaction borders execute in solid 2px `gray-900`. Hover surfaces shift subtly to `slate-100`. Disabled elements drop to `gray-200` borders with `gray-400` stippled text.

## Typography

The typographic hierarchy uses Inter for structural text content paired with JetBrains Mono for schematic labels, placeholder indicators, dimension stamps, and blueprint metadata.

- **Structural Realism**: Headings and running body copy utilize neutral weights (`400` regular, `600` semibold, `700` bold) to communicate realistic hierarchy without decorative flourish.
- **Placeholder Syntax**: Explicit wireframe placeholders must be styled using `label-placeholder` or `label-code` in bracketed syntax (e.g., `[IMAGE_PLACEHOLDER: 16x9]`, `[USER_NAME]`, `[CTA_BUTTON]`).
- **Body Copy Representation**: When using generated text, standardize on authentic length Latin dummy copy (`Lorem ipsum dolor sit amet...`) set at `body-md` to expose true wrapping, vertical rhythm, and density constraints.

## Layout & Spacing

The layout is built upon an explicit 8px baseline grid within a 12-column responsive layout system. The visual structure emphasizes structural boundaries through exposed layout rules.

- **Grid Architecture**:
  - **Desktop (>= 1024px)**: 12 columns, 24px (`1.5rem`) gutters, 32px (`2rem`) margins, max-width container 1280px.
  - **Tablet (768px - 1023px)**: 8 columns, 16px (`1rem`) gutters, 24px (`1.5rem`) margins.
  - **Mobile (< 768px)**: 4 columns, 12px (`0.75rem`) gutters, 16px (`1rem`) margins.
- **Layout Rhythm**: Spacing strictly derives from the defined `space-*` scale. Component padding relies on `space-md` for balanced wireframe boxes and `space-sm` for dense schematic controls. Gaps between distinct structural groups scale predictably from `space-lg` to `space-xl`.

## Elevation & Depth

This design system avoids blurred drop shadows, ambient glow effects, skeuomorphic gradients, and simulated lighting models. Spatial depth and z-index stratification are communicated strictly via **bold borders, line styles, and tonal layering**:

- **Ground Level (Canvas)**: Solid `#ffffff` background with optional 1px subtle grid or boundary outlines in `#f1f5f9`.
- **Level 1 (Structural Containers & Cards)**: Bounded by solid 1px `#9ca3af` outlines with `#ffffff` or `#f8fafc` interior fill.
- **Level 2 (Active, Selected, or Floating Panels)**: Bounded by solid 2px `#111827` outlines. Floating dialogs or dropdown menus add an architectural offset border: a hard 2px solid `#111827` border with a 3px hard solid `#111827` offset edge shadow (no blur, 0 opacity falloff).
- **Temporary / Conceptual Elements (Dropzones, Ghost Containers)**: Bounded by 1px or 2px dashed `#9ca3af` lines with a subtle `slate-100` (`#f1f5f9`) tint.

## Shapes

All elements strictly adhere to **Sharp (0px)** geometry. 

Corners must never be radiused or rounded. Buttons, text fields, badges, cards, avatars, and modal dialogs maintain crisp 90-degree right angles, reinforcing the mechanical, draftsmanship-oriented wireframe paradigm. Avatars and icon containers are represented by square boundary boxes containing diagonal cross-lines (X-box wireframe metaphor).

## Components

### Buttons
- **Primary**: Solid `#111827` background, `#ffffff` text, 0px border radius, 1px solid `#111827` border. Hover: `#374151`.
- **Secondary (Outline)**: Transparent background, `#111827` text, 1px solid `#111827` border. Hover: `#f1f5f9` fill.
- **Placeholder / Ghost**: Transparent background, `#6b7280` text, 1px dashed `#9ca3af` border.
- **Padding**: 8px 16px for standard; 4px 10px for compact.

### Input Fields & Controls
- **Text Inputs**: 1px solid `#9ca3af` border, white background, square corners, 8px 12px padding. Placeholder text uses `#9ca3af` with `[ENTER_TEXT_HERE]` format. Focused: 2px solid `#111827`.
- **Checkboxes**: 16x16px square, 1.5px solid `#111827`. Checked state displays a solid inner black square (8x8px) or an architectural 'X' mark.
- **Radio Buttons**: 16x16px square (retaining sharp wireframe aesthetic) with a central 6x6px solid square dot when selected.

### Cards & Structural Containers
- **Content Cards**: 1px solid `#9ca3af` border, `#ffffff` background, `space-md` padding.
- **Image / Media Placeholders**: Defined by a 1px solid `#9ca3af` rectangular frame overlaid with an internal corner-to-corner diagonal 'X' line, labeled centrally with mono typography indicating aspect ratio and role (e.g., `[IMAGE: 16:9]`).
- **Drop Zones & Modular Slots**: 2px dashed `#9ca3af` border, `#f8fafc` background, labeled centrally with `[DROP_COMPONENT_HERE]`.

### Chips & Metadata Badges
- **Status Chips**: Sharp 0px corners, 2px 8px padding, `label-code` typography, 1px solid `#374151` border, `#f1f5f9` background.

### Lists & Tables
- **Lists**: Border-bottom 1px solid `#e5e7eb` between rows, zero vertical margin drift, square bullet markers (`▪` or `4x4px` black squares).
- **Data Tables**: Outer 1px solid `#111827` border, header rows filled with `#f1f5f9` and separated by 2px solid `#111827` baseline; cell dividers 1px solid `#e5e7eb`.