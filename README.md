# Neon Codex Lab

Neon Codex Lab is a static prototype for a personal coding-learning workspace inspired by Replit, Codex, and CodePen. It combines a chatbot-style mentor, Linux-terminal simulator, course roadmap, project showcase, publishing checklist, rainbow gradients, digital rain, stars, and scroll-triggered visual transitions.

## How to use it

1. Open `index.html` in a browser.
2. Scroll through the panels to see the background theme shift.
3. Use the Chat Mentor mockup to ask practice questions.
4. Click terminal command buttons to simulate common web-development workflows.
5. Replace the course cards and showcase cards with your own lessons, labs, screenshots, and GitHub links.


## Step-by-step roadmap

If you are wondering what to do next, follow the detailed build plan in [`docs/STEP_BY_STEP.md`](docs/STEP_BY_STEP.md). Start by running the static prototype, then convert it to React, add lessons, keep the terminal simulated until you have a secure sandbox, and publish projects only after reviewing secrets and documentation.

## Suggested next build steps

- Add a real editor with Monaco or CodeMirror.
- Connect the terminal to a secure sandbox service instead of executing commands directly in the browser.
- Add authentication so private notes and progress stay personal.
- Store course progress in a database.
- Integrate GitHub OAuth for repository creation, commits, pull requests, and showcase publishing.
- Add lesson pages for HTML, CSS, JavaScript, React, Python, Node, Linux, and Git.

## Safety notes

A real terminal should run in an isolated container with strict resource limits, no unreviewed secret access, and an allowlist of commands for beginners. Never expose host-system shell access directly from a public website.
