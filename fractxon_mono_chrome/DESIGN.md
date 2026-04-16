# Design System Specification: The Architectural Ledger

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Curator"**
This design system moves away from the chaotic "density" of traditional fintech. Instead, it adopts the persona of a high-end art gallery or a precision-engineered timepiece. We are not just building an interface; we are building an environment where high-value blockchain assets are curated, not just traded.

The "Digital Curator" philosophy relies on **monochromatic dominance** and **expansive negative space**. By utilizing intentional asymmetry—where content isn't always perfectly centered but instead follows an editorial "flow"—we signal to the user that this platform is sophisticated, intentional, and premium. We break the "template look" by treating every screen as a composition of layered materials rather than a grid of boxes.

---

## 2. Colors & Surface Philosophy
The palette is rooted in absolute contrast: Deep blacks (`primary`) and pure whites (`surface-container-lowest`), punctuated by surgical strikes of high-saturation accents.

### Color Tokens
*   **Monochrome Core:** 
    *   `primary`: #000000 (The anchor of authority)
    *   `surface`: #F9F9F9 (The neutral canvas)
    *   `on-surface`: #1B1B1B (High-readability text)
*   **The Accents (Utility & Status):**
    *   `secondary` (Purple): #732EE4 (Governance & Growth)
    *   `tertiary` (Cyan): #00424F (Technology & Liquidity)
    *   `gold`: #F59E0B (Premium/Fractional Value)
    *   `green`: #10B981 (Market Success)

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section off content. Boundaries must be defined solely through background color shifts. 
*   *Example:* A `surface-container-low` (#F3F3F3) card should sit on a `surface` (#F9F9F9) background. The change in hex value provides the boundary, creating a cleaner, more modern aesthetic.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the hierarchy to define importance:
1.  **Base:** `surface` (#F9F9F9)
2.  **Sectioning:** `surface-container-low` (#F3F3F3)
3.  **Active Cards:** `surface-container-lowest` (#FFFFFF)
4.  **Floating Elements:** `surface-bright` (#F9F9F9) with 8% opacity shadows.

### The "Glass & Gradient" Rule
To avoid a flat "Bootstrap" feel, floating navigation or modal overlays must use **Glassmorphism**. Apply a backdrop-blur (12px-20px) to `surface-container-lowest` with 80% opacity. For CTAs, use a subtle linear gradient from `primary` (#000000) to `primary-container` (#3B3B3B) at a 135-degree angle to add "soul" and depth.

---

## 3. Typography
We utilize **Inter** for its mathematical precision and Swiss-style neutrality. The scale is extreme: large displays for asset values and micro-labels for data metadata.

| Level | Size | Weight | Usage |
| :--- | :--- | :--- | :--- |
| **display-lg** | 3.5rem | 700 | Hero asset balances |
| **headline-md** | 1.75rem | 600 | Portfolio section headers |
| **title-sm** | 1.0rem | 500 | Card titles and primary navigation |
| **body-md** | 0.875rem | 400 | Description text and general content |
| **label-sm** | 0.6875rem | 600 | Metadata, Tickers, and Caps (All-Caps) |

**Editorial Note:** Use `display-lg` with tight tracking (-0.02em) to create an "authoritative" financial look. Labels should always have increased letter spacing (+0.05em) for legibility at small sizes.

---

## 4. Elevation & Depth: Tonal Layering
Traditional fintech uses heavy shadows. This system uses **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by "stacking." A white card (`surface-container-lowest`) on a light grey background (`surface-container-low`) provides a "soft lift."
*   **Ambient Shadows:** For floating elements (e.g., a "Buy" button on mobile), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(0, 0, 0, 0.04)`.
*   **The Ghost Border:** If a boundary is strictly required for accessibility, use the `outline-variant` (#C6C6C6) at **15% opacity**. This creates a suggestion of a border without breaking the minimalist flow.
*   **Motion Depth:** When a card is pressed, it should not "sink"; it should scale down slightly (98%) and the ambient shadow should dissipate, mimicking a physical press into a soft surface.

---

## 5. Components

### Buttons
*   **Primary:** `primary` (#000000) fill, `on-primary` (#E2E2E2) text. 16px+ corner radius. Use the "Signature Texture" gradient (Black to Dark Grey).
*   **Secondary:** `surface-container-highest` (#E2E2E2) fill. No border.
*   **Tertiary:** Transparent background, `primary` text, underlined only on hover.

### Cards & Lists
*   **Cards:** Minimum radius of `DEFAULT` (1rem / 16px). For high-value assets, use `lg` (2rem / 32px).
*   **Dividers:** **FORBIDDEN.** Use vertical whitespace (spacing-8 or spacing-12) to separate list items. A change in background tone on hover is the only acceptable "divider."

### Input Fields
*   **Styling:** Large padding (16px), `surface-container-low` background. 
*   **State:** On focus, the background transitions to `surface-container-lowest` (pure white) with a 2px `primary` bottom-bar only—avoid full-box outlines to maintain the "editorial" feel.

### Additional Fintech Components
*   **Fractional Slider:** A custom range input using `secondary` (Purple) for the track and a `primary` (Black) thumb.
*   **Asset Badge:** A `label-sm` text string inside a `9999px` rounded pill, using `tertiary-container` (#008097) for a subtle color hint.

---

## 6. Do's and Don'ts

### Do
*   **DO** use whitespace as a functional element. If a screen feels "empty," it is likely working.
*   **DO** use the Typography Scale to create hierarchy. A `display-sm` value next to a `label-sm` unit creates a professional, data-dense look without clutter.
*   **DO** utilize the `gold` accent (#F59E0B) exclusively for "Premium" features or "Verified" asset statuses.

### Don't
*   **DON'T** use 1px black borders. It cheapens the "High-End" feel.
*   **DON'T** use generic icons. Use high-stroke-weight (2px), minimalist line icons that match the `primary` color.
*   **DON'T** use "Alert Red" for everything. Use `error` (#BA1A1A) only for destructive actions; use `gold` or `secondary` for warnings to maintain the sophisticated palette.
*   **DON'T** center-align everything. Use an asymmetric grid—left-align headers and right-align data points to create a rhythmic, editorial flow across the mobile screen.