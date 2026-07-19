# Refactor TODO

- [ ] Step 1: Re-audit `joysdk.com/en/index.html` inline scripts and required dependencies (vendor scripts/styles).
- [ ] Step 2: Propose edit plan: split inline JS into `joysdk.com/en/js/` modules and reorganize HTML structure without changing layout.
- [ ] Step 3: Propose CSS cleanup plan (sectioning, CSS variables) while preserving visuals; do not touch vendor/minified CSS.
- [ ] Step 4: Create new clean entry JS files and update `en/index.html` to use them.
- [ ] Step 5: Refactor HTML markup in `en/index.html` for semantics/readability while preserving class hooks.
- [ ] Step 6: Refactor CSS (likely `en/css/home_en.css` or `en/css/home.css`): dedupe, variables, responsive fixes.
- [ ] Step 7: Ensure all paths resolve and `en/index.html` works when opened directly.
- [ ] Step 8: Review for performance (lazy loading, DOM ops, event listeners) and prevent memory leaks.
- [ ] Step 9: Present final folder structure and provide complete modified files.
