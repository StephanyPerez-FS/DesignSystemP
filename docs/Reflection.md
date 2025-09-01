Balancing consistency with platform-native

I kept the brand consistent (colors, spacing, type scale, and component APIs) and let each platform “be itself” with interactions.

Buttons: same variants (primary/secondary/ghost) everywhere. iOS gets haptics + opacity, Android gets ripple, web gets hover + focus ring + pointer cursor.

Navigation: same info architecture, different patterns. Bottom tabs on mobile, split/rail on tablet, top bar + sidebar on desktop.

All of this was driven by tokens so I’m not copy-pasting styles per platform.

What was hardest

Getting behavior right across platforms, not just the visuals.

Keyboard + screen reader support took the most time (focus order, focus trap in modals, ESC/Enter behavior, tab cycling, arrow keys).

Making touch, mouse, and keyboard all feel first-class.

Performance: responsive checks and conditional rendering can cause extra re-renders. I pushed state up, memoized token lookups, and kept component props stable so switching layouts didn’t thrash the tree.

The component that needed the most platform tweaks

Modal, no contest.

Mobile = bottom sheet (drag to close, safe area, springy motion, respects back gestures).

Desktop/web = centered dialog (focus trap, aria-modal, ESC to close, click-outside, hover/focus feedback).

Same API for both, but totally different presentation and motion. Getting that to feel “native” while still acting like one component was the most work.

If I had more time, I’d…

Docs + playground. Ship an interactive docs site (Storybook/Expo Storybook) that shows mobile/tablet/desktop frames side-by-side, with live props and code snippets. Also good for visual regression.

Accessibility automation. Add axe-core on web, plus simple scripted VoiceOver/TalkBack flows for Button, Input, Modal, and Nav. Include tests for keyboard nav + focus order.

More in tokens, less in components. Move motion presets, focus ring styles, and density into tokens so components have fewer Platform.OS branches.

Perf guardrails. Set budgets (bundle size, frame timing), add CI checks, virtualize long lists by default, and use Reanimated only where it truly helps interaction smoothness.

DX polish. A small “code export” panel for each demo, lint rules to keep component APIs identical across platforms, and examples that double as tests.

TL;DR: I kept the brand the same, but I didn’t force identical UI everywhere. The system is consistent; the interactions are native. That balance is what made the app feel right on phone, tablet, and desktop.
