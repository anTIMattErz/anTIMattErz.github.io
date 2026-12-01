# mtwomack.dev

Michael Womack's personal website: a Hugo site served by GitHub Pages at https://mtwomack.dev from the public repo github.com/anTIMattErz/anTIMattErz.github.io. Every push to `main` builds and deploys it through .github/workflows/hugo.yaml (Settings → Pages → Source is "GitHub Actions"; the custom domain is set in those settings, not by the `CNAME` file). README.md maps where each kind of content lives. Tab titles read `<Page> \\ Michael Womack`; the double backslash is intentional.

The user works on this repo from a Windows PC and a MacBook. This file is committed so both share it; put project facts here, not in Claude's auto-memory, which stays on one machine.

## Rules
- Pushing `main` deploys the live site within a couple of minutes. Commit when asked; push only when the user explicitly asks.
- Never invent content. Publications, courses, dates, and bio facts come only from material the user provides. Mark anything missing with a visible TODO: `{{< todo >}}...{{< /todo >}}` in Markdown, the `todo.html` partial in templates, `todo: true` in data files. Hugo lists every TODO as a WARN line when it builds.
- The user drafts all prose: research interests, summaries, descriptions, write-ups (the user's call, 2026-09-22). Paper abstracts are copied verbatim from the paper's arXiv page. Claude fills in only lists, titles, and labels (dates, degrees, course names) from the user's material, and leaves a TODO wherever prose belongs.
- TODOs show only while drafting (`hugo server`). The live build hides them and leaves out anything with no real content yet (an empty research-interests block, an empty publications or theses list).
- The whole repo is public, even files the site doesn't serve. Private drafts and source material go in `drafts/` (gitignored), never in a commit. Git doesn't sync `drafts/`, so drafts on one machine aren't on the other.
- Check visual changes in the local preview at desktop and phone widths before calling them done.

## Local preview (Windows)
- Hugo 0.166.0 extended, installed with winget (`Hugo.Hugo.Extended`). Keep `HUGO_VERSION` in the workflow equal to the local version. A shell started before the install won't have Hugo on PATH; the binary is at `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Hugo.Hugo.Extended_Microsoft.Winget.Source_8wekyb3d8bbwe\hugo.exe`. Run it from the repo root, in the background:
  `hugo server -D --bind 127.0.0.1 --port 1313` → http://localhost:1313 (`-D` includes drafts, such as the style check at /style-check/)
- `hugo server` stops picking up edits after a branch switch (or anything else that deletes and recreates `layouts/` or `hugo.toml`) and keeps serving a stale snapshot. Restart it then, and confirm an edit shows up before trusting the preview.
- To see exactly what goes live (no TODOs, no drafts), build with `hugo --minify --destination <scratchpad>/hugo-prod` and serve that folder with `py -m http.server 8001 --bind 127.0.0.1 --directory <scratchpad>/hugo-prod`.
- Python is `py` (`python` is the Microsoft Store stub).
- Screenshot with headless Chrome, then read the PNG. Use forward-slash Windows paths (Git Bash mangles backslashes). The separate `--user-data-dir` keeps Chrome from handing off to the user's open browser.
  ```
  "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars --no-first-run --user-data-dir="<scratchpad>/chrome-profile" --window-size=1366,800 --virtual-time-budget=10000 --screenshot="<scratchpad>/home.png" http://localhost:1313/
  ```
  Phone width: headless Chrome never lays out narrower than 500px, so `--window-size=390,844` alone renders a 500px page and crops it. Wrap the page in a 390px iframe instead: save this as `<scratchpad>/phone.html`, keep `--window-size=390,844`, and screenshot `file:///<scratchpad>/phone.html#/teaching/` (the part after `#` is the page path; a second `#fragment` gets encoded into the path and 404s). A `data:` URL wrapper doesn't work; Chrome blocks the localhost iframe.
  ```html
  <!DOCTYPE html>
  <style>body { margin: 0; } iframe { border: 0; display: block; }</style>
  <iframe id="f" width="390" height="844"></iframe>
  <script>document.getElementById('f').src = 'http://localhost:1313' + (location.hash.slice(1) || '/');</script>
  ```
- Headless `--screenshot` draws a URL with a `#fragment` wrong (content stays in its unscrolled position). To check deep links, the phone menu, or anything that needs a click, add a temporary page to `static/` that loads the site in a same-origin iframe and scripts it, then delete that page.
- Headless Chrome doesn't draw PDF contents (the CV page's preview and /cv.pdf itself come out blank), so the CV preview can only be checked in a real browser.
- Not installed: Node, Ruby/Jekyll, ImageMagick, Pillow. Ask before installing anything. MiKTeX is installed, but the CV's document class (`res`) isn't, so drafts/CV.tex doesn't build here yet.

## Local preview (MacBook)
Not set up yet. Install Hugo with `brew install hugo` and run the same `hugo server` command; Chrome is at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. Check that this works, then record it here.

## Site plan (from the user, 2026-09-22; restructured 2026-12-01)
The first redesign went live on 2026-09-22 as one long main page. On 2026-12-01 the user asked for a remake: separate pages in the left sidebar, loosely following https://mike-law.github.io/ (photo, short intro, then papers with arXiv links and an abstract toggle, then theses), black background with white text. The user fills in content gradually. The user isn't confident in HTML/CSS, so Claude builds the structure and styling. The personal side comes later.
- Private context (who the site is for, plans for a Projects section) is in `CLAUDE.local.md` at the repo root. It's gitignored, so it exists only on the machine where it was written; if it's missing, ask the user. Keep that context out of every committed file until the live site says it.
- Built with Hugo (chosen over Jekyll for build-time image resizing and one folder per page). Math is written in LaTeX and rendered with MathJax 3, which loads only on pages that contain math.
- Pages (sidebar order, set in hugo.toml `[[menus.main]]`):
  - **Home** (layouts/home.html): portrait beside the name, tagline, and contact links; the research interests the user writes (content/_index.md); Publications (numbered, newest first, each with coauthors, status, an arXiv link, and a click-to-open abstract in a `<details>` element); Theses (with advisors). Both lists come from data/publications.yaml.
  - **Teaching & Fellowships** (layouts/teaching.html, content/teaching.md): one line per term, newest first, under a heading for each run of the same role and institution (the user's calls, 2026-09-22), then Fellowships (NSF RTG terms) from data/fellowships.yaml.
  - **CV** (layouts/cv.html, content/cv.md): download and open-in-new-tab buttons for static/cv.pdf, and the browser's own PDF viewer in an iframe as a preview. Phones get only the buttons. A résumé at static/resume.pdf gets a button too (the 2026-09-22 plan was to publish both).
- Dropped in the 2026-12-01 remake (all in git history if wanted back): the research topic subpages, Projects, Talks, and Education sections, the mountain banner on the page, and the light theme with its switch. Talks and education are in the CV.
- Content source: the user's CV. static/cv.pdf and drafts/CV.pdf are the build dated 2026-11-30 (received 2026-12-01), matching drafts/CV.tex; the site's publications, theses, teaching, and fellowships match it. arXiv 2604.25041 and 2611.26899 supplied the abstracts. The unposted α-Ricci flow paper is listed as in preparation; the user OK'd making it public (2026-12-01). When the user sends a new CV, replace both PDFs and check the data files against it.
- Personal side (later): fairly separate, with its own feel. Photography (many trips and subjects), programming-based visual art, writing (essays, math posts, occasional blog posts), and a radio show on Twitch once it starts.
- Animated/gradient backgrounds: placement undecided. The user wants to explore making these visuals as a hobby, and they may get complex.
- Academic-side references: mike-law.github.io for the page layout (2026-12-01); LessWrong posts (e.g. https://www.lesswrong.com/posts/HsijShdRdAg5sPKnF/an-unexamined-cause-of-the-openai-hugging-face-hacking) for the minimal look and left sidebar navigation; Richard Bamler's page (https://rbamler.github.io/) for how to present the information (short intro with photo and email, papers as a plain list). Personal-side references are still to come.
- Design as built: black background, near-white text, light-blue links (the user wants to try all black, 2026-12-01). Palatino-family serif text with Gill Sans-family labels (system fonts, nothing downloaded), a 40rem reading column (the CV page widens to the right for the preview, keeping the same left edge), and a sticky left sidebar whose rail marks the current page. The sidebar sits just left of the reading column, and the two are centered together on wide screens (the user's call, 2026-12-01). Below 68rem the sidebar becomes a top bar with a Menu drop-down. Colors, fonts, and widths are variables at the top of assets/css/main.css.
- The mountain photo (assets/images/agnewmeadowsmountains.jpg) no longer shows on any page but is still the link-preview image: the band from 26–58% of its height (layouts/_partials/banner-band.html).
- Portrait (added 2026-12-01 at the user's request): a square (the user prefers it to a circle), left of the name on the home page. `assets/images/portrait.jpg` is an 800px crop of the user's photo (head to mid-chest; the user found a tighter head-and-shoulders crop too close), re-encoded without metadata (the original had GPS location). Strip metadata from any photo before committing it.
- The repo stays public (the user's call, 2026-09-22), so anything pushed is readable on GitHub. The user may move to GitHub Pro later, which allows a private repo with Pages still working; on the free plan, making the repo private takes the site offline (checked 2026-09-22).
- Photos: GitHub Pages caps the published site at 1 GB and recommends source repos stay under 1 GB (checked 2026-09-22). Git keeps every committed version and the repo is public, so commit web-sized exports only, never originals.

## Open decisions (ask the user before acting)
- **Voice and contact details**: first vs third person, and whether to publish an email address. Profiles are settled: Google Scholar and GitHub, after CV under the name (the user's call, 2026-12-01).

## Still to do
1. The user fills in the content; `hugo server` lists what's missing.
2. Once the live site states what's in `CLAUDE.local.md`, move those notes here.
3. The `redesign` branch is merged into `main`; delete it (locally and on GitHub) if the user agrees.
