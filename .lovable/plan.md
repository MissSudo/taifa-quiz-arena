# TriviaKe game hub redesign

## What will change
- Replace the blank home screen with a responsive, playable TriviaKe game hub inspired by the linked page.
- Improve the first-screen hierarchy: clear brand and leaderboard access, player/run summary, one featured challenge, and scannable category choices.
- Build a short front-end demo round with timed multiple-choice questions, visible progress, answer feedback, final score, and replay/category selection.
- Use a distinctive arcade palette and clear, accessible controls that work on mobile and desktop.

## Technical details
- Keep the experience on `/` and use local UI state; no live scoring service or persistent leaderboard is connected in this project.
- Add app-specific page metadata, update shared design tokens, and document the single-route demo structure in `AGENTS.md`.
- Verify the game flow in the browser at desktop and mobile sizes, then run the existing routing test and check the preview build log.
