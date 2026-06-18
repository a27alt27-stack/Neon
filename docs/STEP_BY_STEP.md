# Step-by-step plan for building your personal coding app

This guide turns the prototype into an actionable roadmap. Follow the phases in order. Do not try to build the AI chat, real terminal, lessons, GitHub publishing, and portfolio marketplace all at once.

## Phase 1: Run the current prototype

1. Open the project folder in your editor.
2. Open `index.html` in your browser, or run a local static server:

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

3. Visit `http://127.0.0.1:8000/index.html`.
4. Scroll through every section and write down what you want to keep, remove, or rename.
5. Replace the sample showcase cards with three projects you actually want to build.

## Phase 2: Decide the first real version

Build version 1 as a learning dashboard, not a full cloud IDE. Your first version should include:

1. A home page that explains the app.
2. A course page with lessons for HTML, CSS, JavaScript, Git, React, and Linux basics.
3. A project showcase page for your completed labs.
4. A simulated terminal that teaches commands without running real server commands.
5. A chatbot prompt area that stores your questions and answers locally.
6. A progress checklist saved in the browser with `localStorage`.

Save these advanced features for later:

- Real Linux containers.
- Real package installs from the browser.
- Real GitHub OAuth.
- Multi-user accounts.
- Paid course publishing.

## Phase 3: Convert the static prototype into a React app

1. Install Node.js.
2. Create a Vite React project:

   ```bash
   npm create vite@latest neon-codex-lab -- --template react
   cd neon-codex-lab
   npm install
   npm run dev
   ```

3. Move the current page into components:
   - `Header.jsx`
   - `Hero.jsx`
   - `Architecture.jsx`
   - `TerminalLab.jsx`
   - `Curriculum.jsx`
   - `Showcase.jsx`
   - `PublishChecklist.jsx`
   - `StarfieldCanvas.jsx`
   - `DigitalRainCanvas.jsx`
4. Move shared colors and layout rules into `src/styles.css`.
5. Confirm the page still works before adding any backend.

## Phase 4: Build the lesson system

Create one folder per topic:

```text
lessons/
  html/
  css/
  javascript/
  git-github/
  react/
  linux-terminal/
```

Each lesson should include:

1. A goal: what you will know by the end.
2. A short explanation.
3. A code example.
4. A hands-on lab.
5. A checklist.
6. A reflection question.
7. A mini project to add to your showcase.

Start with this first lesson order:

1. HTML page structure.
2. CSS colors, spacing, and responsive layout.
3. JavaScript click events.
4. Git init, add, commit, branch, and pull request.
5. React components and props.
6. Linux commands: `pwd`, `ls`, `cd`, `mkdir`, `touch`, `cat`, `cp`, `mv`, and `rm`.

## Phase 5: Add a safe terminal experience

For version 1, keep the terminal simulated. Teach commands by showing expected output.

For a future real terminal:

1. Run commands only inside isolated containers.
2. Set CPU, memory, disk, and time limits.
3. Block access to host files and secrets.
4. Use beginner-safe allowlists for lessons.
5. Log commands for learning review.
6. Destroy each sandbox after a session.

Never connect a public website directly to your host machine shell.

## Phase 6: Add chatbot guidance

Start simple:

1. Add a text box for questions.
2. Save the conversation in browser storage.
3. Create preset mentor responses for common topics.
4. Add buttons like “Explain this error,” “Give me a lab,” and “Review my checklist.”

Later, connect a real AI API:

1. Put API keys on a backend server, not in browser JavaScript.
2. Send only the lesson, selected code, and user question.
3. Ask the model for beginner-friendly explanations.
4. Store summaries, not private secrets.

## Phase 7: Add GitHub and publishing

Start manually:

1. Create a GitHub repository.
2. Commit after each lesson or lab.
3. Write a README for every project.
4. Add screenshots to your showcase.
5. Deploy static projects with GitHub Pages, Netlify, Vercel, or another static host.

Later, automate:

1. Add GitHub OAuth.
2. Let users create repos from templates.
3. Generate pull request summaries.
4. Publish selected showcases only after a safety review.

## Phase 8: Track progress

Track these items for each lesson:

- Not started.
- Reading done.
- Lab completed.
- Project committed.
- Screenshot added.
- Reflection written.
- Ready to publish.

A useful progress record looks like this:

```json
{
  "lesson": "React components",
  "status": "lab completed",
  "proof": ["commit link", "screenshot", "notes"],
  "nextStep": "Turn the component into a showcase card"
}
```

## Phase 9: Keep improving the visual design

Use the current rainbow-space style as the base. Improve it in small passes:

1. Make one section easier to read.
2. Add one animation.
3. Test on mobile.
4. Reduce motion if it feels distracting.
5. Ask whether the design helps learning or only looks cool.

## Phase 10: Weekly build routine

Use this routine every week:

1. Pick one topic.
2. Read one lesson.
3. Complete one lab.
4. Commit your work.
5. Write three notes about what you learned.
6. Add one screenshot or demo link.
7. Update your progress checklist.
8. Decide whether the project stays private or gets published.

