---
name: Hostel Management System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3e4949'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6e7979'
  outline-variant: '#bdc9c8'
  surface-tint: '#006a6a'
  primary: '#006565'
  on-primary: '#ffffff'
  primary-container: '#008080'
  on-primary-container: '#e3fffe'
  inverse-primary: '#76d6d5'
  secondary: '#515f74'
  on-secondary: '#ffffff'
  secondary-container: '#d5e3fc'
  on-secondary-container: '#57657a'
  tertiary: '#8b4823'
  on-tertiary: '#ffffff'
  tertiary-container: '#a96039'
  on-tertiary-container: '#fff9f7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#93f2f2'
  primary-fixed-dim: '#76d6d5'
  on-primary-fixed: '#002020'
  on-primary-fixed-variant: '#004f4f'
  secondary-fixed: '#d5e3fc'
  secondary-fixed-dim: '#b9c7df'
  on-secondary-fixed: '#0d1c2e'
  on-secondary-fixed-variant: '#3a485b'
  tertiary-fixed: '#ffdbcb'
  tertiary-fixed-dim: '#ffb692'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#733512'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  h1:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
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
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin: 32px
---

## Brand & Style

The design system is engineered to project absolute reliability and operational efficiency for the hospitality industry. It balances the utilitarian requirements of property management with a sophisticated, high-trust aesthetic that reassures users during high-stakes financial and inventory tasks.

The visual style follows a **Corporate / Modern** approach. It utilizes expansive whitespace to reduce cognitive load in data-heavy environments, combined with precise, functional elements that prioritize clarity over decoration. The interface is intentionally understated, allowing critical booking information and status indicators to take center stage.

## Colors

The palette is anchored by a high-contrast foundation of whites and slate greys to establish a clean, architectural environment.

*   **Primary Action:** Deep Teal (#008080) is reserved exclusively for primary calls-to-action, success states, and key navigational highlights. This color signifies stability and professional growth.
*   **Neutral Palette:** A spectrum of Slate Greys (from Slate 50 to Slate 900) manages the UI hierarchy. Lighter slates are used for backgrounds and borders, while darker tones provide high-readability text.
*   **Semantic Accents:** While not primary, subtle ambers and roses are used strictly for urgent status indicators like "Overdue" or "Maintenance Required," always framed within the system's neutral constraints to maintain a calm atmosphere.

## Typography

The design system utilizes **Inter** for all interface levels to leverage its exceptional legibility in dense data tables and management dashboards. 

Typography is used as a functional tool for information architecture. Large, bold headlines provide immediate context for page sections, while a rigorous set of body and label styles ensures that guest names, room numbers, and pricing remain clear at a glance. We utilize slightly tighter letter spacing for headlines to maintain a modern, "locked-in" feel, and standard spacing for body text to maximize readability during long periods of use.

## Layout & Spacing

The layout philosophy is built on a **Fixed Grid** system for desktop dashboards to ensure that management controls remain in predictable locations. On larger screens, the content container is centered with a maximum width of 1440px.

A strict 8px spacing rhythm governs all element relationships. 
- **Dashboards:** Use a 12-column grid with 24px gutters.
- **Sidebars:** Fixed at 280px to provide a consistent navigation anchor.
- **Density:** The system supports a "Comfortable" and "Compact" toggle, primarily achieved by shifting the base spacing unit from 8px to 4px for data-intensive table views.

## Elevation & Depth

This design system avoids heavy shadows and skeuomorphism to maintain a professional, "flat-plus" aesthetic. Depth is communicated primarily through **Low-contrast outlines** and **Tonal layers**.

1.  **Level 0 (Surface):** The main background uses Slate 50.
2.  **Level 1 (Card/Container):** White surfaces with a 1px border of Slate 200. This is the primary level for all content modules.
3.  **Level 2 (Overlays):** Modals and dropdowns use a subtle ambient shadow (0px 4px 20px rgba(0, 0, 0, 0.05)) to suggest elevation without breaking the clean, institutional feel.
4.  **Interactive States:** Hovering over actionable items increases the border contrast rather than the shadow, reinforcing the tactile but digital nature of the interface.

## Shapes

The design system employs a **Soft (Level 1)** shape language. A standard radius of 4px (0.25rem) is applied to buttons, input fields, and small containers.

This specific degree of roundedness is chosen to soften the "institutional" feel of management software while maintaining a sense of precision and structure. Large containers and cards may scale up to 8px (0.5rem) to provide a more approachable frame for guest-facing data, but navigation and utility elements remain sharp and efficient at 4px.

## Components

The component library prioritizes task completion and error prevention.

*   **Buttons:** Primary buttons are solid Deep Teal (#008080) with white text. Secondary buttons use a Slate 200 border with Slate 900 text.
*   **Data Tables:** The core of the platform. Features include sticky headers, zebra-striping using Slate 50, and 12px padding-x for high-density data legibility.
*   **Status Chips:** Used for "Check-in," "Checked-out," and "Vacant." Chips use a low-opacity background of the semantic color (e.g., Teal 10% for success) with a high-contrast 1px border.
*   **Input Fields:** Ghost-style inputs with 1px Slate 300 borders. Focus states transition to a 2px Deep Teal border to provide high-visibility feedback.
*   **Availability Grid (Custom):** A specialized component for hostel room management. It uses a rigid grid of blocks representing days and beds, where color saturation indicates occupancy levels.
*   **Feedback Toasts:** Minimalist notifications located in the bottom-right, using the primary teal for success and deep slate for informational messages.