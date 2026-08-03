---
name: Artisan Heritage
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#4f453e'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0ef'
  outline: '#81756d'
  outline-variant: '#d3c4bb'
  surface-tint: '#755844'
  primary: '#523826'
  on-primary: '#ffffff'
  primary-container: '#6b4f3b'
  on-primary-container: '#e9c2a9'
  inverse-primary: '#e5bfa6'
  secondary: '#645d53'
  on-secondary: '#ffffff'
  secondary-container: '#e8ded1'
  on-secondary-container: '#686257'
  tertiary: '#4f3a04'
  on-tertiary: '#ffffff'
  tertiary-container: '#69511b'
  on-tertiary-container: '#e6c584'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc5'
  primary-fixed-dim: '#e5bfa6'
  on-primary-fixed: '#2b1707'
  on-primary-fixed-variant: '#5b412e'
  secondary-fixed: '#ebe1d4'
  secondary-fixed-dim: '#cfc5b9'
  on-secondary-fixed: '#1f1b13'
  on-secondary-fixed-variant: '#4c463c'
  tertiary-fixed: '#ffdf9f'
  tertiary-fixed-dim: '#e3c281'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5a430e'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The design system is anchored in the concept of "Quiet Luxury." It targets a high-net-worth audience seeking bespoke craftsmanship and timeless aesthetics. The emotional response is one of calm, exclusivity, and profound trust—evoking the atmosphere of a private interior design studio or a high-end editorial magazine.

The visual style is **Elevated Minimalism** with **Editorial** influences. It utilizes expansive whitespace to allow furniture photography to breathe, treating every product shot like a piece of art. The interface incorporates subtle **Glassmorphism** for navigational overlays and **Tactile** depth through soft, ambient shadows, ensuring the digital experience feels as high-quality as the physical walnut and gold materials it represents.

## Colors

The palette is a sophisticated blend of organic earth tones and metallic accents.
- **Primary (Walnut Brown):** Used for key structural elements, primary buttons, and deep typographic hierarchy. It represents the grounding nature of wood.
- **Secondary (Warm Beige):** Used for large surface areas, section backgrounds, and subtle containers to prevent the UI from feeling "stark."
- **Accent (Gold):** Reserved for high-value call-to-actions, price points, and premium status indicators. Use sparingly to maintain its impact.
- **Neutral (Charcoal):** Applied to body text and icons for maximum legibility against light backgrounds.
- **Surface:** A soft off-white used to create depth through tonal layering without relying on heavy borders.

## Typography

This design system employs a high-contrast typographic pairing to reflect the "Modern Classic" aesthetic. 
- **Playfair Display** provides the editorial flair. Headlines should often use "optical sizing" where available to maintain the delicacy of the serifs. Use `display-lg` for hero sections with generous leading.
- **Inter** handles all functional and long-form content. Its neutral, systematic nature ensures the UI remains readable and professional. 
- **Label Caps** should be used for category tags or small overlines above headings to provide a structured, architectural feel.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model for desktop to ensure an editorial, "centered" feel, transitioning to a fluid model for mobile.
- **Grid:** Use a 12-column grid for desktop with 24px gutters. Content should be comfortably inset with 80px side margins to emphasize the premium whitespace.
- **Rhythm:** Vertical spacing is intentionally loose. Use `section-gap` (120px) between major content blocks to create a feeling of unhurried luxury.
- **Mobile:** Scale margins down to 20px and collapse multi-column layouts into a single vertical stack. Maintain the high-contrast typography scale to keep the "magazine" impact on small screens.

## Elevation & Depth

Depth is achieved through **Tonal Layers** and **Ambient Shadows**, avoiding harsh lines.
- **Surface Tiers:** Background (#FFFFFF) is the lowest level. Surface (#F9F7F4) is used for cards or secondary sections. 
- **Shadows:** Use extremely soft, large-radius shadows (e.g., `box-shadow: 0 20px 40px rgba(107, 79, 59, 0.05)`). The shadow color should be a faint tint of the Walnut primary color rather than pure black to maintain warmth.
- **Glassmorphism:** Navigation bars and floating action buttons use a 20px backdrop blur with a semi-transparent White (80% opacity) background and a 1px white border at 20% opacity.

## Shapes

The shape language is sophisticated and "organic-modern." 
- **Primary Radius:** Use the `2` (Rounded) setting for buttons and input fields (0.5rem).
- **Large Radius:** Product cards and hero imagery should use `rounded-xl` (1.5rem) to evoke the soft curves of high-end furniture.
- **Interactive Elements:** Buttons should never be fully pill-shaped; keep them at the standard roundedness to maintain a more architectural, structured look.

## Components

- **Buttons:** Primary buttons are solid Walnut Brown (#6B4F3B) with white text. Secondary buttons use a Gold (#C8A96A) outline or are ghost-style with a subtle Beige hover state.
- **Input Fields:** Use a "minimalist" approach with a 1px border in Secondary Beige. On focus, the border transitions to Gold. Labels use the `label-caps` typography style.
- **Cards:** Product cards are borderless, utilizing the `rounded-xl` shape and a soft ambient shadow on hover. The image should occupy 80% of the card area.
- **Glass Nav:** The top navigation bar is a frosted glass strip that appears only on scroll-up or is fixed with a 1px bottom divider in light beige.
- **Chips:** Used for material types (e.g., "Solid Oak," "Premium Leather"). These are small, secondary-colored pills with `body-sm` text.
- **Customization Tool:** A specialized component for furniture configuration should use a "clean-room" aesthetic: white backgrounds, high-quality vector icons in Gold, and smooth transition animations between states.