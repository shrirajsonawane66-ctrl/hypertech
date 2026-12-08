---
name: Hi-Tech SMT Systems
colors:
  surface: '#f7f9fc'
  surface-dim: '#d8dadd'
  surface-bright: '#f7f9fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f7'
  surface-container: '#eceef1'
  surface-container-high: '#e6e8eb'
  surface-container-highest: '#e0e3e6'
  on-surface: '#191c1e'
  on-surface-variant: '#44474d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f4'
  outline: '#74777d'
  outline-variant: '#c4c6cd'
  surface-tint: '#4d6078'
  primary: '#000e1f'
  on-primary: '#ffffff'
  primary-container: '#10243a'
  on-primary-container: '#798ca6'
  inverse-primary: '#b5c8e5'
  secondary: '#2f628e'
  on-secondary: '#ffffff'
  secondary-container: '#9bcbfd'
  on-secondary-container: '#205681'
  tertiary: '#000f1b'
  on-tertiary: '#ffffff'
  tertiary-container: '#00263b'
  on-tertiary-container: '#2792ce'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#b5c8e5'
  on-primary-fixed: '#071c32'
  on-primary-fixed-variant: '#354860'
  secondary-fixed: '#cfe5ff'
  secondary-fixed-dim: '#9bcbfd'
  on-secondary-fixed: '#001d34'
  on-secondary-fixed-variant: '#0e4a75'
  tertiary-fixed: '#cae6ff'
  tertiary-fixed-dim: '#8bceff'
  on-tertiary-fixed: '#001e2f'
  on-tertiary-fixed-variant: '#004b6f'
  background: '#f7f9fc'
  on-background: '#191c1e'
  surface-variant: '#e0e3e6'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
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
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes a premium industrial technology aesthetic tailored for B2B SMT (Surface Mount Technology) and PCBA solutions. The visual narrative communicates engineering precision, enterprise reliability, and cutting-edge manufacturing capability. 

The UI evokes an emotional response of absolute confidence, trust, and operational superiority. By employing a clean, authoritative corporate look with meticulous attention to whitespace and structural integrity, the system differentiates itself from standard industrial suppliers through modern digital refinement.

The chosen design style is **Corporate / Modern**, integrated with low-contrast structural outlines and crisp industrial card containers. It avoids unnecessary ornamentation, focusing instead on high-contrast data legibility, precise geometry, and structured hierarchy to guide engineering and procurement decision-makers efficiently.

## Colors

The palette is engineered to convey industrial authority and high-tech sophistication. 

- **Primary Navy (`#10243A`)**: Anchors the application, utilized for primary navigation, high-emphasis headers, and dominant brand moments.
- **Secondary Blue (`#174F7A`)**: Provides structural depth for secondary elements, active states, and supportive container headers.
- **Accent Blue (`#168AC5`)**: Functions as the primary interactive catalyst, drawing user attention to key actions, system links, and status indicators.
- **Background (`#F5F7FA`)**: Offers a clean, neutral canvas that reduces eye strain during prolonged technical data analysis.
- **White (`#FFFFFF`)**: Used for card surfaces, data tables, and input fields to ensure maximum contrast against the neutral background.
- **Dark Text (`#182635`)**: Delivers exceptional readability for primary body copy and critical metrics.
- **Secondary Text (`#667586`)**: Communicates metadata, disabled states, and supplementary descriptions.
- **Border (`#E3E9EF`)**: Defines structural boundaries with subtle precision, maintaining a clean grid without visual clutter.

## Typography

Typography establishes an authoritative B2B corporate voice. **Plus Jakarta Sans** is deployed for headlines, bringing a soft, geometric, and professional character to major product areas and section titles. **Inter** serves as the utilitarian workhorse for body copy, data tables, and interface labels, ensuring pristine legibility at dense data resolutions.

Hierarchy is strictly enforced through distinct size and weight variations. For viewports under 768px, scale down `headline-xl` to 32px and `headline-lg` to 26px to maintain responsive integrity without breaking container bounds.

## Layout & Spacing

The layout relies on a **Fixed Grid** system designed to anchor enterprise data dashboards and product specification pages. Content conforms to standardized container widths with generous outer margins to emphasize professional whitespace.

- **Grid System**: 12-column structural grid featuring 24px (`1.5rem`) gutters and responsive outer margins (32px on desktop, 16px on mobile).
- **Spacing Rhythm**: Built on a strict 4px/8px baseline grid scale, ensuring predictable and aligned vertical rhythms across complex technical layouts.
- **Breakpoints**: 
  - Mobile (`< 640px`): Single-column reflow, stacked cards, collapsed navigation drawers.
  - Tablet (`640px - 1024px`): Two-column modular layout, persistent sidebars.
  - Desktop (`> 1024px`): Full multi-column data architecture with expanded telemetry panels.

## Elevation & Depth

Depth is conveyed through **Low-contrast outlines and tonal layering** rather than heavy drop shadows. This flat, precise approach aligns with precision engineering environments.

- **Surfaces**: Use solid white (`#FFFFFF`) containers resting upon the neutral background (`#F5F7FA`) separated strictly by the standard border token (`#E3E9EF`).
- **Interactive States**: Hover and active elevations are signaled by shifting border colors to Secondary Blue (`#174F7A`) or subtle background tinting, avoiding gratuitous blurring or floating shadows.

## Shapes

The shape language utilizes a controlled **Soft** roundedness level (`0.25rem` base, `0.5rem` for large containers). This prevents harsh 90-degree industrial edges while avoiding consumer-grade pill shapes. 

Inputs, buttons, and cards feature restrained corner radii that communicate precision, durability, and modern enterprise software standards.

## Components

Components are engineered for high-density industrial environments, prioritizing clarity, immediate feedback, and structural consistency.

- **Buttons**: Primary actions use the Primary Navy (`#10243A`) background with crisp white text and a soft radius. Secondary buttons utilize white surfaces with border outlines (`#E3E9EF`) and Dark Text (`#182635`). Hover states transition to Accent Blue (`#168AC5`) where appropriate for high-intent actions.
- **Chips**: Compact status indicators utilizing tinted backgrounds with matching text weights. Ideal for machine operational states (e.g., "Running", "Maintenance Required", "Standby").
- **Lists**: Clean data lists featuring generous padding, subtle bottom borders, and distinct column alignment for technical specifications and telemetry logs.
- **Checkboxes & Radio Buttons**: Precision-engineered square and circular inputs with clear structural borders and high-contrast checked states using Accent Blue (`#168AC5`).
- **Input Fields**: Crisp white background, border token outline, and dark placeholder text. Focus states immediately transition the border to Accent Blue with a subtle outline ring.
- **Cards**: Structured industrial containers featuring a white background, standard border, and optional header dividing lines to group related SMT equipment metrics or PCBA batch data.
- **Additional Components**: 
  - **Telemetry Gauges**: Specialized progress and metric indicators for machine temperature, speed, and error rates.
  - **Data Tables**: High-density grid rows with sticky headers for sorting complex component inventories.