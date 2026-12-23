# LeetCode Clone — Striver's 180 Master DSA Patterns

A clean, dark/light-themed **LeetCode Clone** built with vanilla HTML, CSS, and JavaScript, preloaded with all **179 problems** from **Striver's 180 – Master DSA Patterns** (17 modules, 33 patterns).

## Live Demo

- **Standalone Site (GitHub Pages):** https://ankitraj111.github.io/LeetCode-Clone/ *(enable Settings → Pages → Branch: `main` / `(root)`)*
- **Live Mirror:** https://ankitraj111.github.io/developer-profile-card/leetcode-clone/
- **Repository:** https://github.com/ankitraj111/LeetCode-Clone

## Features

- **Striver's 180 Master DSA Patterns (179 Problems)**
  - Organized across **17 modules** and **33 pattern subsections**
  - Difficulty tiers mapped cleanly: `Basic` → **Easy (3)**, `Core` → **Medium (107)**, `Pro` → **Hard (69)**
  - Concise **1-line question summary** right below every title in the problem table and inside the description pane
  - Full problem statement, examples, constraints, hints, and C++ solution for detailed entries (e.g., `#110 Delete a node in BST`)
  - Direct links to **Practice on TUF ↗** and **Open on LeetCode ↗**
  - Matched **C++ Editorial solutions** attached for overlapping problems
- **Split-Pane Coding Workspace**
  - Resizable vertical and horizontal splitters
  - Syntax-highlighted code editor (JavaScript, Python3, Java, C++) with line numbers, `Tab` indent, font size controls (`A-`/`A+`), copy, and reset
  - **Description**, **Editorial** (*Load in Editor*), **Submissions**, and **Notes** tabs
  - Built-in **Mark Solved** progress toggle, favorites star, streak counter, and timer
- **Filtering & Progress Tracking**
  - Quick filter cards: **Striver's 180 Patterns**, **Core Patterns**, **Pro Patterns**, and **DP & Graphs**
  - Search across problem titles, tags, companies, and 1-line question summaries
  - **Session Progress** donut ring, Easy/Medium/Hard progress bars, calendar widget, and Profile modal with activity heatmap
  - All progress, notes, code drafts, and theme preference persist in `localStorage`
- **Additional Views**
  - **Explore**, **Contest** (live countdown + ranking), and **Discuss** (filter, upvote, create new posts)

## Project Structure

```text
.
├── index.html               # Main layout, navbar, workspace, and modals
├── styles.css               # Dark/light theme tokens, split-pane layout, syntax colors
├── app.js                   # App logic, filters, editor, persistence, progress tracking
├── striver-180-patterns.js  # Exact 179 problems (module, pattern, tier, TUF & LeetCode links)
├── question-summaries.js    # Concise 1-line summary for every problem (1–179)
├── problem-details.js       # Full statements, examples, constraints, hints & editorials
├── striver-sheet.js         # Matched C++ reference solutions
├── problems.js              # Contest, Explore, Ranking, and Discuss seed data
├── interview.css            # Interview mode styling
├── interview-data.js        # Interview mode data
├── interview.js             # Interview mode logic
└── .nojekyll                # Direct static hosting on GitHub Pages
```

## Run Locally

No build step or dependencies required.

```bash
git clone https://github.com/ankitraj111/LeetCode-Clone.git
cd LeetCode-Clone
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Tech Stack

- **HTML5**, **CSS3** (CSS custom properties for Dark/Light themes, responsive grid/flex layouts)
- **Vanilla JavaScript (ES6+)** with `localStorage` persistence
- **Fonts:** Inter & JetBrains Mono

## Credits

- Problem list curated from [Striver's 180 – Master DSA Patterns](https://takeuforward.org/prep-hub/strivers-180-master-dsa-patterns) on TakeUForward
- C++ reference solutions sourced from [vineethm1627/SDE_Sheet_Striver](https://github.com/vineethm1627/SDE_Sheet_Striver)
