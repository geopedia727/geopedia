const REPO = '';
const LIST_FILE = 'js/player-list.json';

const DEVICE_NAMES = {
  keyboard: 'Keyboard',
  keypad: 'Keypad',
  mouse: 'Mouse',
  touch: 'Touchscreen',
  controller: 'Controller'
};

const FIELD_NAMES = {
  keyboard: 'Keyboard/Keypad',
  keyCount: 'Number of keys',
  dpi: 'DPI',
  debounce: 'Debounce time',
  actuation: 'Actuation point',
  press: 'Press sensitivity',
  release: 'Release sensitivity',
  continuous: 'Continuous rapid trigger',
  fps: 'FPS',
  tps: 'TPS',
  clickBetweenFrames: 'Click Between Frames'
};

const byId = id => document.getElementById(id);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
}

function fieldName(key) {
  if (FIELD_NAMES[key]) return FIELD_NAMES[key];
  if (/^[A-Z]| /.test(key)) return key;
  const words = key.replace(/([A-Z])/g, c => ' ' + c.toLowerCase());
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function fieldValue(value) {
  if (value === true) return 'Yes';
  if (value === false) return 'No';
  return escapeHtml(Array.isArray(value) ? value.join(', ') : value);
}

function deviceName(device) {
  return DEVICE_NAMES[device] || fieldName(String(device || 'unknown'));
}

function countryName(code) {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase());
  } catch (e) {
    return code;
  }
}

function flag(code) {
  if (!code) return '';
  const name = escapeHtml(countryName(code));
  const file = escapeHtml(code.toLowerCase());
  return `<span class="flag"><img src="https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/${file}.svg" alt="${name}" title="${name}"></span>`;
}

function playerFile(id) {
  return `data/${encodeURIComponent(id)}.json`;
}

function playerUrl(player) {
  return '/' + encodeURIComponent(player.id);
}

function playerInputs(player) {
  return player.inputs || [];
}

function inputKeys(input) {
  return [].concat(input.keys || input.buttons || []);
}

function keyList(input) {
  return inputKeys(input).map(key => `<kbd>${escapeHtml(key)}</kbd>`).join(' ');
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function allDevices(players) {
  return unique(players.flatMap(player => playerInputs(player).map(input => input.device)));
}

function allCountries(players) {
  return unique(players.map(player => player.country))
    .sort((a, b) => countryName(a).localeCompare(countryName(b)));
}

function usesDevice(player, device) {
  return playerInputs(player).some(input => input.device === device);
}

function searchPlayers(players, query) {
  const text = query.trim().toLowerCase();
  return players.filter(player =>
    [player.id, player.name, player.realName].some(value => value && value.toLowerCase().includes(text)));
}

function usesInputNamed(player, query) {
  const words = query.trim().toLowerCase().split(/\s+/);
  const { keyboard, keypad, mouse } = player.hardware || {};
  const names = [keyboard, keypad, mouse, ...playerInputs(player).flatMap(input => [input.label, input.model])];
  return names.some(name => name && words.every(word => String(name).toLowerCase().includes(word)));
}

function rapidTriggerStatus(player) {
  const settings = playerInputs(player).map(input => input.rapidTrigger).filter(Boolean);
  if (!settings.length) return '-';
  return settings.some(setting => setting.enabled) ? 'On' : 'Off';
}

function playerTable(players) {
  if (!players.length) return '<p>No players found.</p>';
  const rows = players.map(player => {
    const inputs = playerInputs(player);
    return `<tr>
<td>${flag(player.country)} <a href="${playerUrl(player)}">${escapeHtml(player.name)}</a></td>
<td>${inputs.map(input => escapeHtml(deviceName(input.device))).join('<br>') || '-'}</td>
<td>${inputs.map(input => keyList(input) || '-').join('<br>') || '-'}</td>
<td>${rapidTriggerStatus(player)}</td>
</tr>`;
  });
  return `<div class="table-responsive"><table class="wikitable player-table">
<tbody><tr><th>Player</th><th>Input</th><th>Keys</th><th>Rapid Trigger</th></tr>
${rows.join('\n')}</tbody></table></div>`;
}

function settingRows(settings, skip = []) {
  return Object.entries(settings)
    .filter(([key, value]) => !skip.includes(key) && value !== '' && value !== null)
    .map(([key, value]) => `<tr><th>${escapeHtml(fieldName(key))}</th><td>${fieldValue(value)}</td></tr>`)
    .join('\n');
}

function editSection() {
  if (!REPO) return '';
  return `<span class="mw-editsection">[<a href="${byId('editTab').href}">edit</a>]</span>`;
}

function heading(level, id, text) {
  return `<h${level}><span class="mw-headline" id="${id}">${escapeHtml(text)}</span>${editSection()}</h${level}>`;
}

function inputTitle(input) {
  return deviceName(input.device) + (input.label ? ` (${input.label})` : '');
}

function infobox(player) {
  const cells = [
    ['Name', escapeHtml(player.realName || '')],
    ['Nationality', player.country ? `${flag(player.country)} ${escapeHtml(countryName(player.country))}` : ''],
    ['Born', escapeHtml(player.born || '')],
    ['Input', playerInputs(player).map(input => escapeHtml(deviceName(input.device))).join(', ')]
  ].filter(cell => cell[1]);
  const links = Object.entries(player.links || {}).filter(([, url]) => /^https?:\/\//i.test(url));

  return `<div class="fo-nttax-infobox-wrapper infobox-geometrydash">
<div class="fo-nttax-infobox">
<div><div class="infobox-header wiki-backgroundcolor-light">${escapeHtml(player.name)}</div></div>
<div class="infobox-image-wrapper"><div class="infobox-image"><img src="${escapeHtml(player.image || 'img/players/placeholder.svg')}" alt="${escapeHtml(player.name)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='img/players/placeholder.svg'"></div></div>
<div><div class="infobox-header wiki-backgroundcolor-light infobox-header-2">Player Information</div></div>
${cells.map(([name, value]) => `<div><div class="infobox-cell-2 infobox-description">${name}:</div><div class="infobox-cell-2">${value}</div></div>`).join('\n')}
${links.length ? `<div><div class="infobox-header wiki-backgroundcolor-light infobox-header-2">Links</div></div>
<div><div class="infobox-center infobox-icons">${links.map(([name, url]) => `<a target="_blank" rel="nofollow noopener" class="external text" href="${escapeHtml(url)}">${escapeHtml(name)}</a>`).join(' ')}</div></div>` : ''}
</div>
</div>`;
}

function tableOfContents(player) {
  const inputs = playerInputs(player);
  const item = (level, id, number, text, children = '') =>
    `<li class="toclevel-${level}"><a href="${escapeHtml(location.pathname)}#${id}"><span class="tocnumber">${number}</span> <span class="toctext">${escapeHtml(text)}</span></a>${children}</li>`;
  const inputNumber = player.hardware ? 2 : 1;
  const inputItems = inputs.map((input, i) => item(2, `Input_${i + 1}`, `${inputNumber}.${i + 1}`, inputTitle(input))).join('\n');
  return `<div id="toc" class="toc" role="navigation" aria-labelledby="mw-toc-heading">
<div class="toctitle"><h2 id="mw-toc-heading">Contents</h2></div>
<ul>
${player.hardware ? item(1, 'Hardware', '1', 'Hardware') : ''}
${item(1, 'Input_Settings', inputNumber, 'Input Settings', inputItems ? `<ul>${inputItems}</ul>` : '')}
${player.gameSettings ? item(1, 'Game_Settings', inputNumber + 1, 'Game Settings') : ''}
</ul>
</div>`;
}

function inputSection(input, index) {
  const keys = inputKeys(input);
  const trigger = input.rapidTrigger;
  const skip = ['device', 'label', 'keys', 'buttons', 'rapidTrigger', 'notes'];
  return `${heading(3, `Input_${index + 1}`, inputTitle(input))}
<div class="input-settings input-settings-${escapeHtml(input.device)}">
${drawDevice(input, keys)}
<div class="input-tables">
<table class="wikitable settings-table"><tbody>
<tr><th colspan="2" class="wiki-backgroundcolor-light">${escapeHtml(deviceName(input.device))}</th></tr>
${keys.length ? `<tr><th>${input.device === 'mouse' ? 'Buttons used' : 'Keys used'}</th><td>${keyList(input)}</td></tr>` : ''}
${settingRows(input, skip)}
</tbody></table>
${trigger ? `<table class="wikitable settings-table"><tbody>
<tr><th colspan="2" class="wiki-backgroundcolor-light">Rapid Trigger</th></tr>
<tr><th>Enabled</th><td class="${trigger.enabled ? 'bg-win' : 'bg-loss'}">${trigger.enabled ? 'Yes' : 'No'}</td></tr>
${settingRows(trigger, ['enabled'])}
</tbody></table>` : ''}
</div>
</div>
${input.notes ? `<p>${escapeHtml(input.notes)}</p>` : ''}`;
}

function biography(player) {
  return [].concat(player.bio || []).map(text => `<p>${escapeHtml(text)}</p>`).join('\n');
}

function requestedPlayer() {
  if (location.pathname === '/player.html' || location.pathname === '/player') {
    return (new URLSearchParams(location.search).get('id') || '').toLowerCase();
  }
  try {
    return decodeURIComponent(location.pathname).replace(/^\/|\/$/g, '').toLowerCase();
  } catch (e) {
    return '';
  }
}

async function findPlayer(id) {
  if (!id || id.includes('/')) return null;
  const player = await loadPlayer(id);
  if (player) return player;
  const players = await loadPlayers();
  return players.find(p => p.id.toLowerCase() === id || p.name.toLowerCase() === id);
}

async function renderPlayer() {
  const id = requestedPlayer();
  if (id === 'players') {
    location.replace('/players');
    return;
  }
  const player = await findPlayer(id);
  const output = document.querySelector('.mw-parser-output');

  if (!player) {
    document.title = 'Page not found - geopedia';
    byId('firstHeading').textContent = 'Page not found';
    output.innerHTML = '<div class="noarticletext"><p>There is currently no page here. See the <a href="/players">player list</a>.</p></div>';
    return;
  }

  if (location.pathname + location.search !== playerUrl(player)) {
    history.replaceState(null, '', playerUrl(player) + location.hash);
  }
  setupTabs(player);
  document.title = `${player.name} - geopedia`;
  byId('firstHeading').innerHTML = `${flag(player.country)} ${escapeHtml(player.name)}`;
  output.innerHTML = [
    infobox(player),
    biography(player),
    tableOfContents(player),
    player.hardware ? `${heading(2, 'Hardware', 'Hardware')}
<table class="wikitable settings-table"><tbody>${settingRows(player.hardware)}</tbody></table>` : '',
    heading(2, 'Input_Settings', 'Input Settings'),
    playerInputs(player).map(inputSection).join('\n') || '<p>No input settings have been added.</p>',
    player.gameSettings ? `${heading(2, 'Game_Settings', 'Game Settings')}
<table class="wikitable settings-table"><tbody>${settingRows(player.gameSettings)}</tbody></table>` : ''
  ].join('\n');

  const target = location.hash && byId(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

async function renderPlayerList() {
  const players = await loadPlayers();
  const form = byId('filterForm');
  const { q, input, device, country } = form.elements;
  const params = new URLSearchParams(location.search);
  const sorted = [...players].sort((a, b) => a.name.localeCompare(b.name));

  allDevices(players).forEach(value => device.add(new Option(deviceName(value), value)));
  allCountries(players).forEach(value => country.add(new Option(countryName(value), value)));
  q.value = params.get('q') || '';
  input.value = params.get('input') || '';
  if (allDevices(players).includes(params.get('device'))) device.value = params.get('device');
  if (allCountries(players).includes(params.get('country'))) country.value = params.get('country');

  function update() {
    byId('playerTable').innerHTML = playerTable(searchPlayers(sorted, q.value).filter(player =>
      (!input.value.trim() || usesInputNamed(player, input.value)) &&
      (!device.value || usesDevice(player, device.value)) &&
      (!country.value || player.country === country.value)));
  }

  form.addEventListener('input', update);
  form.addEventListener('submit', event => event.preventDefault());
  update();
}

async function renderMainPage() {
  const players = await loadPlayers();
  const recent = [...players].sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
  const listItem = (param, value, text, count) =>
    `<li><a href="/players?${param}=${encodeURIComponent(value)}">${text}</a> (${count})</li>`;

  byId('recentPlayers').innerHTML = playerTable(recent.slice(0, 10));
  byId('inputList').innerHTML = allDevices(players).map(device =>
    listItem('device', device, escapeHtml(deviceName(device)), players.filter(p => usesDevice(p, device)).length)).join('');
  byId('countryList').innerHTML = allCountries(players).map(code =>
    listItem('country', code, `${flag(code)} ${escapeHtml(countryName(code))}`, players.filter(p => p.country === code).length)).join('');
}

function setupSearch() {
  const form = byId('searchform');
  const input = byId('searchInput');
  const results = byId('searchResults');
  let players = [];

  input.addEventListener('focus', async () => {
    players = await loadPlayers();
  });

  input.addEventListener('input', async () => {
    players = await loadPlayers();
    const found = input.value.trim() ? searchPlayers(players, input.value).slice(0, 8) : [];
    results.innerHTML = found.map(player =>
      `<a href="${playerUrl(player)}">${flag(player.country)} ${escapeHtml(player.name)}</a>`).join('');
    results.hidden = !found.length;
  });

  form.addEventListener('submit', event => {
    const name = input.value.trim().toLowerCase();
    const player = players.find(p => p.name.toLowerCase() === name);
    if (player) {
      event.preventDefault();
      location.href = playerUrl(player);
    }
  });

  document.addEventListener('click', event => {
    if (!form.contains(event.target)) results.hidden = true;
  });
}

function setupTheme() {
  const classes = document.documentElement.classList;
  const button = byId('themeToggle');
  const isDark = () => classes.contains('theme--dark');
  const update = () => { button.textContent = isDark() ? 'Light' : 'Dark'; };

  button.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    classes.remove('theme--dark', 'theme--light');
    classes.add('theme--' + next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}
    update();
  });
  update();
}

function setupTabs(player) {
  if (!REPO) return;
  const tabs = byId('p-views');
  const file = playerFile(player.id);
  tabs.innerHTML = `<li class="active"><a href="${escapeHtml(location.pathname)}">Page</a></li>
<li><a id="editTab" href="https://github.com/${REPO}/edit/main/${file}">Edit</a></li>
<li><a href="https://github.com/${REPO}/commits/main/${file}">History</a></li>`;
  tabs.hidden = false;
}

function showError(message) {
  const box = document.createElement('div');
  box.className = 'error';
  box.textContent = message;
  document.querySelector('.mw-parser-output').prepend(box);
}

async function loadJson(file) {
  const response = await fetch(file, { cache: 'no-cache' });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Could not load ${file} (${response.status})`);
  try {
    return JSON.parse(await response.text());
  } catch (error) {
    throw new Error(`There is a mistake in ${file}: ${error.message}`);
  }
}

async function loadPlayer(id) {
  const player = await loadJson(playerFile(id));
  if (!player) return null;
  if (!player.name) throw new Error(`${playerFile(id)} has no name`);
  player.id = id;
  return player;
}

async function listPlayers() {
  const response = await fetch(LIST_FILE, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Could not load ${LIST_FILE} (${response.status})`);
  return response.json();
}

async function fetchPlayers() {
  const ids = await listPlayers();
  const players = await Promise.all(ids.map(id => loadPlayer(id).catch(error => showError(error.message))));
  return players.filter(Boolean);
}

let playersRequest;

function loadPlayers() {
  playersRequest = playersRequest || fetchPlayers();
  return playersRequest;
}

const PAGES = {
  'page-Main_Page': renderMainPage,
  'page-Players': renderPlayerList,
  'page-Player': renderPlayer
};

if (/\/(index|players)\.html$/.test(location.pathname)) {
  const path = location.pathname.replace(/(index)?\.html$/, '');
  history.replaceState(null, '', path + location.search + location.hash);
}

setupTheme();
setupSearch();
Object.keys(PAGES).forEach(name => {
  if (document.body.classList.contains(name)) {
    PAGES[name]().catch(error => showError(error.message));
  }
});
