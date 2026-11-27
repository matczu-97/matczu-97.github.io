# Matan Czuckermann: Portfolio

Personal portfolio site: a static, dependency-free page (HTML, CSS, vanilla JS) with a dark, terminal-inspired look.

## Structure

```
index.html     page content (about, experience, projects, personal, contact)
style.css      styling
script.js      typing effect + scroll reveal
assets/        your images (see below)
```

## Add your images

Create an `assets/` folder and save pictures with these exact names. Any that are missing show a dashed placeholder showing the expected file name.

| File | Where it appears |
| --- | --- |
| `photo.jpg` | hero portrait (square, ~600x600 px). Falls back to an "MC" badge |
| `about.jpg` | About section |
| `experience.jpg` | wide banner above Experience (about 21:8) |
| `education.jpg` | Education entry |
| `project-qssl.jpg`, `project-job-agent.jpg`, `project-eeg.jpg`, `project-shell.jpg`, `project-cems.jpg` | project cards (16:9) |
| `fencing.jpg`, `diving.jpg` | Personal section cards (16:9) |

Pictures are cropped to fit, so landscape images around 1200 px wide work best. To hide every slot that has no picture yet, change `<body>` to `<body class="hide-empty">` in `index.html`.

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
