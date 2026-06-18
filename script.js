const themes = {
  aurora: ['#10002b', '#001f54', '#00f5d4', '#ff00a8'],
  spectrum: ['#2d006b', '#003566', '#fee440', '#00bbf9'],
  nebula: ['#240046', '#3c096c', '#9b5de5', '#00f5d4'],
  comet: ['#001219', '#005f73', '#ee9b00', '#ca6702'],
  orbit: ['#03045e', '#0077b6', '#90e0ef', '#ff006e'],
  eclipse: ['#07000f', '#3a0ca3', '#4cc9f0', '#f72585']
};

const root = document.documentElement;
const panels = document.querySelectorAll('.scroll-panel');
const revealTargets = document.querySelectorAll('.feature-card, .project-card, .timeline article, .command-card, .chatbot, .terminal, .checklist');
revealTargets.forEach((target) => target.classList.add('reveal'));

const panelObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const [bgA, bgB, accent, accentTwo] = themes[entry.target.dataset.theme];
    root.style.setProperty('--bg-a', bgA);
    root.style.setProperty('--bg-b', bgB);
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-two', accentTwo);
  });
}, { threshold: 0.55 });
panels.forEach((panel) => panelObserver.observe(panel));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.18 });
revealTargets.forEach((target) => revealObserver.observe(target));

const chatLog = document.querySelector('#chat-log');
const chatInput = document.querySelector('#chat-input');
const askButton = document.querySelector('#ask-button');
const terminalOutput = document.querySelector('#terminal-output');
const commandButtons = document.querySelectorAll('[data-command]');

const mentorAnswers = [
  'Start with one lesson goal, then create a tiny project that proves the skill.',
  'Use GitHub from day one: commit often, write a README, and track issues as learning tasks.',
  'For React, split the interface into components: Header, Terminal, ChatCoach, CourseMap, and Showcase.',
  'Before publishing, remove secrets, add screenshots, run tests, and document what you learned.'
];

function appendLine(container, text, className = '') {
  const line = document.createElement('p');
  line.className = className;
  line.textContent = text;
  container.appendChild(line);
  container.scrollTop = container.scrollHeight;
}

function askMentor() {
  const question = chatInput.value.trim() || 'How do I start?';
  appendLine(chatLog, `You: ${question}`);
  const answer = mentorAnswers[Math.floor(Math.random() * mentorAnswers.length)];
  appendLine(chatLog, `Mentor: ${answer}`, 'mentor');
  chatInput.value = '';
}

askButton.addEventListener('click', askMentor);
chatInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') askMentor();
});

const commandResponses = {
  help: ['Available labs:', 'create react-app  → scaffold a React learning project', 'git workflow      → practice branch, commit, pull request', 'run tests         → simulate quality checks'],
  'create react-app': ['npx create-vite neon-portfolio --template react', 'cd neon-portfolio', 'npm install', 'npm run dev', 'Preview ready. Add this build to your showcase.'],
  'git workflow': ['git checkout -b lesson/react-banner', 'git add .', 'git commit -m "Add animated React banner"', 'git push origin lesson/react-banner', 'Open a pull request with screenshots and notes.'],
  'run tests': ['npm run lint', 'npm run test', 'npm run build', 'All checks passed in the simulated lab.']
};

commandButtons.forEach((button) => {
  button.addEventListener('click', () => {
    appendLine(terminalOutput, `$ ${button.dataset.command}`);
    commandResponses[button.dataset.command].forEach((line, index) => {
      setTimeout(() => appendLine(terminalOutput, line), index * 120);
    });
  });
});
appendLine(chatLog, 'Mentor: Ask me for a website lesson, GitHub workflow, React plan, or publishing checklist.');
appendLine(terminalOutput, '$ help');
commandResponses.help.forEach((line) => appendLine(terminalOutput, line));

function animateStars() {
  const canvas = document.querySelector('#starfield');
  const ctx = canvas.getContext('2d');
  const stars = Array.from({ length: 160 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .2, s: Math.random() * .25 + .05 }));
  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    stars.forEach((star) => {
      star.y += star.s / canvas.height;
      if (star.y > 1) star.y = 0;
      ctx.globalAlpha = 0.25 + Math.random() * 0.75;
      ctx.beginPath();
      ctx.arc(star.x * canvas.width, star.y * canvas.height, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  addEventListener('resize', resize);
  resize();
  draw();
}

function animateRain() {
  const canvas = document.querySelector('#matrix-rain');
  const ctx = canvas.getContext('2d');
  const glyphs = '01{}[]<>/\\ React Git HTML CSS JS Python Linux';
  let columns = [];
  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    columns = Array.from({ length: Math.floor(canvas.width / 18) }, () => Math.random() * canvas.height);
  }
  function draw() {
    ctx.fillStyle = 'rgba(2, 1, 10, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = '16px monospace';
    columns.forEach((y, index) => {
      const hue = (index * 19 + performance.now() / 60) % 360;
      ctx.fillStyle = `hsl(${hue}, 100%, 70%)`;
      ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], index * 18, y);
      columns[index] = y > canvas.height + Math.random() * 1200 ? 0 : y + 18;
    });
    requestAnimationFrame(draw);
  }
  addEventListener('resize', resize);
  resize();
  draw();
}

animateStars();
animateRain();
