# Physics Concept Router

A static physics reference desk for students. Search by concept, equation, or exam phrasing, choose the relevant case, and open its lectures, readings, and simulations. The built-in catalog covers 30 concepts and 91 cases across five domains.

## Run locally

From the repository root, run `python3 -m http.server 3000` and open the served root page. The application uses local HTML, CSS, JavaScript, and SVG. It has no package installation or build step.

## Use the router

- Press **/** to focus search, **↑/↓** to navigate suggestions, and **Enter** to select one. Use **1–4** to switch cases outside form fields and **Esc** to clear the search.
- Compare equations, assumptions, and exam traps in the **Quick Compare Table**. Use the difficulty selector to filter sources.
- Pin cases to the **Study Queue** and copy a Markdown, APA, or IEEE bibliography. Custom resources, theme, and queue are stored per browser and site. **Resource backup** exports or merges custom resources as JSON.
- Unlisted searches query OpenAlex for up to five open-access physics papers. The lookup uses anonymous requests. It also provides targeted source searches when OpenAlex is unavailable or limits traffic.

## GitHub Pages

Publish the root directory of the default branch via **Settings → Pages → Deploy from a branch**. The project uses repository-relative asset paths and includes `.nojekyll`. The intended public URL is [theabz.github.io/physics-concept-router](https://theabz.github.io/physics-concept-router/).
