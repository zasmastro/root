const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const termBody = document.getElementById('termBody');
const bootText = document.getElementById('bootText');
const linesEl = document.getElementById('lines');
const promptLive = document.getElementById('promptLive');
const cmdInput = document.getElementById('cmdInput');

const projects = [
  ['Systems', 'built a Unix-inspired OS from scratch'],
  ['Bots & Automation', 'Discord bots, scripts, and automation tools'],
  ['Web & Design', 'sites and interfaces, end to end'],
  ['AI', 'built my own AI project'],
  ['Security', 'tools for authorized pentesting and defense'],
  ['Social Media', 'managed and grew social accounts']
];

const skills = [
  ['Programming', 'full-stack, automation, scripting, and tooling'],
  ['Design', 'UI/UX direction, interfaces, and visual polish'],
  ['Systems', 'low-level thinking, debugging, and custom builds'],
  ['Problem Solving', 'breaking down ideas and turning them into working projects']
];

const socials = [
  { name: 'Discord', url: 'https://discord.com/users/le_rk_ck_vk_tk_xk_gk_ik_pk' },
  { name: 'Instagram', url: 'https://www.instagram.com/primefills' },
  { name: 'Telegram', url: 'https://t.me/SMARIX_001' },
  { name: 'GitHub', url: 'https://github.com/zasmastro' }
];

function whoamiOutput() {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const p = document.createElement('p');
  p.className = 'lead';
  p.textContent = 'Cortex — that\'s just me being me.';
  wrap.appendChild(p);
  return wrap;
}

function aboutOutput() {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const p = document.createElement('p');
  p.className = 'lead';
  p.textContent = 'Self-taught builder exploring systems, automation, design, and software that feels alive.';

  const grid = document.createElement('div');
  grid.className = 'stat-grid';
  const cards = [
    ['Focus', 'Build useful things'],
    ['Style', 'Clean interfaces and sharp UX'],
    ['Mindset', 'Learn by doing'],
    ['Drive', 'Ship ideas fast']
  ];

  cards.forEach(([title, value]) => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    const strong = document.createElement('strong');
    strong.textContent = title;
    const span = document.createElement('span');
    span.textContent = value;
    card.append(strong, span);
    grid.appendChild(card);
  });

  wrap.append(p, grid);
  return wrap;
}

function projectsOutput() {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const list = document.createElement('div');
  list.className = 'project-list';
  projects.forEach(([name, desc]) => {
    const item = document.createElement('div');
    item.className = 'project-item';
    const title = document.createElement('strong');
    title.textContent = name;
    const detail = document.createElement('span');
    detail.textContent = desc;
    item.append(title, detail);
    list.appendChild(item);
  });
  wrap.appendChild(list);
  return wrap;
}

function skillsOutput() {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const list = document.createElement('div');
  list.className = 'skill-list';
  skills.forEach(([name, detail]) => {
    const item = document.createElement('div');
    item.className = 'skill-item';
    const title = document.createElement('strong');
    title.textContent = name;
    const span = document.createElement('span');
    span.textContent = detail;
    item.append(title, span);
    list.appendChild(item);
  });
  wrap.appendChild(list);
  return wrap;
}

function socialOutput() {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const list = document.createElement('div');
  list.className = 'social-list';
  socials.forEach(s => {
    const item = document.createElement('div');
    item.className = 'social-item';
    const a = document.createElement('a');
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
    const left = document.createElement('span'); left.textContent = s.name;
    const right = document.createElement('span'); right.textContent = s.url.replace('https://', '');
    a.append(left, right);
    item.appendChild(a);
    list.appendChild(item);
  });
  wrap.appendChild(list);
  return wrap;
}

function helpOutput() {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const list = document.createElement('div');
  list.className = 'command-grid';
  const commands = [
    ['whoami', 'show the identity line'],
    ['about', 'show a short bio'],
    ['ls', 'show current projects'],
    ['cat skills.txt', 'show skills'],
    ['cat social.txt', 'show social links'],
    ['date', 'show the current date'],
    ['clear', 'clear the screen']
  ];

  commands.forEach(([cmd, desc]) => {
    const item = document.createElement('div');
    item.className = 'command-item';
    const strong = document.createElement('strong');
    strong.className = 'cmd';
    strong.textContent = cmd;
    const span = document.createElement('span');
    span.className = 'desc';
    span.textContent = desc;
    item.append(strong, span);
    list.appendChild(item);
  });

  wrap.appendChild(list);
  return wrap;
}

function dateOutput() {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const p = document.createElement('p');
  p.textContent = new Date().toString();
  wrap.appendChild(p);
  return wrap;
}

function echoOutput(text) {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const p = document.createElement('p');
  p.textContent = text;
  wrap.appendChild(p);
  return wrap;
}

function errorOutput(cmd) {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const p = document.createElement('p');
  p.className = 'error-text';
  p.textContent = `command not found: ${cmd} — type 'help'`;
  wrap.appendChild(p);
  return wrap;
}

function jokeOutput(text) {
  const wrap = document.createElement('div');
  wrap.className = 'output';
  const p = document.createElement('p');
  p.textContent = text;
  wrap.appendChild(p);
  return wrap;
}

function sleep(ms) { return new Promise(r => setTimeout(r, reduceMotion ? 0 : ms)); }

async function typeInto(el, text, speed = 28) {
  if (reduceMotion) { el.textContent = text; return; }
  for (let i = 0; i < text.length; i++) {
    el.textContent += text[i];
    if (i % 3 === 0) scrollToBottom();
    await sleep(speed);
  }
}

function scrollToBottom() {
  termBody.scrollTop = termBody.scrollHeight;
}

async function typeBoot() {
  const bootLines = [
    'CORTEX OS v3.0.000',
    'initializing shell........ ok',
    'loading terminal........... ok',
    'warming up interface....... ok',
    'starting session\n',
    'Welcome back.'
  ];
  for (const line of bootLines) {
    const start = bootText.textContent;
    if (reduceMotion) {
      bootText.textContent = start + line + '\n';
    } else {
      for (const ch of line) {
        bootText.textContent += ch;
        scrollToBottom();
        await sleep(10);
      }
      bootText.textContent += '\n';
    }
    await sleep(reduceMotion ? 0 : 120);
  }
  await sleep(reduceMotion ? 0 : 300);
}

async function runCommand(cmdText, outputBuilder) {
  const line = document.createElement('div');
  line.className = 'line';
  const label = document.createElement('span');
  label.className = 'prompt-label';
  label.textContent = 'guest@cortex:~$ ';
  const typed = document.createElement('span');
  typed.className = 'typed';
  line.append(label, typed);
  linesEl.appendChild(line);
  scrollToBottom();

  await typeInto(typed, cmdText, 26);
  await sleep(reduceMotion ? 0 : 180);

  const output = outputBuilder();
  linesEl.appendChild(output);
  scrollToBottom();
  await sleep(reduceMotion ? 0 : 260);
}

async function runIntro() {
  await typeBoot();
  await runCommand('whoami', whoamiOutput);
  await runCommand('ls ~/projects', projectsOutput);
  await runCommand('cat skills.txt', skillsOutput);
  await runCommand('cat social.txt', socialOutput);
  enableLivePrompt();
}

function enableLivePrompt() {
  promptLive.hidden = false;
  cmdInput.focus();
  scrollToBottom();
}

const history = [];
let historyIndex = -1;

function printStaticLine(cmdText) {
  const line = document.createElement('div');
  line.className = 'line';
  const label = document.createElement('span');
  label.className = 'prompt-label';
  label.textContent = 'guest@cortex:~$ ';
  const typed = document.createElement('span');
  typed.className = 'typed';
  typed.textContent = cmdText;
  line.append(label, typed);
  linesEl.appendChild(line);
}

function handleCommand(raw) {
  const cmd = raw.trim();
  printStaticLine(cmd);
  if (cmd === '') { scrollToBottom(); return; }

  history.push(cmd);
  historyIndex = history.length;

  const normalized = cmd.toLowerCase();
  let output;

  if (normalized === 'help') output = helpOutput();
  else if (normalized === 'whoami') output = whoamiOutput();
  else if (normalized === 'about' || normalized === 'cat about.txt' || normalized === 'about.txt') output = aboutOutput();
  else if (normalized === 'ls' || normalized === 'ls ~/projects' || normalized === 'ls projects') output = projectsOutput();
  else if (normalized === 'cat skills.txt' || normalized === 'skills') output = skillsOutput();
  else if (normalized === 'cat social.txt' || normalized === 'social' || normalized === 'contacts') output = socialOutput();
  else if (normalized === 'date') output = dateOutput();
  else if (normalized === 'clear') { linesEl.innerHTML = ''; return; }
  else if (normalized === 'pwd') output = jokeOutput('~');
  else if (normalized.startsWith('echo ')) output = echoOutput(cmd.slice(5));
  else if (normalized.startsWith('sudo')) output = jokeOutput('Permission denied: nice try.');
  else output = errorOutput(cmd);

  linesEl.appendChild(output);
  scrollToBottom();
}

cmdInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    handleCommand(cmdInput.value);
    cmdInput.value = '';
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (historyIndex > 0) { historyIndex--; cmdInput.value = history[historyIndex]; }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (historyIndex < history.length - 1) { historyIndex++; cmdInput.value = history[historyIndex]; }
    else { historyIndex = history.length; cmdInput.value = ''; }
  }
});

termBody.addEventListener('click', () => cmdInput.focus());
runIntro();
