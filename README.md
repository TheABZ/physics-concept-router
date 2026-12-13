# Physics Concept Router

Physics Concept Router is a dependency-free static reference desk for physics students. It covers **67 concepts and 202 distinct sub-cases** across 11 Course Folders, with equations, assumptions, common traps, lectures, textbook citations, open references, and simulations where applicable.

[Open the live app on GitHub Pages](https://theabz.github.io/physics-concept-router/)

## Run locally

From the repository root, run `python3 -m http.server 3000` and open the served root page. The site uses local HTML, CSS, JavaScript, SVG and [Inter](fonts/Inter-LICENSE.txt). There is no package installation, build step, or API key.

## Four-page course navigation

The address bar follows each level. Bookmark a workspace, share its URL or use browser Back and Forward to retrace your path. All routes work from the GitHub Pages project root without server rewrites.

| Page | Hash route | What opens |
| --- | --- | --- |
| Course folders | `#/courses` | Eleven course summaries with topic and case counts |
| Course topics | `#/course/<courseId>` | Topic descriptions and direct sub-case links |
| Sub-case selector | `#/course/<courseId>/<conceptId>` | Equation previews, applicability conditions, Quick Compare and sheet downloads |
| Sub-case workspace | `#/course/<courseId>/<conceptId>/<subCaseId>` | A full-width page dedicated to one physical case |

Try [Optics & Waves](https://theabz.github.io/physics-concept-router/#/course/waves), [Diffraction](https://theabz.github.io/physics-concept-router/#/course/waves/diffraction) or the [Single-Slit & Circular Aperture workspace](https://theabz.github.io/physics-concept-router/#/course/waves/diffraction/far-field-apertures). Older `#course/…` and `#case/<conceptId>/<subCaseId>` links resolve to the new pages.

The sticky workspace header links back to the concept and keeps **Pin to Study Queue** and **Download Offline Sheet** available. Use the three tabs to switch between core physics and a worked example, full-width resources with a simulation guide, and AI study tools. Sibling cases stay on the selector page. Search, the Formula Index, the Practice Bank and the Study Queue can open a workspace directly.

## UNILAG Physics Curriculum Vault (100L–400L)

The [UNILAG Vault](https://theabz.github.io/physics-concept-router/#/vault) maps **23 courses** to the Physics Concept Router. **17 courses** include **75 published material entries** available from the regular site. Select **All** to expand any level, or filter by year.

| Level | Courses with Drive materials | Courses awaiting links |
| --- | --- | --- |
| 100L | PHY 101 / PHS 101, PHY 103, PHS 121, PHS 122, PHS 123 | — |
| [200L](https://theabz.github.io/physics-concept-router/#/vault/200l) | PHS 209 / PHS 229, PHS 205 / PHS 225, PHS 202 / PHS 222, PHS 213, PHS 216 / PHS 206, PHS 207 | — |
| 300L | PHS 302 / 312, PHS 331 | PHS 307/317, PHS 310/320, PHS 313, PHS 325 |
| 400L | PHS 411, PHS 420, PHS 427, PHS 429 | PHS 442, APH 421/PHS 425 |

The 200 Level cards group resources under **Lecture Notes & Textbooks**, **Past Questions**, **Assignments & Solutions** and **Course Folders**. Only sections with resources appear. The first-semester folder is shared by [PHS 213](https://theabz.github.io/physics-concept-router/#/vault/phs-213) and [PHS 207 Electronics](https://theabz.github.io/physics-concept-router/#/vault/phs-207). Materials open in a new tab.

For other levels, open the main resource directly or expand **Course materials** for individual links. For example, [PHY 103](https://theabz.github.io/physics-concept-router/#/vault/phy-103) includes practice sets for Modules 6 and 7. [PHS 420](https://theabz.github.io/physics-concept-router/#/vault/phs-420) includes 17 materials.

Choose **Jump to Matching Concepts in Router** for a course’s topics and sub-cases. In a workspace, select a **UNILAG Course Reference** badge to return to the card or use its Drive shortcut to open the main resource. The directory, material titles and curriculum links work offline. Opening Google Drive and Docs requires a connection and the appropriate Google sharing permissions.

### Publishing as the owner

The public site is read-only. Vault links come from the published catalog. Old access codes, bookmarked link overrides and browser-local resource edits no longer affect the site. Existing local edits remain on the original device.

Use the existing GitHub Pages site. No other hosting, account, API key or server is needed. The owner forms run only for **TheABZ** on `main`. Both the repository and review branches are public, so submit only material intended for publication.

1. Sign in as **TheABZ** in a phone or desktop browser and open [Edit UNILAG Vault](https://github.com/TheABZ/physics-concept-router/actions/workflows/vault.yml) or [Edit practice question](https://github.com/TheABZ/physics-concept-router/actions/workflows/questions.yml).
2. Select **Run workflow**, leave **main** selected, fill in the form and choose **Run workflow**. Wait for a green check and open the completed run.
3. Select **Review your update** in the summary. Review the change and choose **Create pull request**, **Merge pull request** and **Confirm merge**. GitHub Pages publishes the merge. Finish one update before starting the next. If the draft is wrong, leave it unmerged.

**Vault** — Enter a course code such as PHS 121. To add material, supply its title, type and Google Drive or Docs sharing link. To edit or remove one item, paste its current link as well. **Change main link** updates the main button independently. Check that students can open shared files in Google Drive. Removing a link does not revoke Drive access. For a new course also supply a title, summary and matching topic IDs. A topic ID is the part after the course folder in a topic URL, such as `diffraction` in `#/course/waves/diffraction`. Separate multiple IDs with spaces.

**Practice** — Choose the course and question number. Only fill in fields that should change. Separate solution steps with `|`. Each question retains its original sub-case, number and difficulty. Check the correct answer whenever you change the choices.

**Maintenance** — Forms write only to `js/edits.js`. The app validates and applies those revisions after loading the built-in catalog. The service worker refreshes edits from the network on an online reload. For changes to the app itself, update the cache version in `sw.js` and `index.html` together. Protect the account with [two-factor authentication](https://github.com/settings/security) and review [repository access](https://github.com/TheABZ/physics-concept-router/settings/access).

GitHub enforces write access. Anyone can read public files and commit history, so keep credentials out of the repository and retire the former public passcode everywhere it was used.

## Offline Physics Study Assistant

Open **AI Prompts & Physics Assistant** (**AI Study** on smaller screens) or use the floating **Ask Physics Assistant** button. Type a question or choose a suggestion for a derivation, applicability limits, a worked example, comparison with sibling cases or SI units and dimensions. Each response ends with a question to check your understanding.

The offline assistant matches question wording to case-specific notes, derivation steps, unit checks and examples in the local catalog. Unrecognized questions bring up the physical intuition for the current case. It uses no API keys or remote model and does not solve arbitrary new problems. Run `node tests/ai-tutor.cjs` to check coverage.

For an external tutor, **Copy & Open in HuggingChat (Open-Source AI)** copies the selected prompt and your typed or last submitted question, then opens [HuggingChat](https://huggingface.co/chat/) in a new tab. **Copy Prompt for Gemini / ChatGPT** copies the same text without opening a site. Review the text and paste it yourself. The chat sites require a connection.

## Study views

- **Course Library** groups the 67 topics into 11 course folders. Open a topic to compare sub-cases, then choose one for the governing equation, explanation and worked example. Bookmark a case or use the browser Back button to return to its topic.
- **Resources & Textbooks** provides lectures, textbook chapters, PDFs, references and simulations. Each simulation has a two-sentence guide. The 80 linked applets require a connection. The original 104 offline simulations and 18 new fluid models provide 122 interactive equation plots that work offline.
- **Global search** matches course names, topics, aliases, equations and individual sub-cases from any view. Unlisted searches query OpenAlex anonymously and offer targeted source searches when it is unavailable.
- **Prerequisite Map** traces the dependencies of all 67 concepts across five physics pillars. Scroll or zoom to explore and select a node to open its concept.
- **Formula Index** searches all 202 equations and filters by domain or regime. Copy Unicode or LaTeX or jump to the full case.
- **[Quick Self-Check](https://theabz.github.io/physics-concept-router/#/quiz)** opens the 1,100-question Practice Bank. Each of the 11 courses has 100 numbered questions.
- **Study Queue** estimates study time and shows the topic distribution for pinned cases. Copy or download a Markdown or HTML study guide, APA or IEEE references, or a LaTeX BibTeX file. Curator attribution is on by default for study guides and can be toggled for each export.
- Your theme and Study Queue are saved in this browser.

## Copy-Ready AI Study Prompt Dock

Open any sub-case in any course. In **Copy AI Study Prompt**, choose a mode and read the live preview. **Copy Prompt** puts that exact text on the clipboard and shows **Copied!**. Paste it into your preferred tutor. The app builds prompts locally, including offline, and sends nothing to an AI service.

| Mode | What the tutor is asked to do |
| --- | --- |
| First-Principles Derivation | Derive the relation from laws or postulates, state boundary conditions and approximations, and check dimensions and limits. |
| Exam & Problem Drill (Easy → Hard) | Set three increasingly difficult problems and give worked solutions with unit checks and common mistakes. |
| Physical Intuition & Comparison | Explain the mechanism, compare sibling cases and show when each applies in engineering or research. |
| Lab / Simulation Exploration Guide | Plan a parameter sweep using the case’s applet or offline plot, predict graph shapes and test limiting regimes. |

**Include Equation & Textbook Context** starts on for each new case. It adds the equation, applicability conditions, assumptions, limits, citation and textbook link. Switch it off for a shorter prompt that keeps the course, topic, case title, physical intuition and exam trap.

Pin cases from any combination of courses and use **Study Queue → Copy Prompt** to create one session with full context for every pin, worked examples and a mixed self-check. This works alongside the existing study sheet and bibliography exports.

Run `node tests/prompt-engine.cjs` to check all 808 case and mode combinations, the context switch and a combined session.

## Fluid Dynamics

[Open Fluid Dynamics](https://theabz.github.io/physics-concept-router/#/course/fluids) for 18 sub-cases across six topics. Study hydrostatics and buoyancy, continuity and incompressible flow, Bernoulli’s principle and Venturi/Pitot measurements, viscous flow and Reynolds number, Hagen–Poiseuille flow and Stokes’ drag, and Navier–Stokes equations and boundary layers.

[Practice Fluid Dynamics](https://theabz.github.io/physics-concept-router/#/quiz/fluids) adds 100 questions (FD-001 through FD-100) to the original 1,000-question Practice Bank. Existing question IDs, progress and bookmarked mechanics cases remain valid.

## Practice Bank

Pick a course and open any of its ten sets. Each set contains ten questions. **Start practice** follows Q1 through Q100 by default. The topic selector narrows this sequence to a concept or a single sub-case. **Shuffle within selected course** changes only the order of the chosen questions. A question retains its original number and answer key.

| Sets | Questions per course | Skills |
| --- | --- | --- |
| 1–3 | Q1–30 | Identify regimes, explain principles and test limiting cases |
| 4–5 | Q31–50 | Check model assumptions and select governing equations |
| 6–8 | Q51–80 | Predict scaling, calculate a result and solve for an unknown |
| 9–10 | Q81–100 | Combine parameter changes and estimate uncertainty |

Choose an answer to reveal the worked solution and a short concept abstract. Open the exact sub-case for its textbook, video, reference and simulation, or pin it to the Study Queue. Use the numbered strip to revisit questions. **Mark for review** adds a dot and includes the question in the results alongside mistakes and skipped questions.

The progress bar counts distinct questions answered. Retrying updates the current score and keeps earlier attempts in **Score history**. Progress, history and review flags stay in this browser’s local storage. **Reset Course Progress** clears only the selected course after confirmation.

The bank uses the catalog for case identification, assumptions and equations, dedicated conceptual questions, and fixed numerical problems built from physical models. It needs no online question service. Run `node tests/question-bank.cjs` to check question structure, uniqueness and catalog routes after editing the bank.

## Keyboard shortcuts

- **/** focuses global search.
- **↑ / ↓** and **Enter** navigate and choose a suggestion.
- **1–4** select a case from the selector or current workspace outside form fields.
- **Esc** clears global search or dismisses an open dialog.
- **Tab** moves between map controls and nodes. **Enter** or **Space** opens a focused node.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/(root)**. The site uses relative asset paths and includes `.nojekyll`.

## Curator

**Gabriel C. Unomah — CEO, THEABZBRAND**

[GitHub · TheABZ](https://github.com/TheABZ) · [X · X.com/TheABZBRAND](https://x.com/TheABZBRAND) · [Telegram · @AnonymousBoliviaZica](https://t.me/AnonymousBoliviaZica) · [WhatsApp · +2348131010817](https://wa.me/2348131010817)

## Offline study

Visit once over HTTPS (or local development on localhost) and wait for **Offline ready** in the footer. The service worker stores the app, including the UNILAG Vault, all 67 concepts, 202 sub-cases, the prompt engine, the offline Physics Study Assistant, 122 built-in simulations and 1,100 questions with worked solutions. HTML, JavaScript and CSS load from the network first and fall back to the saved copies when offline. New workers take control once the updated assets are cached. Reload an already open tab to display the latest page. External references and live searches still need a connection.

Use **Download Offline Sheet** on a case or in the Study Queue to save self-contained HTML. Open the saved file in any browser and use its print dialog to print or save as PDF. The packet includes equations, intuition, applicability limits, worked steps, pitfalls, and reference links.
