# Contributing

How the three of us work on Campus Connect without stepping on each other.

## First time setup

```bash
git clone https://github.com/dineshbachchani1234/campus-connect.git
cd campus-connect
npm install
npm run dev
```

Recommended VS Code extensions: Tailwind CSS IntelliSense, Prettier, oxc.

### Design skills for Claude Code (everyone, once per machine)

We all design with the same two Claude Code skills, so screens stay consistent:

```bash
npm run setup:skills
```

Then start a new Claude Code session in this folder. Before any UI work, ask Claude to use the **campus-connect-ui** and **apple-design** skills, for example: "Use the campus-connect-ui and apple-design skills to build the My Groups screen for issue #9." To review a screen, ask: "Run an apple-design review of the Create a plan screen."

- `campus-connect-ui` lives in this repo (`.claude/skills/`). It holds our rules: 44px tap targets, contrast, tokens, button emphasis, feedback items 1 to 6, copy, and the PR checklist.
- `apple-design` is Apple's Human Interface Guidelines. It installs to your home folder and is not committed, because it contains Apple's text.

## Every task

1. **Pick your issue** on the project board and move it to In progress.
2. **Update main and branch off it**
   ```bash
   git checkout main
   git pull
   git checkout -b feat/plans-details-join
   ```
   Branch names: `feat/<area>-<thing>` for new work, `fix/<area>-<thing>` for bugs, `design/<area>-<thing>` for small visual tweaks.
3. **Build it.** Replace the `PlaceholderScreen` in your screen with the real UI. Reuse the shared components in `src/components/` before making new ones.
4. **Check it**
   ```bash
   npm run format
   npm run check
   ```
5. **Commit and push**
   ```bash
   git add .
   git commit -m "Plan details: who is going and join button"
   git push -u origin feat/plans-details-join
   ```
6. **Open a pull request** into `main` and fill in the template. Add `Closes #<issue number>`. If it addresses in-class feedback, say which number and add a before and after screenshot.
7. **Ask a teammate to review** on the Vercel preview link. Fix what they find.
8. **Squash and merge** once CI is green and it is approved. Delete the branch.

## Rules of thumb

- Never push straight to `main`. It is protected.
- Keep pull requests small, one screen or one component each. Small PRs get reviewed fast.
- If you change a shared component (`PlanCard`, `Button`, `FormField`...), say so in the PR, since it affects everyone's screens.
- If you need new state or a new action, add it to `src/store/useAppStore.ts` and mention it in the PR.
- New colors or sizes go in `src/styles/tokens.css`, not hard coded in a screen.
- Every screen needs a way forward and a way back, and handles its empty or error state.
- Write UI text in plain, friendly words. No jargon.

## Design checklist before you open a PR

The full list is in `.claude/skills/campus-connect-ui/SKILL.md`. The short version:

- Works at phone width (375px), tablet (768px) and laptop (1440px)
- Every tappable thing looks tappable and is at least 44px tall
- You can reach every control with Tab and see the focus ring
- Each action gives visible feedback (toast, new screen or state change)
- Text inputs have a label, and errors appear under the field

## Getting unstuck

Post in the team chat with a screenshot and the branch name. If Git gets messy, do not force push to a shared branch; ask first.
