# Editorial engineering — visual direction

**Decision:** Approved baseline, 28 December 2026.  
**Status:** Implemented as the first public UI pass; visual review and refinement remain open.

## Design intent

The portfolio should read like a considered engineering publication, not an agency landing page or a generic developer template. Technical substance is the visual content: project context, system boundaries, engineering decisions, implementation status, and inspectable evidence.

The design should feel calm, deliberate, precise, and current. It should not rely on decoration to create personality.

## Visual system

### Typography
- Geist is the primary display and body family.
- Geist Mono is reserved for metadata, section indexes, status labels, and technical annotations.
- Headlines use compact line-height and negative tracking; body copy remains comfortably readable.
- Avoid excessive font weights and all-caps paragraphs.

### Colour
- Light canvas: #F6F7F9
- Light primary ink: #171B24
- Light muted text: #626B7A
- Light accent: #3157C8
- Light rules: #DCE1E8 and #C8D0DC
- Dark canvas: #101318
- Dark primary ink: #F1F3F6
- Dark muted text: #A4ADBB
- Dark accent: #8DA7FF
- Dark rules: #303846 and #414C5D
- White surfaces are reserved for contained admin panels and focused controls.

Use the accent for navigation feedback, indexes, links, and small points of emphasis. Do not use large gradient fields, neon glow, or decorative colour blocks. Light is the default; the visitor can explicitly switch to dark mode. The choice is persisted in local storage.

### Layout and rhythm
- Desktop content width: approximately 1240px.
- Wide outer margins and generous vertical section spacing.
- Hero uses an asymmetric two-column composition: clear statement first, compact engineering-focus rail second.
- Selected projects are editorial rows, not a generic grid of identical cards.
- Case studies use a narrow metadata rail and a wider reading column.
- Fine rules and section indexes create hierarchy without heavy containers.
- Mobile collapses to a single column; project metadata and actions remain readable and reachable.

### Components
- Compact, sticky, rounded navigation surface.
- Large, left-aligned hero statement and two clear actions.
- Project rows with category, status, summary, technologies, case-study link, and verified deployment links.
- Case-study pages with overview, engineering focus, system shape, and explicit limitations.
- Capability list grouped by engineering responsibility rather than logo wall.
- Contact section with one clear action.
- Theme control available in desktop and mobile navigation.
- Admin UI uses a separate, restrained workspace shell with a sidebar and functional data panels.

## Motion and interaction

The old site used AOS fade/reveal classes. The replacement reproduces the behaviour rather than preserving the dependency.

- Use Intersection Observer to reveal below-the-fold content with a small upward translation and opacity transition.
- Animate only opacity and transform.
- Use a deliberate cubic-bezier easing curve; avoid linear or generic ease-in-out motion.
- Content is visible by default. JavaScript progressively enhances the reveal; if JavaScript is unavailable, the content remains visible.
- Respect prefers-reduced-motion and disable reveal transitions when requested.
- No scroll-jacking, animated terminal backgrounds, parallax, or motion that delays reading.
- Reveal wrappers must carry the .reveal class; without it, the pending/visible state selectors do not apply.

## Accessibility and responsive behaviour
- Semantic landmarks and ordered headings.
- Keyboard-operable navigation and controls.
- Visible focus states and adequate contrast in both themes.
- Theme control exposes its next action through an accessible label and pressed state.
- Meaningful link labels; external links identify their destination.
- Mobile navigation uses a native disclosure element.
- Test at narrow mobile, tablet, laptop, and wide desktop widths.
- Avoid fixed-height content sections and horizontal overflow.

## Explicitly avoid
- Generic neon gradients and glassmorphism as the dominant visual language.
- Large decorative code snippets that are not real project evidence.
- Skill logo walls and invented proficiency scores.
- Fake testimonials, client logos, user counts, or performance metrics.
- Screenshots presented as proof of backend workflow completion.
- Over-animated page transitions or content hidden when JavaScript fails.
