# Harald Branavan – Professional Portfolio Website

Personal portfolio website built for the TICT2252 System Analysis and Design individual assignment (ICAE-01), University of Vavuniya.

**Live site:** https://haraldboos.github.io

## Sections
Home · About Me · Education · Skills · Projects · Experience & Activities · CV (PDF) · Contact & Links

## Tech stack
- HTML5, CSS3 (plain CSS, Flexbox and Grid) and vanilla JavaScript
- No backend or database
- Version control: Git and GitHub
- Hosting: GitHub Pages

## Project structure
```
index.html          single-page site with all sections
css/style.css       theme, layout and responsive rules
js/main.js          mobile menu, active-section highlight, image fallback
assets/img/         project screenshots
assets/cv/          Harald_Branavan_CV.pdf
docs/               SAD design files (wireframes, diagrams)
```

## Run locally
Open `index.html` in a browser, or run a small server:
```
python3 -m http.server 8000
```
then visit http://localhost:8000

## Deploy (GitHub Pages)
1. Push this folder to a public GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. The repository is named `haraldboos.github.io`, so the site goes live at `https://haraldboos.github.io`.

## Credits
- Fonts: system font stack (no external assets)
- [List any template, icon set or image you add, with its licence]

## AI-use statement
[Describe how you used AI tools, e.g. for a starter layout and debugging, and confirm you reviewed and understand all code.]
