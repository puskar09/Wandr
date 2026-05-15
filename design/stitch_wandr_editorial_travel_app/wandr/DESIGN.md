---
name: Wandr
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#58413d'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#8c716c'
  outline-variant: '#dfbfb9'
  surface-tint: '#aa3621'
  primary: '#a6341f'
  on-primary: '#ffffff'
  primary-container: '#c84c35'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb4a5'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#5b5c5b'
  on-tertiary: '#ffffff'
  tertiary-container: '#737573'
  on-tertiary-container: '#fdfdfb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad3'
  primary-fixed-dim: '#ffb4a5'
  on-primary-fixed: '#3f0400'
  on-primary-fixed-variant: '#881e0c'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#e2e3e1'
  tertiary-fixed-dim: '#c6c7c5'
  on-tertiary-fixed: '#1a1c1b'
  on-tertiary-fixed-variant: '#454746'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-mono:
    fontFamily: spaceMono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1'
    letterSpacing: 0.05em
  ui-medium:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is built on the intersection of structured utility and evocative storytelling. It targets the "intentional traveler"—users who value the precision of a productivity tool but seek the aesthetic warmth of a high-end travel magazine. 

The visual style is **Minimalist-Editorial**. It mirrors the logic and density of professional software (Linear) and the document-centric beauty of modern note-taking apps (Craft), refined through the premium lens of hardware-grade interface design. The emotional response is one of "ordered calm"—where complex trip logistics feel manageable and personal memories feel archived in a digital keepsake.

## Colors

The palette employs a dual-accent system to distinguish between different user intents. 

- **The Warm Foundation:** #FAFAF8 (Background) and #FFFFFF (Surface) provide a gallery-like setting. The warm white background prevents the interface from feeling "clinical," leaning instead into a paper-like quality.
- **Accent Warm (Terracotta):** Reserved for "Emotional/Journaling" moments—adding photos, writing memories, or highlighting favorite locations.
- **Accent Cool (Blue):** Reserved for "Functional/Planning" moments—booking flights, checking schedules, and managing itineraries.
- **Muted Elements:** #9CA3AF is used for secondary information and borders to maintain a low-noise environment.

## Typography

This design system uses a tri-font hierarchy to balance editorial flair with technical clarity.

1.  **Playfair Display:** Used for high-level headers, destination titles, and pull-quotes. It provides the "Travel Magazine" soul of the application.
2.  **Geist:** A high-precision sans-serif used for all functional UI elements, body text, and navigation. Its neutrality balances the personality of the serif.
3.  **Space Mono:** Used sparingly for metadata, such as flight numbers, coordinates, dates, and timestamps. It introduces a subtle "travel ticket" or "logbook" aesthetic.

## Layout & Spacing

The layout philosophy is **Spacious & Grid-Aware**. 

- **The Grid:** A 12-column fluid grid is used for desktop, transitioning to a single or dual-column layout for mobile. 
- **Masonry Grids:** For journaling and photo discovery views, a masonry layout is preferred to accommodate varied aspect ratios of travel photography, echoing the "scrapbook" feeling of Craft.do.
- **Rhythm:** An 8px base unit drives the spacing. However, vertical margins between editorial sections should be generous (stack-lg) to allow the content to breathe and prevent the "cramped" feeling of typical utility apps.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Subtle Warm Shadows**.

- **Surfaces:** Components sit on #FFFFFF surfaces. In the background, #FAFAF8 acts as the base canvas.
- **Shadows:** Avoid harsh black shadows. Use a very soft, diffused shadow with a hint of warmth: `0 4px 20px rgba(232, 99, 74, 0.04)`. This creates a lifted effect that feels organic.
- **Borders:** Use thin, 1px borders in #9CA3AF at 20% opacity for container definition. This "Ghost Border" approach maintains structure without adding visual weight, similar to the precision of Linear.app.

## Shapes

The shape language is **Refined-Rounded**. 

The use of `0.5rem` (8px) for standard UI components provides a modern, approachable feel that isn't overly "bubbly." Larger containers, such as travel cards or photo frames, utilize `1rem` (16px) to emphasize their role as distinct, tactile objects. Interactive elements like tags or small action chips should use a pill-shape to distinguish them from structural containers.

## Components

- **Buttons:**
    - *Primary (Functional):* Solid #3B82F6 with white Geist Medium text.
    - *Primary (Emotional):* Solid #E8634A with white Geist Medium text.
    - *Ghost:* Transparent background with a 1px border (#9CA3AF at 30% opacity) and neutral text.
- **Cards:**
    - Editorial cards feature a full-bleed image at the top with Playfair Display titles. 
    - Functional cards (e.g., flight info) use a white background, thin borders, and Space Mono for metadata.
- **Inputs:**
    - Minimalist style. No background fill; only a subtle bottom border that transitions to the accent color (Blue/Terracotta) on focus.
- **Chips/Labels:**
    - Use Space Mono in uppercase. For status (e.g., "Confirmed"), use a light Blue tint. For categories (e.g., "Photography"), use a light Terracotta tint.
- **Masonry Tiles:** 
    - Specifically for the "Journal" section. These tiles have variable heights and use subtle shadows to appear like physical prints laid on a warm table.