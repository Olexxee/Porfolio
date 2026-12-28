# Visual Direction — Editorial Engineering

**Decision:** Adopt an editorial engineering direction for the portfolio. The visual baseline below is approved for the first implementation and can be refined after preview review.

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
- Use Geist Sans for display, body copy, navigation, forms, and interface controls. Use weight, scale, and spacing rather than mixing unrelated font families.
- Use Geist Mono for metadata, technology labels, architecture annotations, code samples, and technical details.
- Establish a deliberate type scale with responsive clamp-based sizing and comfortable line lengths.

### Color
- Use a cool, near-white canvas (#F6F7F9) and near-black ink (#171B24).
- Use one controlled cobalt accent (#3157C8) for links, selected states, and key actions.
- Use cool muted text (#626B7A) and restrained separators (#DCE1E8).
- Reserve semantic colors for status (implemented, in progress, planned, experimental); never rely on color alone to convey status.
- Avoid multi-stop gradients, neon glows, and large decorative color fields.
- Verify the final palette against WCAG 2.2 AA contrast requirements.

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

Recreate the preferred slide-in/reveal behaviour with Motion's whileInView API (from motion/react) and CSS:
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

- Final grid proportions and hero composition.
- Project image ratio and desktop/mobile treatment.
- Whether case studies use a sticky section index on wide screens.

Resolve these through a compact visual exploration and representative desktop/mobile page compositions before substantial frontend implementation.


## 9. Initial implementation tokens

| Token | Value | Use |
|---|---|---|
| Display and body type | Geist Sans | Headlines, paragraphs, navigation, form controls |
| Technical type | Geist Mono | Metadata, labels, code, architecture annotations |
| Canvas | #F6F7F9 | Page background |
| Primary ink | #171B24 | Main text and headings |
| Muted ink | #626B7A | Supporting text |
| Accent | #3157C8 | Links, primary actions, selected states |
| Separator | #DCE1E8 | Structural rules and dividers |
| Content width | 1240px maximum | Main editorial grid |
| Desktop page gutter | 48px | Outer page spacing |
| Mobile page gutter | 20px | Outer page spacing |
| Section spacing | 96–144px desktop; 64–88px mobile | Vertical rhythm |
| Corner system | 0px public editorial surfaces; 8px admin controls; pill primary actions | Consistent shape language |

Use a single light theme for the public site. Do not introduce a dark section midway through the page. Admin screens may use the same semantic tokens with a denser, utilitarian layout. All colors must be checked for actual contrast ratios before release.
