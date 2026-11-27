# Matan Czuckermann: Portfolio

Personal portfolio site: a static, dependency-free page (HTML, CSS, vanilla JS) with a dark, terminal-inspired look.

## Structure

```
index.html     page content (about, experience, projects, personal, contact)
style.css      styling
script.js      typing effect + scroll reveal
assets/        your images (see below)
```

## Images

- `assets/photo.jpg` is the hero portrait (square, about 800x800 px). If it is missing, a simple person icon is shown instead.
- `assets/project-*.svg` are original illustrations for the project cards (drawn for this site, so no licensing concerns). To use a real screenshot instead, save it in `assets/` and change the `src` of that card's `<img class="card-art">` in `index.html` (16:9 images fit best).
- The small icons in Experience, Education and Personal are inline SVGs in `index.html`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy on GitHub Pages

1. Create a new public repo named `matczu-97.github.io` (this gives you the clean URL `https://matczu-97.github.io`). Any other name also works, with the URL `https://matczu-97.github.io/<repo-name>`.
2. Upload these files to the root of the repo's `main` branch.
3. In the repo go to **Settings > Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, then save.
4. The site goes live within a minute or two.

## Editing

- Projects live in the `<section id="projects">` block of `index.html`. Copy one `<article class="card">` to add another.
- The fencing and diving cards live in `<section id="personal">`.
- Colors are CSS variables at the top of `style.css` (`--accent`, `--accent-2`, `--bg`).
