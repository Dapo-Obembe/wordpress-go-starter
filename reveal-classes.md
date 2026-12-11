# Scroll Reveal Classes

Scroll reveals are included in the theme bundle. The shared observer starts from
`src/js/app.js`, and the styles are in `src/css/components/reveal.css`; no
separate asset entry is needed. Vite builds them into `assets/dist/app.js` and
`assets/dist/app.css`, which are loaded by `theme.json`.

## Add a reveal

In the block editor, select a block, open **Advanced**, and add a class under
**Additional CSS class(es)**. If editing a Go template directly, add the same
class to the element's `class` attribute:

```html
<section class="reveal-up">...</section>
```

Reveals run once when the element enters the viewport. HTMX-loaded content is
observed automatically. For other dynamically inserted content, import
`observeReveal` in the relevant source module and call it with the inserted
container:

```js
import { observeReveal } from "./components/reveal.js";

observeReveal(container);
```

## Classes

| Class                                         | Effect                                                   |
| --------------------------------------------- | -------------------------------------------------------- |
| `reveal`, `reveal-up`                         | Fade in while moving up (the default).                   |
| `reveal-down`                                 | Fade in while moving down.                               |
| `reveal-left`                                 | Slide in from the left.                                  |
| `reveal-right`                                | Slide in from the right.                                 |
| `reveal-fade`                                 | Fade in without movement.                                |
| `reveal-zoom`                                 | Fade in while scaling up slightly.                       |
| `reveal-fast`                                 | Use a 350ms animation instead of the 600ms default.      |
| `reveal-slow`                                 | Use a 900ms animation.                                   |
| `reveal-delay-100` through `reveal-delay-600` | Delay the animation by the named number of milliseconds. |
| `reveal-stagger`                              | On a parent, reveal its direct children in sequence.     |
| `reveal-step-fast`                            | With `reveal-stagger`, use a 50ms gap between children.  |
| `reveal-step-slow`                            | With `reveal-stagger`, use a 140ms gap between children. |

Combine classes with spaces, for example `reveal-left reveal-slow` or
`reveal-up reveal-delay-200`. Put `reveal-stagger reveal-step-slow` on the
wrapper, not on each child. Staggering supports the first 11 child positions;
later children use the same delay as the eleventh.

## Accessibility and preview

With JavaScript disabled or reduced motion enabled, all content remains visible
without animation. Reveal classes are also forced visible and static inside
`.editor-styles-wrapper`, so animation only appears on the live page.

Use reveals sparingly, especially near the top of a page. Avoid hiding the main
heading or banner, since those should appear immediately.
