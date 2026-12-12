# Physics Concept Router

Physics Concept Router is a dependency-free static reference desk for physics students. It covers **61 concepts and 184 distinct sub-cases** across ten domains, with equations, assumptions, common traps, lectures, textbook citations, open references, and simulations where applicable.

[Open the live app on GitHub Pages](https://theabz.github.io/physics-concept-router/)

## Run locally

From the repository root, run `python3 -m http.server 3000` and open the served root page. The site uses local HTML, CSS, JavaScript, SVG and [Inter](fonts/Inter-LICENSE.txt). There is no package installation, build step, or API key.

## Study views

- **Course Library** groups the 61 topics into ten course folders. Open a topic to compare sub-cases, then choose one for the governing equation, explanation and worked example. Bookmark a case or use the browser Back button to return to its topic.
- **Action Dock** opens the textbook, video, reference and simulation, pins a case or downloads a sheet. Each simulation has a two-sentence guide. The 80 linked applets require a connection. The other 104 cases use built-in interactive equation plots that work offline.
- **Global search** matches course names, topics, aliases, equations and individual sub-cases from any view. Unlisted searches query OpenAlex anonymously and offer targeted source searches when it is unavailable.
- **Prerequisite Map** traces the dependencies of all 61 concepts across five physics pillars. Scroll or zoom to explore and select a node to open its concept.
- **Formula Index** searches all 184 equations and filters by domain or regime. Copy Unicode or LaTeX or jump to the full case.
- **[Quick Self-Check](https://theabz.github.io/physics-concept-router/#quiz)** opens a 1,000-question practice bank with 100 numbered questions in each of the ten course folders.
- **Study Queue** estimates study time and shows the topic distribution for pinned cases. Copy or download a Markdown or HTML study guide, APA or IEEE references, or a LaTeX BibTeX file. Curator attribution is on by default for study guides and can be toggled for each export.
- **Resource backup** exports or merges your custom resources as JSON. The theme, queue, and custom resources are stored per browser and site.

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
- **1–4** select a case in the expanded or current topic outside form fields.
- **Esc** clears global search or dismisses an open dialog.
- **Tab** moves between map controls and nodes. **Enter** or **Space** opens a focused node.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/(root)**. The site uses relative asset paths and includes `.nojekyll`.

## Curator

**Gabriel C. Unomah — CEO, THEABZBRAND**

[GitHub · TheABZ](https://github.com/TheABZ) · [X · X.com/TheABZBRAND](https://x.com/TheABZBRAND) · [Telegram · @AnonymousBoliviaZica](https://t.me/AnonymousBoliviaZica) · [WhatsApp · +2348131010817](https://wa.me/2348131010817)

## Offline study and curator editing

Visit once over HTTPS (or local development on localhost) and wait for **Offline ready** in the footer. The service worker stores the app, including all 61 concepts, 184 sub-cases, 104 built-in simulations and 1,000 questions with worked solutions. External references and live searches still need a connection.

Use **Download Offline Sheet** on a case or in the Study Queue to save self-contained HTML. Open the saved file in any browser and use its print dialog to print or save as PDF. The packet includes equations, intuition, applicability limits, worked steps, pitfalls, and reference links.

The footer lock enables Curator Mode for the current tab. The curator can add, edit, and remove local resources, and import or export a JSON backup. This is a browser UI gate on a public static site. Changes stay in local storage and do not publish to the shared catalog.
