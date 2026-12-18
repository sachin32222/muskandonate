# Architecture and design

## Design direction
Reproduce the supplied Softfocus landing page rather than reinterpret it. Its visual language is a soft-focus editorial product site: pale mineral backgrounds, near-black typography, atmospheric photography, oversized restrained display type, softly rounded glass-like cards, subtle hairline dividers, and quiet motion.

- **Core principles:** preserve original content; let photography lead; keep controls quiet and tactile; make every original interaction work.
- **Color philosophy:** warm ivory and cool mist neutrals, ink text, and photographic color; the dark theme uses deep charcoal and softened white.
- **Layout paradigm:** long editorial narrative with wide image spans, split-copy sections, numbered demos, product cards, and compact footer navigation.
- **Signature elements:** giant lowercase Softfocus wordmark; floating translucent media chips; thin-pill controls with small circular arrow discs.
- **Interaction philosophy:** gentle direct manipulation and low-friction navigation; carousels and theme/pricing toggles keep their state visible.
- **Animation:** soft fades and small vertical shifts on entry; slow image drift; controlled, reduced-motion-aware transitions. Avoid loud or springy motion.
- **Typography system:** geometric sans-serif UI and copy with a large light display face, tight headline tracking, modest line lengths, and deliberately tiny utility labels.
- **Brand essence:** an image-making model for people who think in drafts; thoughtful, tactile, assured.
- **Brand voice:** quiet, direct, craft-focused. Preserve source copy verbatim, including “Start soft, end in focus.” and “Made for people who think in drafts.”
- **Wordmark:** spaced lowercase “softfocus” as a simple text mark.
- **Signature brand color:** mist grey #E7EBE9, with deep ink #17191B.

## Architecture
A small Vite + React single-page site with local project assets in `public/images`, semantic section markup in `src/App.jsx`, and global/component styling in `src/styles.css`. Interaction state is local React state: gallery carousel, use-case carousel, testimonial carousel, monthly/yearly pricing, FAQ disclosure, theme preference, range controls, and newsletter response. There is no backend requirement; navigation and contact links remain client-side/hash/mailto. `public/manus-routes.json` declares the single root route. The Vite server listens on port 3000 for managed Preview.
