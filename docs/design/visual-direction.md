# Visual Direction — Editorial Engineering

**Decision:** Adopt an editorial engineering direction for the portfolio. This is the approved visual baseline; exact color values and final font families remain subject to a small design exploration before implementation.

## 1. Design intent

The portfolio should read like a carefully edited technical publication, not a freelance agency template or a product landing-page collection.

The visual hierarchy should communicate:
1. Engineering identity and focus.
2. Selected work and the problems each system addresses.
3. Technical depth, decisions, architecture, and verification.
4. A clear path to inspect source, open a live demo, or make contact.

The interface should feel composed, confident, precise, and readable. Avoid decoration that competes with project evidence.

## 2. Visual language

### Typography
- Use a highly legible sans-serif family for body copy, navigation, forms, and interface controls.
- Pair it with a distinctive editorial display face for a small number of large headings; avoid using a display face for long technical passages.
- Use a restrained monospace face for metadata, technology labels, architecture annotations, code samples, and small section indices.
- Establish a deliberate type scale with responsive clamp-based sizing and comfortable line lengths.

### Color
- Start from a warm or neutral canvas and high-contrast ink text.
- Use one controlled accent color for links, selected states, and key actions.
- Reserve semantic colors for status (implemented, in progress, planned, experimental); never rely on color alone to convey status.
- Avoid multi-stop gradients, neon glows, and large decorative color fields.
- Final palette must pass WCAG 2.2 AA contrast checks for text and interactive elements.

### Layout and composition
- Use a consistent content grid with generous outer margins and a readable maximum text width.
- Create editorial asymmetry selectively: large section headings, compact metadata rails, and project content with clear image/text relationships.
- Let project imagery and technical diagrams have room, but do not make every card a large image tile.
- Use thin rules, restrained borders, and consistent spacing to create structure.
- Case studies should support long-form reading, anchored sections, diagrams, code excerpts, and evidence links.

### Project cards
Every card should expose the project name, concise problem statement, contribution, implementation status, and a small set of technologies. Provide separate, clearly labelled destinations for the case study, live demo, and source repository when those destinations exist and are verified.

Do not use screenshots as decoration without context. Use product screenshots, architecture diagrams, or focused implementation evidence. Do not invent device mockups or product imagery where real evidence is unavailable.

## 3. Motion and interaction

The legacy site uses AOS (data-aos attributes and AOS.init) with directional reveal effects such as fade-right, fade-left, fade-up, and fade-down. The old js/main.js file is empty; the behaviour came from the AOS library, not a custom animation implementation.

Recreate the preferred slide-in/reveal behaviour with a small Intersection Observer-based utility and CSS:
- Elements begin in a subtle offset/transparent state and reveal once as they enter the viewport.
- Keep translation distance and duration restrained; the old 3-second duration and 400px offset are not design targets.
- Avoid delaying content visibility or hiding critical content when JavaScript fails.
- Respect prefers-reduced-motion: reduce by disabling transform and transition effects.
- Ensure keyboard users and assistive technology receive the same content regardless of animation state.
- Avoid scroll hijacking, parallax, autoplay, and decorative motion loops.

Motion is an enhancement, never a prerequisite for reading or navigation.

## 4. Responsive behaviour

- Design mobile-first, then expand the editorial grid for tablet and desktop.
- Keep navigation compact and keyboard-operable.
- Stack project media and copy intentionally on narrow screens; do not simply shrink desktop cards.
- Preserve readable text measure and spacing at all widths.
- Ensure diagrams can be inspected on mobile without forcing the entire page to overflow horizontally.
- Keep touch targets comfortably sized and visible focus indicators.

## 5. Public-site page composition

### Home
- Compact navigation and clear identity.
- Strong typographic hero with concise positioning and one primary route into selected work.
- Selected projects presented as curated editorial entries.
- Short engineering approach section tied to actual work.
- Technical strengths grouped by evidence.
- About and contact sections without filler content.

### Case study
- Project title, short description, status, role, and verified links.
- Problem and context.
- Architecture and data-flow explanation.
- Key implementation decisions and trade-offs.
- Challenges, verification, limitations, and next steps.
- Screenshots and diagrams with captions and meaningful alt text.

## 6. Admin experience

The admin area should share typography, spacing, and color tokens but use a more utilitarian application layout:
- Clear dashboard navigation.
- Project list with draft/published/archived state.
- Predictable forms with explicit validation feedback.
- Separate save-draft and publish actions.
- Confirmation for destructive actions.
- Unsaved-change protection where appropriate.
- No decorative motion or editorial asymmetry that slows content editing.

Admin usability and security take priority over visual novelty.

## 7. Design-system constraints

- Semantic HTML and accessible naming.
- WCAG 2.2 AA contrast target.
- Visible focus states and full keyboard operation.
- Reduced-motion support.
- Consistent spacing, radius, border, typography, and color tokens.
- No icon-only controls without accessible names.
- No placeholder links or controls that look functional but do nothing.

## 8. Open decisions before UI implementation

- Exact display/body/monospace font families.
- Exact neutral and accent palette.
- Final grid proportions and hero composition.
- Project-card image ratio and desktop/mobile treatment.
- Whether case studies use a sticky section index on wide screens.

Resolve these through a compact visual exploration and representative desktop/mobile page compositions before substantial frontend implementation.
