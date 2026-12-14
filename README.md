# PHYSICS CONCEPT ROUTER 2.0

**The Complete Physics Learning & Examination Companion**

Powered by THEABZBRAND | Gabriel Chiazor Unomah — Founder & CEO

Physics Concept Router is a static reference desk for physics students. It covers **67 concepts and 202 distinct sub-cases** across 11 Course Folders, with equations, assumptions, common traps, lectures, textbook citations, open references, and simulations where applicable.

[Open the live app on GitHub Pages](https://theabz.github.io/physics-concept-router/)

## Run locally

From the repository root, run `python3 -m http.server 3000` and open the served root page. The site uses local HTML, CSS, JavaScript, SVG and [Inter](fonts/Inter-LICENSE.txt). There is no package installation, build step, or API key.

## Study tools in 2.0

Use the top navigation on desktop or the bottom bar and **More** on a phone. All study data stays in this browser on this device. Clearing site data clears progress, drafts and offline assets. A private browsing session may discard them when closed.

| Open | How it works |
| --- | --- |
| [My Dashboard](https://theabz.github.io/physics-concept-router/#/dashboard) | Resume a case, Vault course or active mock. See your local calendar streak, unique concepts, attempted questions, accuracy and topics below 65%. Expand a branch to see its topic scores. Answer the daily question for activity credit. |
| [CBT Exam](https://theabz.github.io/physics-concept-router/#/cbt) | Choose a course folder, UNILAG level or course, or Mixed Mock. Select 10, 20, 30, 50 or 60 unique questions where available. Use 15, 30, 45 or 60 minutes or an untimed mock. Turn on shuffle to randomize both questions and options. |
| [Smart Revision](https://theabz.github.io/physics-concept-router/#/revision) | Practice misses, including unanswered exam questions, go into a review deck. Flip cards for any of 202 physical cases to review the governing equation, SI units, limits and common trap. **Again** repeats in the session. **Hard**, **Good** and **Easy** start at 1, 3 and 7 days, then expand with previous intervals. |
| [Physics Calculator](https://theabz.github.io/physics-concept-router/#/calculator) | Choose from 51 equations and 159 solve targets in seven branches. Select units for each known quantity. Read the rearrangement, SI conversions, substitution, intermediate calculation and standard and scientific results. Magnitude relations assume positive inputs. Use kelvin, speeds below light speed for the Lorentz factor and discrete negative hydrogen energy levels. |

### Share a lesson or quiz

Select **Share This Concept** in any workspace. The copied public link uses `#/concept/<conceptId>/<subcaseId>` and opens the corresponding four-level course route. It excludes profile information and curator settings.

Select **Challenge a Friend (5-Q Quiz)** in the Course Library, Practice Bank, UNILAG Vault or on a CBT result. Paste the copied link into a group and choose **Play this challenge** to take it yourself. The course and seed in [a sample challenge](https://theabz.github.io/physics-concept-router/#/challenge/phs-122/lab22) select five different questions in a reproducible order on devices with the same bank. **Copy score & challenge link** lets friends compare results. No score is uploaded. Reloading starts the five questions again. A timed CBT keeps its original deadline and saved answers.

### Lab Graph & Error Plotter

Open [Lab Graph & Error Plotter](https://theabz.github.io/physics-concept-router/#/lab) from the navigation or **More** on a phone. Use the sample, or clear the table and enter measurements. Supply axis names with units. Select a transform for each axis to plot squares, reciprocals, square roots or natural logs. For example, plot ln y against ln x to estimate a power-law exponent. Log inputs must be positive. Enter values in consistent units.

- Error bars follow first-order propagation, Δf ≈ |f′| Δx. This approximation assumes small errors away from singularities.
- Positive transformed Δy on **every** reading enables a weighted fit with weights 1/Δy². Slope and intercept uncertainties are one-standard-error estimates assuming independent, known y errors. Otherwise the fit uses ordinary least squares with residual variance estimated from n − 2 degrees of freedom. A dash marks an undefined quantity, including R² for constant y.
- Horizontal errors enter the error boxes. The fit itself treats x as fixed. The minimum and maximum slopes come from lines that intersect every box. The plotter reports inconsistent or unbounded boxes explicitly. These limits have a different meaning from the fit's statistical errors.
- Tap points to inspect readings or enlarge the graph to scroll across it. Export a **3120 × 2040 PNG** or a standalone **THEABZBRAND** printable HTML summary with readings, fit and graph before leaving the tool. Table edits are temporary.

### One-page course references

Open the [UNILAG Vault](https://theabz.github.io/physics-concept-router/#/vault/all) and choose **Download 1-Page Formula & Exam Trap Sheet**. Each of the 23 courses compiles its own mapped sub-cases, equations, SI checks, applicability conditions and traps. Open the downloaded HTML in a modern browser. **Print / Save PDF** uses A4 portrait and measures the rendered equations to fit the sheet. KaTeX generates self-contained MathML for offline use.

### Student Sign-In & Profile Calibration

Start studying immediately as a **Guest**. Select **Sign In** in the top bar to create an offline profile with your full name, academic track and optional email or matric tag. Existing progress stays in Guest. Select **Copy my Guest study progress** to start with a copy. The initials badge opens your account, where you can edit your level, switch profiles or sign out. A switch reloads the app across open tabs. Exam timers continue to run.

- **100L–400L** uses the UNILAG curriculum for suggested concepts, daily questions and weak-topic drill order. Vault and CBT start on your level. Choose **All Levels** to browse everything. Direct course links still open their specific course.
- **JAMB / UTME** prioritizes foundational exam practice. **Educator / Researcher** suggests advanced topics across branches. All tracks retain the full library.
- **Local privacy** — Profiles separate progress in this browser. Anyone with access to the same browser can switch profiles and read their data. Leave the optional tag blank on shared devices. Sign Out returns to Guest. **Reset Local Data** asks for confirmation and deletes only the selected student profile and its study records. Display preferences and local curator drafts stay separate. Student sign-in grants no publishing access.

#### Moving between devices

1. Open your account and choose **Download profile (.json)** or **Copy Sync Key**. The key encodes the same backup as text. Use the file for large histories.
2. On the other device open **Sign In → Restore / Transfer Profile**, or choose Restore in your account. Select the JSON file or paste your key and choose **Restore from Sync Key**. Each restore creates a separate local profile. Edits on different devices do not synchronize automatically.
3. Keep backups private. Both formats are unencrypted and contain your name, level, optional tag, streak days, mastery, daily answers, last lesson, Practice Bank history and flags, CBT score history and latest attempt, revision schedule and Study Queue. They exclude Google credentials, curator drafts and device settings. CBT reviews use the destination device’s installed question bank. Use the latest app on both devices.

#### Optional Google sign-in

The default deployment needs no backend, account, API key or subscription. Without configuration or while offline, **Continue with Google** explains how to use the local form. To enable the optional online popup, enable Google as a provider in Firebase Authentication, authorize the hosting domain (e.g. `theabz.github.io`) and set `window.PCR_FIREBASE_CONFIG` to the Firebase web app’s public configuration before loading `js/auth.js`. Use the default `PROJECT_ID.firebaseapp.com` auth domain. Never publish private keys or service account credentials.

Only a click on the configured Google button loads the Firebase web SDK. The popup supplies a name and email for confirmation and associates a Google user ID with the local profile. The Firebase session uses memory and signs out after the popup. Progress remains in local storage. Use the backup controls to move it to another device.

### Taking a mock exam

The simulator uses the local practice questions. These are independent study exercises, not official UNILAG or JAMB results. **A–D** answer, **N** and **P** move, **F** toggles review. The palette distinguishes answered, flagged, visited and unvisited questions. One correct answer earns one point, a blank earns zero and a wrong answer costs 0, 0.25 or 1 point. Scores can be negative.

The countdown continues when you leave. A closed browser processes timeouts on the next visit. Per-question times track time in the visible exam workspace. Use a single tab for an exam. The latest attempt and its option order survive a reload. The CBT lobby keeps a score history. Download the detailed branded HTML result before starting another exam. A signed-in student’s name and level appear on the sheet. Open it offline and use Print to save a PDF. It includes a topic breakdown, times and worked answers. Send missed questions to revision to bring them due immediately.

The dashboard counts practice attempts, daily challenges and all submitted mock items, including blanks. Existing practice history is read on first use. Resetting a practice course clears that course’s practice history. Lifetime dashboard counts and revision schedules are separate.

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

## UNILAG Vault 2.0 (100L–400L)

The [UNILAG Vault](https://theabz.github.io/physics-concept-router/#/vault) maps **23 courses** to the Physics Concept Router. **17 courses** include **75 published material entries** available from the regular site. Select **All** to expand any level, or filter by year.

| Level | Courses with Drive materials | Courses awaiting links |
| --- | --- | --- |
| 100L | PHY 101 / PHS 101, PHY 103, PHS 121, PHS 122, PHS 123 | — |
| [200L](https://theabz.github.io/physics-concept-router/#/vault/200l) | PHS 209 / PHS 229, PHS 205 / PHS 225, PHS 202 / PHS 222, PHS 213, PHS 216 / PHS 206, PHS 207 | — |
| 300L | PHS 302 / 312, PHS 331 | PHS 307/317, PHS 310/320, PHS 313, PHS 325 |
| 400L | PHS 411, PHS 420, PHS 427, PHS 429 | PHS 442, APH 421/PHS 425 |

Search by code, topic, lecturer or material title and combine the search with level, semester and lecturer filters. Confirmed lecturer names come from published titles or curator metadata. The supplied titles identify Dr. Akala and Dr. Ojo. Other lecturer assignments require confirmation. The directory labels semester estimates based on odd/even codes when there is no direct semester metadata. Check the current timetable before planning a semester.

Select **Lecture Notes**, **Past Questions**, **Assignments & Tutorials** or **MCQ Drills** where available. The first category also includes textbooks and folders. Recently added items are marked for 30 days. Missing categories offer a WhatsApp link to suggest materials. **Launch course CBT mock** restricts the question pool to the mapped topics and sub-cases for that course.

Choose **Jump to Matching Concepts in Router** for a course’s topics and sub-cases. In a workspace, select a **UNILAG Course Reference** badge to return to the card or use its Drive shortcut to open the main resource. The directory, material titles and curriculum links work offline. Opening Google Drive and Docs requires a connection and the appropriate Google sharing permissions.

### Local drafts and rollback

The footer padlock and the legacy curator URL shortcut open **local drafting tools**. The convenience code is public. Anyone can open a local copy. The controls grant no GitHub access and should never be used for private data. Never put GitHub tokens, passwords or private Drive contents in a draft.

1. Choose **Vault**, **Sub-case notes** or **Questions**. Edit a primary link, material, semester or lecturer, write a note, or revise an existing exercise and its solution. **Add a question** appends a new exercise to the chosen sub-case’s course after the original 100 questions.
2. Select **Stage changes** and **Preview as Student**. A preview is isolated from the public catalog. The link report identifies missing slots, invalid addresses and YouTube channel routes. Check file availability and Drive permissions separately.
3. Use **Save local version** to retain the reviewed draft on this device. Import and export Router JSON for backups. Before a staged edit, restore or import, the browser keeps a dated snapshot of the previous draft, up to ten. **Restore snapshot** stages the selected version for another preview.
4. For a combined update, copy or download **edits.js**, open its GitHub editor, review the diff against the latest version and commit using a write-authorized account. Check for changes from other sessions before replacing a file. You can also export complete Vault or knowledge-base source files separately. The combined edits file takes precedence over the base files. Only the combined file includes question changes.

Local rollback does not revert a published commit. Publish a reviewed restored version through GitHub to update the public library.

### Publishing as the owner

The public catalog is read-only. Drafts, bookmarked link overrides and old browser-local edits cannot replace published resources for students.

Use the existing GitHub Pages site. No other hosting, account, API key or server is needed. The owner forms run only for **TheABZ** on `main`. Both the repository and review branches are public, so submit only material intended for publication.

1. Sign in as **TheABZ** in a phone or desktop browser and open [Edit UNILAG Vault](https://github.com/TheABZ/physics-concept-router/actions/workflows/vault.yml) or [Edit practice question](https://github.com/TheABZ/physics-concept-router/actions/workflows/questions.yml).
2. Select **Run workflow**, leave **main** selected, fill in the form and choose **Run workflow**. Wait for a green check and open the completed run.
3. Select **Review your update** in the summary. Review the change and choose **Create pull request**, **Merge pull request** and **Confirm merge**. GitHub Pages publishes the merge. Finish one update before starting the next. If the draft is wrong, leave it unmerged.

**Vault** — Enter a course code such as PHS 121. To add material, supply its title, type and Google Drive or Docs sharing link. To edit or remove one item, paste its current link as well. **Change main link** updates the main button independently. Check that students can open shared files in Google Drive. Removing a link does not revoke Drive access. For a new course also supply a title, summary and matching topic IDs. A topic ID is the part after the course folder in a topic URL, such as `diffraction` in `#/course/waves/diffraction`. Separate multiple IDs with spaces.

**Practice** — Choose the course and question number. Only fill in fields that should change. Separate solution steps with `|`. Each question retains its original sub-case, number and difficulty. Check the correct answer whenever you change the choices.

**Maintenance** — Forms write only to `js/edits.js`. The app validates and applies those revisions after loading the built-in catalog. The service worker refreshes edits from the network on an online reload. For changes to the app itself, update the cache version in `sw.js` and `index.html` together. Protect the account with [two-factor authentication](https://github.com/settings/security) and review [repository access](https://github.com/TheABZ/physics-concept-router/settings/access).

GitHub enforces write access. Anyone can read public files and commit history, so keep credentials out of the repository and never reuse the draft code as a password.

## Textbook math and the Physics Sandbox

Open [RC transients](https://theabz.github.io/physics-concept-router/#/course/em/kirchhoff/rc-transients) and select **Core Physics**. Change the resistance and drag the playback slider to inspect the voltage and current. For an RC circuit charging from zero, one time constant occurs at 20% of the displayed interval. At that point the capacitor voltage should be about 63% of the supply.

- **Circuit bench** supports ideal DC, RC, RL and series RLC loops. Each switch starts a new step response from the opposite steady state. The off position provides a return path. Dots indicate conventional current direction, the lamp shows relative resistor power, and the plates show charge polarity. Voltage and current have separate vertical scales. Playback slows the process for inspection.
- **Visual Animation Walkthrough** lets you change models in any workspace. Compare the components of weight on a frictionless incline, a point charge and a long wire, fixed-end standing waves, converging thin-lens rays or an electron in an infinite square well. The wave and quantum models support modes 1 through 5. **Blueprint** changes the drawing contrast. **Back** and **Next** step through four stages. Choose **Derivation map** for the current case’s assumptions, mechanism, derivation and units.
- **Math** uses the catalog's LaTeX and an ASCII/Unicode normalizer for existing examples, practice questions, CBT reviews, flashcards and calculator steps. Authors can use `$...$` for inline notation or `$$...$$` for a display equation. Scroll long equations horizontally. If KaTeX is unavailable or cannot parse an expression, the original text stays readable. Downloaded HTML study sheets and CBT results use portable MathML.
- The local copy of [KaTeX 0.19.1](vendor/katex/LICENSE) includes its JavaScript, stylesheet and 20 WOFF2 fonts. No CDN, API key or build step is required.

### Upper-level sandboxes

- **[Quantum well and tunneling](https://theabz.github.io/physics-concept-router/#/concept/schrodinger/infinite-square-well)** for PHS 302 and PHS 420. Vary the state and width of an infinite electron well. The adjacent transmission calculation uses the selected energy for a separate scattering experiment at a rectangular barrier of adjustable width and height. It includes below-barrier tunneling, threshold and above-barrier transmission.
- **[Waveguide modes](https://theabz.github.io/physics-concept-router/#/concept/maxwell/electromagnetic-waves)** for PHS 429. Compare TE₁₀, TE₂₀ and TM₁₁ in an ideal 4 cm × 2 cm air-filled guide. The cross-section shows independently normalized transverse E and B patterns. The display indicates cutoff, mean axial Poynting flux direction, group velocity and phase velocity relative to c.
- **[Schlumberger VES](https://theabz.github.io/physics-concept-router/#/concept/resistivity-sounding/schlumberger-geometry)** for applied geophysics and computational modeling. Explore H, K, A and Q resistivity sequences over a horizontal three-layer earth. The log-log curve uses a layered-earth resistivity transform and a numerical order-one Hankel filter in the small-MN limit. Move AB/2 to read the apparent resistivity. This is a forward model. Different subsurface structures can give similar curves.

## UNILAG exam coach

Open [Quiz Me on UNILAG Course](https://theabz.github.io/physics-concept-router/#/quiz/coach) from the Practice Bank, dashboard, a Vault course or **AI Study** in a lesson. A direct course link selects that syllabus. Otherwise your level and the open lesson guide the suggested course. You can change it anytime.

The offline coach uses the CBT course mappings and 1,100 local practice questions. Choose the physical model first, then solve the problem. A wrong step reveals a hint and adds the question to **Smart Revision**. A retry lets you finish the solution without counting another attempt. These are independent study questions. The 23 Vault courses have mapped topics. **PHS 227** has no confirmed syllabus in the Vault, so its selector lets you choose a 200L topic for practice.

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

## About & Creator

[Gabriel Chiazor Unomah (ABZ)](https://theabz.github.io/physics-concept-router/#/about) is the founder and CEO of THEABZBRAND. Read his account of teaching physics and mathematics, his research at UNILAG and the whiteboard sessions that inspired the Router. The profile and its contact links live in `js/about.js`.

[GitHub](https://github.com/TheABZ) · [Substack](https://substack.com/@gabrielunomah) · [LinkedIn](https://www.linkedin.com/in/gabriel-unomah-56730023a/) · [WhatsApp · +2348131010817](https://wa.me/2348131010817)

To publish a portrait, sign in as the owner, name the JPEG file `gabriel.jpg`, [upload it to the assets folder](https://github.com/TheABZ/physics-concept-router/upload/main/assets) and commit the replacement to `main`. The page keeps the wave illustration when this file is just one pixel. The service worker refreshes the photo on an online visit and caches it for offline use.

## Offline study

Visit once over HTTPS (or local development on localhost) and wait for **Offline ready** in the footer. The service worker stores the app, including the UNILAG Vault, all 67 concepts, 202 sub-cases, the prompt engine, the offline Physics Study Assistant, student profiles, KaTeX, the Physics Sandbox, lab plotter, formula sheet generator, challenges and exam coach, 122 built-in simulations and 1,100 questions with worked solutions. HTML, JavaScript and CSS load from the network first and fall back to the saved copies when offline. New workers take control once the updated assets are cached. Reload an already open tab to display the latest page. External references and live searches still need a connection.

Use **Download Offline Sheet** on a case or in the Study Queue to save self-contained HTML. Open the saved file in any browser and use its print dialog to print or save as PDF. The packet includes equations, intuition, applicability limits, worked steps, pitfalls, and reference links.

## Data use and accessibility

**Data-Saver Mode** pauses automatic live paper lookups and prioritizes local models and readings. Videos and Drive files open only on request. The site blocks embedded third-party images and players. **Offline Ready (0 KB Data)** refers to studying from the installed cache while disconnected. Initial installation, online refreshes, external links and downloads from other sites may still use data. Use the text-size control for 90%, 100%, 110% or 120% and the theme button for light or dark mode.

## Architecture and verification

- `index.html`, `css/style.css` and `css/companion.css` provide the responsive shell. `js/main.js` handles hash routes and `js/views.js` coordinates practice, formulas, map and companion views.
- `js/auth.js` handles local profiles, transfers and optional Google sign-in. `js/dashboard.js` stores activity and review dates. `js/cbt-engine.js`, `js/revision.js` and `js/calculator.js` run locally. `js/curator-admin.js` stages local patches and `js/publications.js` validates published changes.
- `sw.js` precaches the modules including `js/lab-plotter.js` and `js/cheatsheet-generator.js`, styles, fonts, icons and catalog under `pcr-v2.2.0`. It takes control after a successful install and updates HTML, JS and CSS network-first. Serve over HTTPS or localhost.
- Run `node tests/qa-check.mjs` at the repository root with Node, Playwright and Chromium available. Optionally set `CHROMIUM` to a browser executable. These are test tools only. The suite starts an ephemeral loopback server and checks syntax, bank integrity, equation solver round trips, representative physical values, Drive mappings, YouTube destinations, responsive tabs, CBT, downloads, drafts, student profile isolation, JSON and Sync Key restores, level calibration, KaTeX output, circuit response, all sandbox controls, challenge replay, regression and PNG export, one-page PDF output for every Vault course, coach feedback and offline operation in both themes at 1440, 390 and 320 pixels. Structural validation and numerical checks do not replace an independent subject review of every worked solution.
