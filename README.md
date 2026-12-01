# mtwomack.dev

The source for [mtwomack.dev](https://mtwomack.dev), built with [Hugo](https://gohugo.io).

## Preview on your computer

1. Install Hugo once: `winget install Hugo.Hugo.Extended` on Windows, `brew install hugo` on a Mac.
2. In this folder, run `hugo server -D` and open http://localhost:1313. Pages reload as you save.

`-D` includes drafts, such as the page at /style-check/ for checking how text, math, and figures look.

## Where things are

| To change | Edit |
|---|---|
| The pages in the sidebar | `hugo.toml`, under `[[menus.main]]` |
| The line under your name, email, profiles | `hugo.toml`, under `[params]` |
| Research interests (home page, under your name) | `content/_index.md` |
| Publications and theses (home page) | `data/publications.yaml`: title, coauthors, status, arXiv ID, and the abstract that opens with a click |
| Teaching and fellowships | `data/teaching.yaml`, `data/fellowships.yaml` (one line per term, newest first) |
| CV page | Save the CV as `static/cv.pdf`; a résumé saved as `static/resume.pdf` gets a button there too |
| Portrait beside your name | `assets/images/portrait.jpg`, a square photo with no location data |
| Colors, fonts, spacing | `assets/css/main.css` |
| Page structure | `layouts/`: `home.html`, `teaching.html`, `cv.html` |

## Writing

- **Math** is LaTeX, rendered by MathJax: `$...$` inline, and `$$...$$` on lines of their own for displayed equations. Put `\begin{equation} ... \label{name} \end{equation}` inside `$$...$$` to number an equation, and refer to it with `\eqref{name}`. Write a dollar sign that isn't math as `\$`. Your LaTeX macros go in `layouts/_partials/mathjax.html`.
- **Figures**: put the image in the page's folder and write `![what it shows](plot.png "Caption")` on a line of its own. Hugo resizes it.
- **TODOs**: missing content shows as a yellow TODO box in the preview, and `hugo server` lists every remaining one. The live site never shows TODOs, and leaves out anything not filled in yet.

## Publishing

Commit your changes and push `main`. GitHub builds the site and publishes it to mtwomack.dev in a couple of minutes; the Actions tab on GitHub shows each build.

Private notes and drafts go in `drafts/`, which git ignores; this repository is public.
