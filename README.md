# CasaNova Interiors — Static Website

A clean, responsive 3‑page interior design site (Home, Services, Contact).  
Built with **HTML, CSS, and vanilla JS** — no frameworks, no build steps.

## Structure
```
/index.html
/services.html
/contact.html
/css/style.css
/js/script.js
```

## Preview locally (no install)
Just open `index.html` in your browser.

> Tip: For a realistic test with proper routing and CORS, run a tiny local server:

### Option A — Python (already on macOS)
```bash
# macOS/Linux
cd path/to/site
python3 -m http.server 8000

# Windows (PowerShell)
py -m http.server 8000
```
Then go to http://localhost:8000

### Option B — VS Code Live Server (optional)
1. Open the folder in VS Code
2. Install **Live Server** extension
3. Right‑click `index.html` → *Open with Live Server*

## Notes
- Logo is an inline SVG placeholder (edit in each HTML file under the `<a class="logo">` block).
- Contact form is client‑only (no email is sent). Wire it to your backend or form service to make it live.
- All pages share the same header/footer and styles.
