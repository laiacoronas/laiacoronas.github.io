# Laia Coronas — Research Portfolio

A lightweight, dependency-free portfolio for **GitHub Pages**. It is intentionally built with plain HTML, CSS and JavaScript so there is **no build step** and no theme dependency to maintain.

## What is included

- Home
- Research + filters + individual research case-study pages
- Builds + filters + individual build pages
- Publications / preprints / datasets / theses
- Experience timeline
- About + research interests + awards
- Full web CV
- Downloadable academic CV + compact resume starter PDFs
- Responsive navigation and mobile layouts
- Placeholder scientific visuals that can be replaced gradually

## The fastest way to customize it

### 1. Edit the content in one place

Most content lives in:

`assets/js/data.js`

Edit the `research`, `builds`, `publications`, `experience`, `awards`, `latest`, and `skills` arrays.

### 2. Replace the visuals

Current project images are stylized SVG placeholders in:

`assets/img/`

Replace any file while keeping the same filename, or change the `image:` path in `data.js`.

Good portfolio visuals:

- one clean CT/radiomics pipeline
- one NLP model/UMAP/SHAP figure
- QMProt / molecule visualization
- non-confidential test-rig photos
- selected CAD renders you have permission to share
- SteamClave prototype / bench test

Avoid patient-identifying material, confidential company data, unpublished IP and internal screenshots.

### 3. Update your links

At the top of `assets/js/data.js`, check:

- email
- LinkedIn
- Google Scholar
- paper URLs
- thesis PDFs
- GitHub repositories

Anything with `href: "#"` is intentionally a placeholder and will render as disabled text on project pages.

### 4. Replace the CV PDFs

Drop your final files here using the same names:

- `assets/cv/Laia_Coronas_Academic_CV.pdf`
- `assets/cv/Laia_Coronas_Resume.pdf`

The buttons on `/cv/` will update automatically.

## Deploy on your existing GitHub Pages site

Your current public site is the repository `laiacoronas/laiacoronas.github.io`.

Recommended workflow:

1. Download this repository and unzip it.
2. Make a backup branch of your current GitHub Pages repo.
3. Replace the current Beautiful Jekyll files with the contents of this repository.
4. Commit and push to `main`.
5. In GitHub → Settings → Pages, keep deployment from the `main` branch/root if that is your current setting.
6. GitHub Pages should publish the static files without any build configuration.

## Local preview

From the repository folder:

```bash
python -m http.server 8000
```

Then open:

`http://localhost:8000`

Do **not** open `index.html` directly with `file://` because root-relative links such as `/research/` are designed for a web server / GitHub Pages.

## Adding a new research project

1. Add an object to `research` in `assets/js/data.js`.
2. Copy an existing project folder such as `research/precision-oncology/`.
3. Rename the folder to match the new `id`.
4. Change only the `data-project-id` value in that folder's `index.html`.
5. Add/replace its image.

Builds work the same way.

## Design philosophy

**Research = depth** — projects with a question, method, result and contribution.

**Builds = breadth** — devices, CAD, prototypes, software, algorithms, coursework and side projects.

**Publications = outputs** — papers, datasets, preprints and theses.

**Experience = context** — where and when the work happened.

The home page stays selective; the CV can stay exhaustive.

## Before publishing

- Replace any text you do not want public.
- Review employer / collaborator confidentiality obligations.
- Replace placeholder thesis links.
- Check dates and titles against your official CV.
- Replace the Google Scholar search URL with your profile URL when available.
- Consider using a newer professional portrait in the hero later; the current design deliberately works without one.
