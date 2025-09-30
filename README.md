# Helping Hand – Static Website

A modern, responsive landing site for a non-profit/community initiative. Built with semantic HTML, modern CSS, and vanilla JS for interactivity.

## Run Locally

Open `index.html` directly in your browser, or serve with a local server to enable smooth scrolling and better caching:

```bash
# Option 1: PowerShell (Windows)
Start-Process msedge index.html

# Option 2: Node http-server (if installed)
# npm i -g http-server
http-server -p 8080
# Then open http://localhost:8080
```

## Customize
- Update colors, spacing, and radii in `styles.css` under `:root` variables.
- Replace hero/background imagery: `styles.css` `.photo` background URL.
- Swap icons/emojis in `index.html` under Programs and Brand.
- Replace `assets/logo.svg` and `assets/favicon.ico` with your brand assets.
- Edit counters by changing `data-count-to` values in `index.html`.

## Structure
- `index.html` – markup with sections: Hero, About, Programs, Impact, Stories, Contact, Footer
- `styles.css` – theme, layout, components, animations
- `script.js` – nav toggle, smooth scroll, counters, carousel, form demo
- `assets/` – images, icons, brand

## Notes
- Form is demo-only; wire it to your backend or services (e.g., Formspree/Netlify).
- Images use Unsplash and emojis as placeholders—replace for production.



