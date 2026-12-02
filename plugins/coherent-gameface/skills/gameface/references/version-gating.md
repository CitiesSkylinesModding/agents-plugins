# Version-gating: does the game have feature X?

The docs describe the latest Gameface only; a game's embedded Cohtml moves only when the game updates, so it sits behind them.
Gate every feature claim through this file, then probe the running game when one is connected.

<!-- timeline-ceiling: 3.3.1 -->
<!-- lts-ceiling: 2.2.13 -->

The timeline below is immutable history, current through **Gameface 3.3.1 (November 2026)**, and on the 2.2 LTS line through 2.2.13 (November 2026).
For claims about anything newer, fetch the live changelog (procedure below).
Repo-side, `mise skills:check-changelog` diffs each ceiling marker against its live changelog page.

## Detect the game's version

- `game_status` reports the engine version: the CDP endpoint's `GET /json/version` answers with `Browser: "Cohtml/x.y.z"` style values.
- Page JS has no version global, but `navigator.userAgent` carries the version in an undocumented, stable shape: `Cohtml/<version> (<platform>; Native) cohtml/<version> (Coherent Labs)`, which `/cohtml\/([\d.]+)/i` parses (verified on the reference target, whose platform slot reads `Windows`).
  (VOLATILE: whether the `userAgent` still takes that shape — `navigator.userAgent` through `game_eval` against the running target.)
  It is the one version probe a page-context script can reach, and it answers which engine, never which features: feature-detect those.
  Handy probes for `game_eval`:
  - `typeof ResizeObserver` defined: >= 1.47
  - `'attributeStyleMap' in HTMLElement.prototype`: >= 1.51 (it is NOT on `Element.prototype`)
  - `'append' in Element.prototype`: >= 1.56
  - `'attachShadow' in Element.prototype`: >= 1.61
  - whitespace text nodes present in `childNodes`: >= 2.2
  - `box-sizing: content-box` surviving a style round-trip: >= 3.0
  - `justify-content: space-evenly` surviving a style round-trip: >= 3.1.1
  - `'scrollTo' in document.createElement('div')`: >= 3.2.1

  (VOLATILE: these probe-to-version thresholds, and which releases above the target still lack a discriminating probe — the feature changelog at `changelog/feature/`.)
- `CSS.supports` does not exist (the changelog never mentions it; the `CSS` global is the Typed OM unit factories, `CSS.px(4)` and friends).
  Feature-detect CSS with a style round-trip: `el.style.setProperty(prop, value)` then read it back; the parser rejects unsupported declarations, so they read back empty.
  The round-trip proves the parser accepts the declaration, not that rendering implements it; pair it with the changelog.
- Distinguish engine APIs from the game's own polyfills with `String(fn)`: engine-provided functions print `[native code]`, polyfills print JS source.
  The reference target's bundle polyfills `window.postMessage`, so a bare `typeof` probe there measures the game, not the engine.
  (VOLATILE: whether the target's bundle still carries that polyfill — `String(window.postMessage)` through `game_eval` against the running target.)

## The lookup procedure

1. Fetch the feature changelog at `changelog/feature/`: one page, every feature release from 1.0 to current, newest first, one `## Version N` heading per release.
2. Search the feature name and its synonyms across ALL row categories.
   Genuine web-platform additions hide under Enhancement and API rows, not only Feature rows.
   Skip engine-suffixed rows (FeatureUnity, EnhancementUnreal Engine) unless targeting that engine.
3. The heading above the first match is the introducing version.
   The game has the feature iff introducing version <= game version (dotted numeric comparison: 1.9 < 1.47 < 1.64 < 2.0 < 3.0).
4. Keep scanning newer releases: features ship partial and get completed, reworked, renamed, or removed later (`position: fixed` added 1.14 then redone properly in 1.56; custom elements V0 removed in 1.52.1; flex `gap` behind a flag in 2.0.0, real in 2.2.0).
5. A feature absent from the entire changelog almost certainly does not exist; confirm in the support tables.
6. JS language features are gated by V8, not the changelog (see the V8 section below).

LTS branches (`changelog/lts/`) continue a line after a new major ships (1.69.2-1.69.8, 2.2.4 onward), mostly fixes with some backported features; both changelog pages share the history below the branch point.
A game on an LTS branch searches the LTS page too: a backport lands there under a lower version than its feature-page heading, and that lower version is the one step 3 compares.
Per-release notes exist as separate pages only for >= 1.42 (`releases/release_<VERSION>/`).

## Milestones timeline

Web-platform focus; C++-only changes omitted.
Dates are release dates.

### 1.0 to 1.13 (Dec 2018 to Mar 2021)

- **1.1.0** (Feb 2019): CSS custom properties `var()`, `!important`, `calc()`, `::selection`, `:root`, multiple `background-image` values.
- **1.2.0** (Apr 2019): CSS transitions, `pointer-events`, CSS cursors, built-in copy/paste for selections and inputs (DOM clipboard events stay unfired), text selection on all elements.
- **1.2.2** (May 2019): `:active`, `visibility`, `data-bind-html`.
- **1.3.0** (Jun 2019): custom data-binding attributes, `engine.whenReady`, `touchmove`.
- **1.3.2** (Sep 2019): `change` event on input fields, `<pre>`.
- **1.4.1** (Nov 2019): `document.elementFromPoint`/`elementsFromPoint`, `text-overflow`, `white-space`, experimental dynamic data binding.
- **1.4.2** (Dec 2019): `async`/`defer` script attributes per standard.
- **1.6.1** (Feb 2020): WebSockets (still requires game-side transport wiring).
- **1.8.0** (Apr 2020): experimental inline text layout (later `cohinline`).
- **1.10.0** (Oct 2020): custom elements V1 upgrading; all HTML tags drawable/stylable.
- **1.12.0** (Nov 2020): `text-stroke`, complex-script text layout (Arabic and similar).
- **1.12.4** (Feb 2021): `font-weight` property, XHR `timeout`.
- **1.13.1** (Mar 2021): V8 8.8 on Windows, font preloading, embedded last-resort font.

### 1.14 to 1.40 (Apr 2021 to May 2023)

- **1.14.0** (Apr 2021): `position: fixed` (first attempt), HTML/CSS preloading APIs, single-frame page load, `customElements.whenDefined`.
- **1.14.1** (May 2021): `clip-path`, `rotate3d`/`translate3d`.
- **1.15.0** (Jun 2021): inline SVG.
- **1.17.0** (Sep 2021): all custom properties/attributes renamed with the `coh-` prefix.
- **1.18.2** (Oct 2021): `:first-child`/`:last-child`/`:only-child`/`:nth-child()` (structural pseudo-classes exist only from here), `backdrop-filter`, BigInt binding.
- **1.19.0** (Nov 2021): `::before`/`::after` (only from here).
- **1.20.0** (Dec 2021): canvas `measureText`, `innerHTML`/`outerHTML` getters.
- **1.22.1** (Jan 2022): Inspector Network panel.
- **1.24.1** (Feb 2022): `<form>` polyfill, JS sampling profiler in the Inspector.
- **1.25.1** (Mar 2022): binary WebSockets.
- **1.26.0** (Apr 2022): **V8 9.4** (the last recorded V8 bump), `unhandledrejection`, `image-rendering`, `caret-color`.
- **1.27.0** (May 2022): `DOMContentLoaded` (only from here), `animationstart`, `transitionstart`, `propertyName`/`animationName` on events.
- **1.29.2** (Jun 2022): CSS parser recovers after invalid rules.
- **1.34.0** (Nov 2022): window `error` event on V8 platforms.
- **1.34.2** (Nov 2022): `text-decoration` family, `text-underline-offset`/`-position` (text-decoration exists only from late 2022; at the reference target's baseline, `text-decoration-style` accepts only `solid`).
  (VOLATILE: which `text-decoration-style` values the target accepts — a `game_eval` style round-trip against the running target.)
- **1.35.0** (Dec 2022): dynamic `import()` and `import.meta.url`.
- **1.37.0** (Feb 2023): VS Code debugging, `movementX`/`movementY`, multi-argument `classList.add/remove`.
- **1.39.0** (Apr 2023): `animationiteration`/`animationcancel`/`transitionrun`/ `transitioncancel`.
- **1.40.0** (May 2023): base64 data-URI images.

### 1.42 to 2.2.12.3 (Jun 2023 to Nov 2026), the reference target's range

(VOLATILE: this range's upper bound, and the baseline note under its last release — the `gameface` skill's baseline line.)

- **1.42.0** (Jun 2023): SVG `<image>` element, linear-color rendering pipeline.
- **1.43.0** (Jul 2023): HTML `<template>` element, `CSSStyleDeclaration.removeProperty`.
- **1.44.0** (Aug 2023): `Element.remove()` (only from here); V8 on every platform.
- **1.45.0** (Sep 2023): `queueMicrotask`, conic gradients as background-image, Lottie.
- **1.47.0** (Nov 2023): `ResizeObserver`, modern space-separated `rgb()` syntax.
- **1.48.0** (Dec 2023): flex longhand properties.
- **1.49.0** (Dec 2023): WAAPI `finish`/`cancel`/`commitStyles`; stringified property values lose trailing zeros (breaks string comparisons).
- **1.50.0** (Feb 2024): `Touch`/`TouchEvent` constructors, screenshot capture via the DevTools protocol (`Page.captureScreenshot`), `backface-visibility`.
- **1.51.0** (Mar 2024): CSS Typed OM (`attributeStyleMap`), custom media features.
- **1.52.1** (Apr 2024): custom elements V0 API removed; live `HTMLCollection` for `getElementsByTagName/ClassName`.
- **1.54.0** (Jun 2024): `clientTop/Left/Width/Height` and `getClientRects()` (only from here).
- **1.55.0** (Jul 2024): async style solving (style resolving moved off Advance); animation end events fire one frame later.
- **1.56.0** (Aug 2024): `element.append()`, `position: fixed` proper support, CSS unloading.
- **1.57.0** (Sep 2024): media types `all`/`print`/`screen` tolerated in parsing (the docs still recommend feature-only queries), `$0`-`$4` in the Inspector console.
- **1.58.0** (Sep 2024): `auxclick`, Simple Opacity (`coh-simple-opacity`), boolean media queries and the `not` keyword.
- **1.60.0** (Nov 2024): at-rules obey cascade order (BREAKING for old stylesheets).
- **1.61.0** (Dec 2024): **Shadow DOM**, `<slot>`, `::slotted`, `:host`, COLRv0 color emoji, safe data binding.
- **1.63.0** (Jan 2025): `addEventListener` options objects (`{once, ...}`), COLRv1 emoji.
- **1.64.0** (Mar 2025): data-binding synchronization optimizations.
- **1.65.0** (Apr 2025): inline ES6 modules (`<script type="module">` with inline body), `rem` units in SVG lengths.
- **1.67.0** (Jun 2025): WebP images, `::part`/`exportparts`, `CharacterData.before/after`, SVG `pathLength`.
- **1.68.0** (Jul 2025): blending UI with game content, `white-space: nowrap` grouping.
- **1.69.0** (Aug 2025): rewritten high-performance `backdrop-filter`.
- **2.0.0** (Oct 2025): flex `gap` behind the `--use-compatibility-yoga` flag, int64-to-BigInt binding modes, `setInterval` default delay 0, large `el.style` standardization pass.
- **2.2.0** (Dec 2025): **`aspect-ratio` CSS property**, new flex algorithm with real `gap`, `@starting-style` and discrete-property transitions (`display` animates), `vertical-align: baseline`, whitespace nodes join the DOM (BREAKING for `childNodes` counts), `<img>` keeps its natural aspect ratio by default (layout-changing), `color(srgb ...)` replaces `coh-scrgb`, Svelte 5 support.
- **2.2.1** (Jan 2026): `data-bind-class-toggle` applies when the class is already on the element.
- **2.2.2** (Feb 2026): flex wrapping fixed for `flex-direction: row` with `flex-wrap: wrap`; a warning for event triggers with no JS or C++ handler.
- **2.2.3** (Apr 2026): data-binding and `data-bind-value` performance, binding arrays of map elements to JS fixed.

From 2.2.4 the 2.2 line continues on the LTS page (`changelog/lts/`) while the feature page moves to 3.0.
An LTS row gates a 2.2-line game only; a 3.x game takes the same change from the 3.x row that carries it.

- **2.2.4** (May 2026, LTS): flex `gap` no longer leaves extra trailing space, `text-stroke` width applies when styled dynamically.
- **2.2.5** (May 2026, LTS): long complex selectors with a descendant combinator match reliably.
- **2.2.7** (Jun 2026, LTS), backported from 3.0.2: numeric comparisons in custom media features, repeated expressions, model getters and side-effecting expressions evaluated once per synchronization, single-flex-child height and `:after` layout fixes.
- **2.2.9** (Aug 2026, LTS): the `border` shorthand without a width parses.
- **2.2.11** (Oct 2026, LTS): an appended `<link>`'s `load`/`error` events no longer fire in the same JS call stack (backported from 3.1.3).
- **2.2.12** (Oct 2026, LTS): crash fixes; slotted Shadow DOM content survives an ancestor's `display: none` round trip.
- **2.2.12.3** (Nov 2026, LTS): V8 security fixes (CVE-2022-4147, `Map` hardening), the changelog recording no V8 bump.
  **The reference target's baseline release; the `gameface` skill's baseline line states the exact version it ships.**

### Above the reference target (absent from it unless a row names its 2.2-line backport)

(VOLATILE: where the target's version now falls in this list — the `gameface` skill's baseline line, against the feature changelog at `changelog/feature/` and the LTS changelog at `changelog/lts/`.)

- **2.2.13** (Nov 2026, LTS), backported from 3.3.1: the PC inspector bound to 127.0.0.1 with `Host`/`Origin` header validation and UUID target ids, the 512-level DOM depth cap, `engine.*` handlers protected against foreign receivers, text measurement and RTL wrapping fixes.
- **3.0.0** (Apr 2026): **`box-sizing: content-box`** (before 3.0 everything is effectively border-box), auto margins in flex, web-standard flex mode, dynamic SDF text, compatibility-flags system.
- **3.0.2** (Jun 2026): numeric comparisons in custom media features, data-binding expressions and model getters evaluated once per synchronization (both on the 2.2 line from 2.2.7).
- **3.1.1** (Jul 2026): `space-evenly` for `justify-content` and `align-content`, full `pointer-events` support, `elementFromPoint`/`elementsFromPoint` also return SVG nodes, shape-based hit testing for SVG, linear rendering pipeline deprecated (gamma with sRGB is now the default, so a game still authored for linear needs migrating).
- **3.1.3** (Sep 2026): an appended `<link>`'s `load`/`error` events no longer fire in the same JS call stack (on the 2.2 line from 2.2.11); unsupported-CSS logs carry file locations in Debug and Development builds.
- **3.1.4** (Oct 2026): `load` event order between the document and `<link>` elements fixed.
- **3.2.1** (Oct 2026): `var()` fallback values, `color-mix()` in sRGB, `round()`/`min()`/`max()`/`clamp()`, `hsl()`/`hsla()` colors, the CSS `contain` property (already parses at 2.2.12.3, its effect unverified), smooth scrolling (`element.scrollTo`, `scroll-behavior`), `filter` on SVG elements, `coh-layer` persistent layers, `:host` inside complex selectors, optional extra arguments to `setTimeout`/`setInterval`, `em` inside `calc()` resolving against the element's own font size, a 2px user-agent `border-width` on `<textarea>`, `<input>` and `<button>`.
- **3.1.4.5** (Nov 2026): V8 security fixes (CVE-2022-4147, `Map` hardening; on the 2.2 line from 2.2.12.3); the changelog records no V8 bump.
- **3.3.1** (Nov 2026): binding of arbitrary-precision integers, with `ViewSettings::SupportValueTypeBigInt` choosing whether native code receives a BigInt as `VT_BigInt` or `VT_Object`; `em` inside custom expressions recalculates when the font size changes; layout recalculates on a resize that changes nothing else; V8 security fixes, with no V8 bump (on the 2.2 line from 2.2.12.3); and, on the 2.2 line from 2.2.13: DOM tree depth capped at 512 levels, text measurement at constrained widths and unidirectional RTL wrapping fixed, native `engine.*` handlers protected against foreign receivers through `call`/`apply`, the PC inspector bound to 127.0.0.1 with `Host` and WebSocket `Origin` header validation and UUID target ids instead of sequential ones.

## Never existed (as of the ceiling above)

(VOLATILE: whether a release above the ceiling introduced any of these — the feature changelog at `changelog/feature/`, against the timeline-ceiling marker.)

CSS Grid, `:has()`, `:is()`/`:where()`, `fetch()`, `IntersectionObserver`, `position: sticky`, `requestIdleCallback`, Web Workers, `<dialog>`, `<iframe>`, `<audio>`, `contenteditable`.
Present since before 1.0 and safe at any version: `MutationObserver`, `XMLHttpRequest`, `history`, canvas 2D basics, CSS animations/keyframes.

## V8 (the JS language ceiling)

V8 9.4 since Cohtml 1.26 (Apr 2022); the changelog records no later bump through 3.3.1.
V8 9.4 is roughly ES2021: optional chaining, nullish coalescing, `WeakRef`, `Promise.any`, logical assignment, `String.replaceAll`, and `Array.at` all work.
Newer than 9.4 and therefore missing: `Array.findLast`, `structuredClone`, `Object.groupBy`, `Array.fromAsync`.
Console platforms historically ran other VMs; V8 runs everywhere since 1.44.

## Breaking changes worth knowing

(VOLATILE: the breaking changes of releases above the ceiling — the feature changelog at `changelog/feature/`, against the timeline-ceiling marker.)

- **1.17**: custom properties/attributes renamed with the `coh-` prefix.
- **1.49**: stringified property values lose trailing zeros.
- **1.52.1**: custom elements V0 API removed.
- **1.55**: style solving moved off Advance; animation end events fire one frame later.
- **1.60**: at-rules obey cascade order (old stylesheets relying on the bug break).
- **2.0.0**: `el.style` standardization (computed `animation-delay` becomes `0s`, `steps(1)` form, non-standard `percent` property removed, `style.prop = null` clears).
- **2.2.0**: whitespace nodes join the DOM (`childNodes` indices shift), BODY scroll redirects to HTML per standard, `<img>` natural aspect ratio by default, `coh-scrgb` replaced by `color(srgb ...)`.
- **3.0.0**: compatibility-flags system introduced (per-game legacy toggles, removed at the next major); several deprecated font and view APIs removed.
- **3.0.2** (2.2.7 on the 2.2 line): complex data-binding expressions with side effects, and the model getters they call, run once per synchronization, where code could rely on one run per use.
- **3.1.3** (2.2.11 on the 2.2 line): an appended `<link>`'s `load` and `error` events fire asynchronously, where code could rely on them firing during `appendChild`.
- **3.2.1**: `em` inside `calc()` resolves against the element's own font size outside `font-size`; `<textarea>`, `<input>` and `<button>` get a 2px user-agent `border-width`.
- **3.3.1** (2.2.13 on the 2.2 line): the PC inspector listens on 127.0.0.1 only and checks `Host` and WebSocket `Origin` headers; its targets carry UUIDs instead of sequential ids, so a client resolves its target from `/json/list` rather than assuming `page/0`.

## Worked example: the reference target

The reference target embeds the version the `gameface` skill's baseline line states (confirm with `game_status`).
Everything at or below that version applies: Shadow DOM (1.61), `addEventListener` options (1.63), CSS Typed OM (1.51), `ResizeObserver` (1.47), `<template>` (1.43), proper `position: fixed` (1.56), CDP screenshots (1.50), inline `<script type="module">` bodies (1.65), WebP and `::part`/`exportparts` (1.67), flex `gap` (2.2), the `aspect-ratio` property (2.2), `@starting-style` and discrete transitions (2.2), whitespace nodes in `childNodes` (2.2), numeric comparisons in custom media features (2.2.7), asynchronous `load`/`error` events on an appended `<link>` (2.2.11), and slotted content surviving an ancestor's `display: none` round trip (2.2.12).
Absent, so design around them: `box-sizing: content-box` (3.0), flex auto margins (3.0), and `space-evenly` for `justify-content`/`align-content` (3.1.1).
(VOLATILE: which features sit in the present list and which in the absent one — the `gameface` skill's baseline line, against the feature changelog at `changelog/feature/` and the LTS changelog at `changelog/lts/`.)
