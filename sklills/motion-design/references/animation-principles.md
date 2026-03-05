# Animation Principles & Strategy

> [!IMPORTANT]
> Motion is not decoration; it is communication. Every pixel that moves must have a purpose: orientation, feedback, or storytelling.

## 1. The Physics of UI (Timing & Easing)
Objects in the real world don't start and stop instantly. UI shouldn't either.

*   **The "Cinematic" Curve**: Avoid linear ease. Use custom beziers.
    *   *Entrance*: `cubic-bezier(0.2, 0.8, 0.2, 1)` (Quick start, soft landing).
    *   *Exit*: `cubic-bezier(0.4, 0, 1, 1)` (Quick acceleration to clear the stage).
*   **Duration Scale**:
    *   *Micro (Button press)*: 100ms - 200ms.
    *   *Medium (Modal/Panel)*: 300ms - 400ms.
    *   *Macro (Page transition)*: 500ms - 800ms.

## 2. Scroll-Driven Animation Strategy
Scroll is the user's timeline. We map interaction to this timeline.

*   **Parallax**: Moving background layers slower than foreground layers creates depth.
    *   *Formula*: `translateY = scrollY * speedCoefficient` (e.g., 0.5 for back, 1.0 for mid, 1.2 for front).
*   **Reveal on Scroll**: Don't fade everything in at once. Stagger elements as they enter the viewport.
    *   *Threshold*: Trigger animation when element is 10-20% into the viewport.
*   **Sticky Sections**: Use `position: sticky` to hold narrative elements (text) while visuals scroll past.

## 3. Choreography & Smart Animate
Don't move 10 things at once. Orchestrate the flow.

*   **Staggering**: Delay subsequent elements by 50-100ms. A list of 5 items should feel like a "wave", not a "wall".
*   **Shared Element Transitions**: When moving between pages, morph the common element (e.g., card image becomes hero image).
*   **Directionality**:
    *   Next Page → Slide in from Right.
    *   Previous Page → Slide in from Left.
    *   Modal → Slide up/Fade in.
    *   Contextual Menu → Expand from trigger point.

## 4. Performance-First Motion
Bad performance kills immersion immediately.

*   **Compositor-Only Properties**: ONLY animate `transform` (translate, scale, rotate) and `opacity`.
*   **Avoid**: Animating `height`, `width`, `top`, `left`, `margin`, `padding` (causes layout thrashing).
*   **Will-Change**: Use sparingly on complex elements right before they animate.

## 5. Interaction States (The Feedback Loop)
*   **Hover**: Lift (scale 1.02), shadow expansion, brightness bump.
*   **Active/Press**: Scale down (scale 0.98), darkening.
*   **Focus**: Ring expansion (using box-shadow/outline-offset).
