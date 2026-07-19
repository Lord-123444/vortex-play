# Refactor Plan (Marketing Site)

## Information gathered
- Current repo is a Hugo marketing site under `joysdk.com/en/`.
- Primary file: `en/index.html` (large single-file HTML with inline scripts for: lazy loading, video autoplay intersection observer, login redirect, search integration, swiper sync, drawer/overlay UI, contact form validation, word highlighting, language switching).
- Dependencies are mostly vendor assets (bootstrap/jquery/swiper/owl-carousel/animation/custom template scripts).

## Plan (no behavior changes)
1. **Freeze current behavior** by mapping every inline script function and the DOM selectors it uses.
2. Create modular JS files under `en/js/`:
   - `config.js` (baseURL/lang, API endpoints)
   - `dom.js` (DOM queries/helpers)
   - `lazy-media.js` (lazy images + lazy video)
   - `auth.js` (toLogin redirect)
   - `search.js` (Integrate form -> API call -> redirect)
   - `news.js` (Swiper wiring + list hover/click sync)
   - `drawer.js` (drawer/overlay open/close)
   - `contact.js` (validateForm + loading indicator)
   - `highlight.js` (highlightWords + about-us highlight)
   - `main.js` (entrypoint; orchestrates all modules)
3. Update `en/index.html`:
   - remove inline scripts (replace with `<script src="js/main.js" defer></script>`)
   - ensure global names used by markup (e.g. `onclick=toLogin()`) are preserved (either keep a minimal global export or change markup safely while keeping behavior).
4. HTML refactor (careful):
   - add semantic elements where possible (header/nav/main/section/footer)
   - remove/merge unnecessary wrappers only when it does not affect styling/layout
   - keep existing class names and IDs used by JS and CSS.
5. CSS refactor:
   - do not edit vendor/minified CSS.
   - choose `en/css/home_en.css` and/or `home.css` as the primary target.
   - reorganize into sections and introduce CSS variables (`:root{--...}`) for colors/spacing used repeatedly.
   - remove duplicated selectors where safe.
   - improve responsive behavior only when it doesn’t alter existing breakpoints visually.
6. Performance pass:
   - ensure event handlers are attached once (avoid duplicates)
   - use event delegation where applicable
   - ensure observers are disconnected when no longer needed
7. Verify:
   - open `en/index.html` directly (no build tooling)
   - validate no missing paths
   - check console errors (script loading, selectors)

## Files to modify
- `en/index.html`
- `en/js/*` (create modules + update entry)
- `en/css/home_en.css` and/or `en/css/home.css` (cleanup/variables)


