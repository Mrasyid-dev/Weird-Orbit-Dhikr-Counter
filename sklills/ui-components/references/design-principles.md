# Design Principles & Systems

> [!IMPORTANT]
> These principles mimic the workflow of a Senior Product Designer (10+ years exp). Designs must be scalable, structured, and production-ready.

## 1. Product Storytelling & UX Hierarchy
Every screen must tell a story. Don't just dump data; guide the user's eye.

*   **Primary Action**: The one thing the user *must* do next. (e.g., "Checkout", "Save").
*   **Secondary Actions**: Alternative paths (e.g., "Back", "Cancel").
*   **Tertiary/Utility**: Helpful but optional (e.g., "Help", "Settings").

**Rule**: If everything is important, nothing is. Use size, color, and whitespace to enforce this hierarchy.

## 2. The 8pt Grid System & Spacing
We use a strict 8pt grid for spacing and layout to ensure consistency and rhythm.

*   **Base Unit**: 8px (0.5rem if base is 16px).
*   **Spacing Token Scale**:
    *   `2px` / `4px`: Micro-spacing (tight grouping within a component).
    *   `8px` / `16px`: Component padding and internal grouping.
    *   `24px` / `32px`: Section distinctness.
    *   `48px` / `64px`+: Major layout breaks.
*   **Layouts**: Align containers and distinct sections to the grid.

**Why?** It reduces decision fatigue and creates a subconscious sense of order.

## 3. Auto Layout & Component Architecture
Think like a frontend engineer when designing. Every component should be "flex-ready".

*   **Containers (Parent)**:
    *   Direction: Horizontal (Row) or Vertical (Column).
    *   Padding: Consistent all around (`p-4`) or symmetrical (`px-4 py-2`).
    *   Gap: Use `gap-x` / `gap-y` instead of margins on children.
*   **Resizing Logic**:
    *   **Fixed**: Icons, avatars, status indicators.
    *   **Hug Contents**: Buttons, labels, tags (grow with text).
    *   **Fill Container**: Text blocks, inputs, cards (occupy available space).

**Variant-Driven Design**:
Design components with variants for standardized states (`default`, `hover`, `active`, `disabled`, `error`). avoid ad-hoc styling.

## 4. Interaction & Feedback
Static screens are dead. Design for the "in-between" states.

*   **Micro-interactions**: Hover lifts, button presses, focus rings.
*   **Feedback Loops**:
    *   *Success*: Toast notifications, checkmarks, green accents.
    *   *Error*: Inline validation messages (red), shake animations, detailed explanations.
    *   *Loading*: Skeletons (preferred over spinners for layout stability).

## 5. Typography Strategy
Limit font choices to maximize impact.

*   **Headings**: Bold, tight letter-spacing (-0.02em). Use for section breaks.
*   **Body**: Regular/Medium, tailored line-height (1.5). Readable measure (60-80 chars).
*   **Labels/Captions**: Uppercase + tracking or subdued colors for metadata.
