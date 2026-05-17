# Akvira Naturals

Marketing site for **Akvira Naturals** — stone-ground Indian spices (red chilli, coriander, turmeric). Built with plain HTML, CSS, and JavaScript (no build step).

## Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- **Optional:** A local HTTP server (recommended for the best experience)

## Project structure

```
AKVIRA NATURALS/
├── index.html          # Main page
├── css/
│   ├── style.css       # Layout and components
│   ├── animations.css  # Motion and effects
│   └── responsive.css  # Breakpoints
├── js/
│   ├── main.js         # Nav, scroll, interactions
│   ├── cursor.js       # Cursor glow
│   ├── reveal.js       # Scroll reveal
│   └── tilt.js         # Product card tilt
└── assets/
    └── images/         # Product images (chilli, coriander, turmeric)
```

Place product images in `assets/images/`:

- `chilli.png`
- `coriander.png`
- `turmeric.png`

## How to run

### Option 1 — Local server (recommended)

From the project folder, start a simple server and open the URL it prints.

**Python 3**

```bash
cd "AKVIRA NATURALS"
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

**Node.js** (one-off, no install if you have npm)

```bash
cd "AKVIRA NATURALS"
npx --yes serve .
```

Or with a fixed port:

```bash
npx --yes serve . -l 8080
```

**PHP** (if installed)

```bash
cd "AKVIRA NATURALS"
php -S localhost:8080
```

### Option 2 — Open the file directly

Double-click `index.html`, or drag it into your browser.

> Some browsers restrict certain features over `file://`. If anything looks broken, use **Option 1** instead.

### Option 3 — VS Code / Cursor Live Server

1. Install the **Live Server** extension.
2. Right-click `index.html` → **Open with Live Server**.

## Stopping the server

In the terminal where the server is running, press `Ctrl+C`.

## Tech stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox)
- Vanilla JavaScript
- Google Fonts: Cormorant Garamond, Jost

## License

All rights reserved unless otherwise noted by the project owner.
