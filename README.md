# Physics Concept Router

Physics Concept Router is a dependency-free static reference desk for physics students. It covers **61 concepts and 184 distinct sub-cases** across ten domains, with equations, assumptions, common traps, lectures, textbook citations, open references, and simulations where applicable.

[Open the live app on GitHub Pages](https://theabz.github.io/physics-concept-router/)

## Run locally

From the repository root, run `python3 -m http.server 3000` and open the served root page. The site uses local HTML, CSS, JavaScript, and SVG. There is no package installation, build step, or API key.

## Study views

- **Directory & Search** supports fuzzy concept search, domain filters, side-by-side case comparisons, and curated resources. Unlisted searches query OpenAlex anonymously and offer targeted source searches when it is unavailable.
- **Prerequisite Map** traces the dependencies of all 61 concepts across five physics pillars. Scroll or zoom to explore and select a node to open its concept.
- **Formula & Regime Index** searches all 184 equations and filters by domain or regime. Copy Unicode or LaTeX or jump to the full case.
- **Quick Self-Check** generates five case-identification questions with immediate feedback, equations, common traps, and links.
- **Study Queue** estimates study time and shows the topic distribution for pinned cases. Copy or download a Markdown or HTML study guide, APA or IEEE references, or a LaTeX BibTeX file. Curator attribution is on by default for study guides and can be toggled for each export.
- **Resource backup** exports or merges your custom resources as JSON. The theme, queue, and custom resources are stored per browser and site.

## Keyboard shortcuts

- **/** returns to the directory and focuses search.
- **↑ / ↓** and **Enter** navigate and choose a suggestion.
- **1–4** select a case in the directory outside form fields.
- **Esc** clears the directory search or dismisses an open dialog.
- **Tab** moves between map controls and nodes. **Enter** or **Space** opens a focused node.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/(root)**. The site uses relative asset paths and includes `.nojekyll`.

## Curator

**Gabriel C. Unomah — CEO, THEABZBRAND**

[GitHub · TheABZ](https://github.com/TheABZ) · [X · X.com/TheABZBRAND](https://x.com/TheABZBRAND) · [Telegram · @AnonymousBoliviaZica](https://t.me/AnonymousBoliviaZica) · [WhatsApp · +2348131010817](https://wa.me/2348131010817)
