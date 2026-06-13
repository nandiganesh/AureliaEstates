# Design System: Aurelia Estates
**Project ID:** 

## 1. Visual Theme & Atmosphere
Aurelia Estates exudes minimal luxury, prioritizing open, airy spaces that feel both premium and trustworthy. The interface relies heavily on generous white space, cinematic imagery, and glassmorphism elements to create depth without clutter. The vibe is sophisticated, evoking the feeling of stepping into a high-end architectural masterpiece.

## 2. Color Palette & Roles
*   **Pristine White** (#FFFFFF) - Used for background surfaces and maximizing whitespace, creating an open and airy feel.
*   **Soft Alabaster Cream** (#FAFAFA) - Used for secondary backgrounds and subtle section demarcations.
*   **Deep Obsidian** (#1A1A1A) - Used for primary headings, prominent UI elements, and strong contrast to ensure readability and a modern edge.
*   **Muted Charcoal** (#4B4B4B) - Used for secondary text, metadata, and supporting information.
*   **Champagne Gold** (#C5A059) - Used as the primary accent color for call-to-actions, hover states, and interactive elements.
*   **Glass Panel** (rgba(255, 255, 255, 0.7) with backdrop-blur) - Used for overlays on cinematic imagery, sticky headers, and hovering cards.

## 3. Typography Rules
The typography leverages a pairing of a high-contrast modern serif for headings and a clean, geometric sans-serif for body copy.
*   **Headings:** Use a modern serif (e.g., Playfair Display or similar) with significant presence. Ensure generous line heights and tracking to maintain a luxurious feel.
*   **Body Text:** Use a clean, highly legible sans-serif (e.g., Inter, Montserrat) with regular weight and an open tracking.
*   **Accents:** Occasional use of uppercase, widely-spaced small text for subheadings or metadata to add an editorial, magazine-like quality.

## 4. Component Stylings
*   **Buttons:** Sharp, geometric shapes (`rounded-none` or `rounded-sm`) to maintain architectural rigidity. Primary buttons feature the Champagne Gold background with white text, or outline variants with a thin 1px border.
*   **Cards/Containers:** Subtle, almost invisible corner rounding (`rounded-md`). Cards often employ glassmorphism when layered over images, or a clean white background with a whisper-soft, diffused shadow (`shadow-sm` to `shadow-md`) to lift them off the page.
*   **Inputs/Forms:** Minimalist styling with thin 1px borders, often omitting background colors entirely in favor of bottom borders only, or soft white backgrounds with subtle outlines on focus.
*   **Image Galleries:** Full-width or large-scale imagery, often with slow, smooth CSS transitions (e.g., scale up on hover) to add life to the properties.

## 5. Layout Principles
The layout prioritizes expansive whitespace and visual breathing room.
*   **Grid System:** Asymmetric grids for property showcases, allowing images to break out of rigid containers.
*   **Spacing:** Generous padding (`py-24`, `px-8` to `px-16` on desktop) between sections.
*   **Alignment:** Strong left-alignment for typography, combined with centered cinematic hero sections.
*   **Depth:** Layering is achieved through glassmorphism and subtle drop shadows rather than heavy borders or distinct background colors.
