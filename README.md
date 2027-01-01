# Karandeep Arora — static website

Four supplied pages: `index.html`, `contact.html`, `blog.html`, `blog-details.html`. Nine additional article preview pages contain the supplied excerpts only; replace those templates when full articles are available. The 12 older blog articles and privacy policy retain their supplied external links.

## Deploy to GitHub Pages
1. Extract this ZIP. Upload **the contents** (including `index.html`, `assets`, `src`, `.nojekyll`) into your repository root and commit.
2. Repository Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
3. Open the Pages URL. All internal links are relative so project sites work under `/repository-name/`. No build or framework is required to publish the supplied output.

## Edit shared header/footer
Edit `src/partials/header.html` or `src/partials/footer.html`; then run `node build.mjs` (Node.js 18+; no npm install) and commit the regenerated HTML files. Shared styles are `assets/css/site-shell.css`, and shared menu/footer animation, clock and copy are `assets/js/site-shell.js`. Page source templates are in `src/pages/`; edit those rather than the generated root HTML when changing markup.

## Preview locally
Run `python3 -m http.server 8000` here and open http://localhost:8000/.

## Notes
The existing contact forms open email or WhatsApp drafts; no server or database is included. Original external blog image URLs remain online dependencies; their availability was not confirmed. Embedded supplied images were extracted into `assets/images/`. Existing live canonical metadata is retained for the original site. Review canonical URLs before publishing to a permanent different domain.

## Services and FAQ refinement

Added services.html and faq.html, with shared editorial.css and editorial.js. Shared navigation now points to both dedicated pages. Original hourly rates were retained; new AI/mobile offerings have no invented rate. New FAQ answers describe discussion of terms rather than fixed commercial policies; confirm before publishing. Project images use the supplied external URLs with a visible fallback; live availability was not verified.

## Shared 1600px layout
All 16 pages load `assets/css/layout-width.css`. The main layout, header and footer use a common 1600px maximum **content** width (excluding side gutters); full-width backgrounds are preserved. Article text retains its narrower readable measure. The latest standalone blog, article detail and preview demo are also included in `src/pages/` so the build does not discard their refinements.

To publish from this extracted Git repository, run `node build.mjs`, `git status`, `git add -A`, `git commit -m "Standardize site layout to 1600px"`, then `git push origin main`. If the remote has changed, integrate those changes before pushing; do not force-push.

## Latest update
Added about.html to the menu. Page containers use a 1600px maximum. The nine short blog pages now use the blog details layout (excerpt only until full text is added). The preview demo page was removed.
