---
name: Technical Support Dashboard
colors:
  surface: '#f9faf5'
  surface-dim: '#d9dad6'
  surface-bright: '#f9faf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f0'
  surface-container: '#edeeea'
  surface-container-high: '#e8e8e4'
  surface-container-highest: '#e2e3df'
  on-surface: '#1a1c1a'
  on-surface-variant: '#44474c'
  inverse-surface: '#2f312e'
  inverse-on-surface: '#f0f1ed'
  outline: '#74777d'
  outline-variant: '#c4c6cc'
  surface-tint: '#525f71'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#0f1c2c'
  on-primary-container: '#778598'
  inverse-primary: '#bac8dc'
  secondary: '#47607e'
  on-secondary: '#ffffff'
  secondary-container: '#c2dcff'
  on-secondary-container: '#48617e'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#031d34'
  on-tertiary-container: '#7086a1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e4f9'
  primary-fixed-dim: '#bac8dc'
  on-primary-fixed: '#0f1c2c'
  on-primary-fixed-variant: '#3a4859'
  secondary-fixed: '#d1e4ff'
  secondary-fixed-dim: '#afc9ea'
  on-secondary-fixed: '#001d36'
  on-secondary-fixed-variant: '#2f4865'
  tertiary-fixed: '#d1e4ff'
  tertiary-fixed-dim: '#b2c8e7'
  on-tertiary-fixed: '#031d34'
  on-tertiary-fixed-variant: '#334861'
  background: '#f9faf5'
  on-background: '#1a1c1a'
  surface-variant: '#e2e3df'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  data-table:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-margin: 24px
  gutter: 16px
  section-padding: 32px
  component-gap: 12px
---

## Brand & Style

The design system is engineered for high-density technical environments where clarity, speed of cognition, and reliability are paramount. The aesthetic follows a **Modern Corporate** approach—prioritizing functional utility over decorative elements while maintaining a sophisticated, trustworthy atmosphere.

The target audience consists of support engineers and IT managers who require an interface that reduces cognitive load during high-pressure incidents. The visual language communicates stability through a structured grid, professional "Deep Navy" tones, and a clear distinction between interactive elements and information displays. The overall emotional response should be one of "controlled efficiency."

## Colors

This design system utilizes a hierarchical palette designed for deep focus and immediate status recognition.

- **Primary & Secondary:** The Deep Navy (#0D1B2A) is reserved for persistent structural elements like sidebars and primary navigation, providing a solid "anchor" for the UI. Slate Grays are used for secondary UI chrome and icons.
- **Backgrounds:** A light, warm gray (#E0E1DD) is used for the application stage to reduce eye strain compared to pure white, while white (#FFFFFF) is reserved for card surfaces.
- **Semantic Accents:** Status colors are high-chroma to ensure they stand out against the muted slate and navy backdrop. These must be used sparingly—only for indicators, priority badges, and urgent alerts—to prevent "dashboard fatigue."

## Typography

The typography system relies exclusively on **Inter** to leverage its exceptional legibility in data-heavy contexts.

- **Hierarchy:** Distinct weight shifts (from 400 to 700) are used to separate data labels from user-generated content. 
- **Data Tables:** A specialized "data-table" size (13px) is implemented to maximize information density without sacrificing readability.
- **Portuguese Localization:** Line heights are slightly generous to accommodate the ascending and descending characters common in Portuguese (like ç, ã, and á).
- **Labels:** Small, uppercase bold labels are used for metadata categories (e.g., "DATA DE CRIAÇÃO", "OPERADOR") to create a clear "key-value" visual relationship.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. The primary navigation sidebar is fixed at 260px, while the main content area utilizes a 12-column fluid grid.

- **Rhythm:** A strict 8px baseline grid governs all spacing. Vertical rhythm is maintained through standardized increments (8, 16, 24, 32, 48).
- **Responsive Behavior:** 
  - **Desktop:** Full 12-column display with visible gutters.
  - **Tablet:** 8-column display; sidebar collapses into a hamburger menu or icon-only rail.
  - **Mobile:** 4-column display; margins reduce to 16px. Complex data tables should transition into "card-list" views on mobile devices to maintain usability.

## Elevation & Depth

Visual depth in this design system is achieved through **Tonal Layering** supplemented by subtle ambient shadows.

- **The Base:** The lowest layer is the application background (#E0E1DD).
- **Surface Layer:** White (#FFFFFF) cards sit on the background. These cards use a "Soft Depth" shadow: `0 4px 12px rgba(13, 27, 42, 0.08)`.
- **Raised Elements:** Popovers, tooltips, and modals use a higher elevation shadow with more spread to indicate they are temporary overlays: `0 8px 24px rgba(13, 27, 42, 0.15)`.
- **Dividers:** Use 1px solid borders in #778DA9 at 20% opacity. Avoid heavy lines; the goal is to define areas through subtle shifts in contrast.

## Shapes

The shape language is consistently **Rounded**, striking a balance between the rigidity of legacy enterprise software and the excessive softness of consumer apps.

- **Standard Elements:** Buttons, input fields, and cards utilize a `0.5rem` (8px) radius.
- **Large Containers:** Modals and main dashboard panels use a `1rem` (16px) radius to frame large blocks of content.
- **Status Badges:** Use a "Pill" shape (fully rounded sides) to distinguish them clearly from interactive buttons.
- **Icons:** Should follow a 2px stroke weight with slightly rounded terminals to match the UI's geometry.

## Components

- **Buttons:** 
  - *Primary:* Deep Navy (#0D1B2A) background with white text. 
  - *Secondary:* Slate Gray outline with Slate Gray text.
  - *Destructive:* Red (#D90429) background for critical actions (e.g., "Excluir Chamado").
- **Chips/Badges:** Used for "Prioridade" (Priority) and "Status". They feature a low-opacity background of the accent color with high-contrast text of the same hue (e.g., Light Red background with Deep Red text for "Crítico").
- **Inputs:** 1px border (#778DA9), 8px border-radius. On focus, the border shifts to Deep Navy with a 2px outer glow.
- **Data Tables:** Zebra-striping is prohibited. Use thin horizontal dividers only. Header cells must have a subtle gray background (#F4F4F2) and bold labels.
- **Cards:** White background, 8px-12px rounded corners, and a 1px border in a lighter shade of the neutral color to define the edge even in low-light environments.
- **Additional Components:**
  - **Timeline:** A vertical thread for "Histórico de Atendimento" (Ticket History) using the Slate Gray for the line and Accent colors for event dots.
  - **KPI Widgets:** Large numerical displays for "Tempo Médio de Resposta" (MTTR) with small sparkline charts.