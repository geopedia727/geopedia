const formLink = 'https://docs.google.com/forms/d/e/1FAIpQLScn9pmKKZqStMqLs6jGzGAdemFOcN930sn7xBlZuqb-2Fpc9w/viewform';
const githubRepo = '';
const defaultPicture = 'img/players/placeholder.svg';

let allPlayers = null;

function cleanText(text) {
  text = String(text);
  text = text.replaceAll('&', '&amp;');
  text = text.replaceAll('<', '&lt;');
  text = text.replaceAll('>', '&gt;');
  text = text.replaceAll('"', '&quot;');
  text = text.replaceAll("'", '&#39;');
  return text;
}

function showError(message) {
  const errorBox = document.createElement('div');
  errorBox.className = 'error';
  errorBox.textContent = message;
  document.getElementById('pageContent').prepend(errorBox);
}


function setupFormLinks() {
  if (!formLink) {
    return;
  }
  const links = document.querySelectorAll('.form-link');
  for (let i = 0; i < links.length; i++) {
    links[i].href = formLink;
  }
}

async function loadPlayer(id) {
  const file = 'data/' + encodeURIComponent(id) + '.json';
  const response = await fetch(file, { cache: 'no-cache' });

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error('Could not load ' + file);
  }

  const text = await response.text();
  let player;
  try {
    player = JSON.parse(text);
  } catch (error) {
    throw new Error('There is a mistake in ' + file + ': ' + error.message);
  }

  if (!player.name) {
    throw new Error(file + ' has no name');
  }
  player.id = id;
  return player;
}

async function loadPlayerOrShowError(id) {
  try {
    return await loadPlayer(id);
  } catch (error) {
    showError(error.message);
    return null;
  }
}

async function downloadAllPlayers() {
  const response = await fetch('js/player-list.json', { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error('Could not load the player list');
  }
  const ids = await response.json();

  const downloads = [];
  for (let i = 0; i < ids.length; i++) {
    downloads.push(loadPlayerOrShowError(ids[i]));
  }
  const results = await Promise.all(downloads);

  const players = [];
  for (let i = 0; i < results.length; i++) {
    if (results[i]) {
      players.push(results[i]);
    }
  }
  return players;
}

function loadAllPlayers() {
  if (allPlayers === null) {
    allPlayers = downloadAllPlayers();
  }
  return allPlayers;
}


function getInputTypeName(inputType) {
  if (inputType === 'keyboard') {
    return 'Keyboard';
  }
  if (inputType === 'keypad') {
    return 'Keypad';
  }
  if (inputType === 'mouse') {
    return 'Mouse';
  }
  if (inputType === 'touch') {
    return 'Touchscreen';
  }
  if (inputType === 'controller') {
    return 'Controller';
  }
  return makeTitle(inputType || 'unknown');
}

function makeTitle(name) {
  if (name.includes(' ') || name[0] === name[0].toUpperCase()) {
    return name;
  }

  let title = name[0].toUpperCase();
  for (let i = 1; i < name.length; i++) {
    const letter = name[i];
    if (letter >= 'A' && letter <= 'Z') {
      title += ' ' + letter.toLowerCase();
    } else {
      title += letter;
    }
  }
  return title;
}

function getCountryName(country) {
  try {
    const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
    return countryNames.of(country.toUpperCase());
  } catch (error) {
    return country;
  }
}

function getFlag(country) {
  if (!country) {
    return '';
  }
  const name = cleanText(getCountryName(country));
  const url = 'https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/' + cleanText(country.toLowerCase()) + '.svg';
  return '<span class="flag"><img src="' + url + '" alt="' + name + '" title="' + name + '"></span>';
}

function getPlayerUrl(player) {
  return '/' + encodeURIComponent(player.id);
}

function getInputs(player) {
  if (player.inputs) {
    return player.inputs;
  }
  return [];
}

function getKeys(input) {
  let keys = input.keys || input.buttons || [];
  if (!Array.isArray(keys)) {
    keys = [keys];
  }
  return keys;
}

function getKeysHtml(input) {
  const keys = getKeys(input);
  const boxes = [];
  for (let i = 0; i < keys.length; i++) {
    boxes.push('<kbd>' + cleanText(keys[i]) + '</kbd>');
  }
  return boxes.join(' ');
}

function getInputTitle(input) {
  let title = getInputTypeName(input.device);
  if (input.label) {
    title += ' (' + input.label + ')';
  }
  return title;
}

function getInputName(player, input) {
  if (input.label) {
    return input.label;
  }

  const hardware = player.hardware || {};
  if (input.device === 'keyboard' || input.device === 'keypad') {
    return hardware.keyboard || '-';
  }
  if (input.device === 'mouse') {
    return hardware.mouse || '-';
  }
  return '-';
}

function getRapidTriggerText(player) {
  const inputs = getInputs(player);
  let text = '-';
  for (let i = 0; i < inputs.length; i++) {
    const rapidTrigger = inputs[i].rapidTrigger;
    if (rapidTrigger) {
      if (rapidTrigger.enabled) {
        return 'On';
      }
      text = 'Off';
    }
  }
  return text;
}


function getAllInputTypes(players) {
  const inputTypes = [];
  for (let i = 0; i < players.length; i++) {
    const inputs = getInputs(players[i]);
    for (let j = 0; j < inputs.length; j++) {
      const inputType = inputs[j].device;
      if (inputType && !inputTypes.includes(inputType)) {
        inputTypes.push(inputType);
      }
    }
  }
  return inputTypes;
}

function getAllCountries(players) {
  const countries = [];
  for (let i = 0; i < players.length; i++) {
    const country = players[i].country;
    if (country && !countries.includes(country)) {
      countries.push(country);
    }
  }
  countries.sort(function (a, b) {
    return getCountryName(a).localeCompare(getCountryName(b));
  });
  return countries;
}

function matchesPlayerName(player, search) {
  search = search.trim().toLowerCase();
  if (player.name.toLowerCase().includes(search)) {
    return true;
  }
  if (player.id.toLowerCase().includes(search)) {
    return true;
  }
  return false;
}

function matchesInputName(player, search) {
  const words = search.trim().toLowerCase().split(/\s+/);
  const hardware = player.hardware || {};
  const inputs = getInputs(player);

  const inputNames = [hardware.keyboard, hardware.keypad, hardware.mouse];
  for (let i = 0; i < inputs.length; i++) {
    inputNames.push(inputs[i].label);
    inputNames.push(inputs[i].model);
  }

  for (let i = 0; i < inputNames.length; i++) {
    if (!inputNames[i]) {
      continue;
    }
    const inputName = String(inputNames[i]).toLowerCase();
    let hasEveryWord = true;
    for (let j = 0; j < words.length; j++) {
      if (!inputName.includes(words[j])) {
        hasEveryWord = false;
      }
    }
    if (hasEveryWord) {
      return true;
    }
  }
  return false;
}

function matchesInputType(player, inputType) {
  const inputs = getInputs(player);
  for (let i = 0; i < inputs.length; i++) {
    if (inputs[i].device === inputType) {
      return true;
    }
  }
  return false;
}


function makePlayerTable(players) {
  if (players.length === 0) {
    return '<p>No players found.</p>';
  }

  let html = '<div class="table-wrapper"><table class="wiki-table player-table"><tbody>';
  html += '<tr><th>Player</th><th>Input Type</th><th>Input Name</th><th>Keys</th><th>Rapid Trigger</th></tr>';

  for (let i = 0; i < players.length; i++) {
    const player = players[i];
    const inputs = getInputs(player);

    const inputTypes = [];
    const inputNames = [];
    const keys = [];
    for (let j = 0; j < inputs.length; j++) {
      inputTypes.push(cleanText(getInputTypeName(inputs[j].device)));
      inputNames.push(cleanText(getInputName(player, inputs[j])));
      keys.push(getKeysHtml(inputs[j]) || '-');
    }

    html += '<tr>';
    html += '<td>' + getFlag(player.country) + ' <a href="' + getPlayerUrl(player) + '">' + cleanText(player.name) + '</a></td>';
    html += '<td>' + (inputTypes.join('<br>') || '-') + '</td>';
    html += '<td>' + (inputNames.join('<br>') || '-') + '</td>';
    html += '<td>' + (keys.join('<br>') || '-') + '</td>';
    html += '<td>' + getRapidTriggerText(player) + '</td>';
    html += '</tr>';
  }

  html += '</tbody></table></div>';
  return html;
}

function makeRow(title, value) {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  if (value === true) {
    value = 'Yes';
  }
  if (value === false) {
    value = 'No';
  }
  if (Array.isArray(value)) {
    value = value.join(', ');
  }
  return '<tr><th>' + cleanText(title) + '</th><td>' + cleanText(value) + '</td></tr>';
}

function makeOtherRows(settings, alreadyShown) {
  let html = '';
  for (const name in settings) {
    if (!alreadyShown.includes(name)) {
      html += makeRow(makeTitle(name), settings[name]);
    }
  }
  return html;
}

function makeHeading(size, id, text) {
  let html = '<h' + size + ' id="' + id + '">' + cleanText(text);
  if (githubRepo) {
    const editUrl = document.getElementById('editTab').href;
    html += '<span class="edit-link">[<a href="' + editUrl + '">edit</a>]</span>';
  }
  html += '</h' + size + '>';
  return html;
}


function makeInfoboxRow(title, value) {
  if (!value) {
    return '';
  }
  return '<div><div class="infobox-cell infobox-label">' + title + ':</div><div class="infobox-cell">' + value + '</div></div>';
}

function getPointercrateHtml(player) {
  const name = cleanText(player.pointercrateName || player.name);
  const link = player.pointercrateLink || '';

  if (link.toLowerCase().startsWith('https://')) {
    return '<a target="_blank" rel="nofollow noopener" href="' + cleanText(link) + '">' + name + '</a>';
  }
  if (player.pointercrateName) {
    return name;
  }
  return '';
}

function makeInfobox(player) {
  const name = cleanText(player.name);
  const picture = cleanText(player.image || defaultPicture);
  const inputs = getInputs(player);

  let country = '';
  if (player.country) {
    country = getFlag(player.country) + ' ' + cleanText(getCountryName(player.country));
  }

  const inputTypes = [];
  const inputNames = [];
  for (let i = 0; i < inputs.length; i++) {
    inputTypes.push(cleanText(getInputTypeName(inputs[i].device)));
    const inputName = getInputName(player, inputs[i]);
    if (inputName !== '-') {
      inputNames.push(cleanText(inputName));
    }
  }

  let links = '';
  for (const site in player.links) {
    const url = player.links[site];
    if (url.toLowerCase().startsWith('https://') || url.toLowerCase().startsWith('http://')) {
      links += '<a target="_blank" rel="nofollow noopener" href="' + cleanText(url) + '">' + cleanText(site) + '</a> ';
    }
  }

  let html = '<div class="infobox-wrapper"><div class="infobox">';
  html += '<div><div class="infobox-title blue-title">' + name + '</div></div>';
  html += '<div><div class="infobox-image"><img id="playerPicture" src="' + picture + '" alt="' + name + '" referrerpolicy="no-referrer"></div></div>';
  html += '<div><div class="infobox-title blue-title small-title">Player Information</div></div>';
  html += makeInfoboxRow('Pointercrate', getPointercrateHtml(player));
  html += makeInfoboxRow('Nationality', country);
  html += makeInfoboxRow('Input Type', inputTypes.join(', '));
  html += makeInfoboxRow('Input Name', inputNames.join(', '));
  if (links) {
    html += '<div><div class="infobox-title blue-title small-title">Links</div></div>';
    html += '<div><div class="infobox-links">' + links.trim() + '</div></div>';
  }
  html += '<div><a class="form-link fix-button" target="_blank" rel="noopener">Suggest a fix</a></div>';
  html += '</div></div>';
  return html;
}

function makeBio(player) {
  let paragraphs = player.bio || [];
  if (!Array.isArray(paragraphs)) {
    paragraphs = [paragraphs];
  }

  let html = '';
  for (let i = 0; i < paragraphs.length; i++) {
    html += '<p class="bio">' + cleanText(paragraphs[i]) + '</p>';
  }
  return html;
}

function makeContentsLink(id, number, text) {
  const url = cleanText(window.location.pathname) + '#' + id;
  return '<a href="' + url + '"><span class="toc-number">' + number + '</span> ' + cleanText(text) + '</a>';
}

function makeContents(player) {
  const inputs = getInputs(player);
  let number = 1;

  let html = '<div class="toc"><h2>Contents</h2><ul>';
  if (player.hardware) {
    html += '<li>' + makeContentsLink('Hardware', number, 'Hardware') + '</li>';
    number++;
  }

  html += '<li>' + makeContentsLink('Input_Settings', number, 'Input Settings');
  if (inputs.length > 0) {
    html += '<ul>';
    for (let i = 0; i < inputs.length; i++) {
      html += '<li>' + makeContentsLink('Input_' + (i + 1), number + '.' + (i + 1), getInputTitle(inputs[i])) + '</li>';
    }
    html += '</ul>';
  }
  html += '</li>';
  number++;

  if (player.gameSettings) {
    html += '<li>' + makeContentsLink('Game_Settings', number, 'Game Settings') + '</li>';
  }
  html += '</ul></div>';
  return html;
}

function makeHardware(player) {
  const hardware = player.hardware;
  if (!hardware) {
    return '';
  }

  let html = makeHeading(2, 'Hardware', 'Hardware');
  html += '<table class="wiki-table settings-table hardware-table"><tbody>';
  html += makeRow('Keyboard/Keypad', hardware.keyboard);
  html += makeRow('Mouse', hardware.mouse);
  html += makeRow('Monitor', hardware.monitor);
  html += makeOtherRows(hardware, ['keyboard', 'mouse', 'monitor']);
  html += '</tbody></table>';
  return html;
}

function makeRapidTriggerTable(RT) {
  if (!RT) {
    return '';
  }

  let enabledText = 'No';
  let enabledColor = 'red';
  if (RT.enabled) {
    enabledText = 'Yes';
    enabledColor = 'green';
  }

  let html = '<table class="wiki-table settings-table"><tbody>';
  html += '<tr><th colspan="2" class="blue-title">Rapid Trigger</th></tr>';
  html += '<tr><th>Enabled</th><td class="' + enabledColor + '">' + enabledText + '</td></tr>';
  html += makeRow('Actuation point', RT.actuation);
  html += makeRow('Press sensitivity', RT.press);
  html += makeRow('Release sensitivity', RT.release);
  html += makeRow('Continuous rapid trigger', RT.continuous);
  html += makeOtherRows(RT, ['enabled', 'actuation', 'press', 'release', 'continuous']);
  html += '</tbody></table>';
  return html;
}

function makeInput(input, number) {
  const inputType = cleanText(input.device);
  const keys = getKeysHtml(input);

  let html = makeHeading(3, 'Input_' + number, getInputTitle(input));
  html += '<div class="input-section ' + inputType + '-section">';
  html += drawInput(input);
  html += '<div class="input-tables">';

  html += '<table class="wiki-table settings-table"><tbody>';
  html += '<tr><th colspan="2" class="blue-title">' + cleanText(getInputTypeName(input.device)) + '</th></tr>';
  if (keys) {
    if (input.device === 'mouse') {
      html += '<tr><th>Buttons used</th><td>' + keys + '</td></tr>';
    } else {
      html += '<tr><th>Keys used</th><td>' + keys + '</td></tr>';
    }
  }
  html += makeRow('Number of keys', input.keyCount);
  html += makeRow('Switches', input.switches);
  html += makeRow('Polling rate', input.pollingRate);
  html += makeRow('DPI', input.dpi);
  html += makeRow('Debounce time', input.debounce);
  html += makeOtherRows(input, ['device', 'label', 'layout', 'keys', 'buttons', 'keyCount', 'switches', 'pollingRate', 'dpi', 'debounce', 'rapidTrigger', 'notes']);
  html += '</tbody></table>';

  html += makeRapidTriggerTable(input.rapidTrigger);
  html += '</div></div>';
  if (input.notes) {
    html += '<p class="notes">' + cleanText(input.notes) + '</p>';
  }
  return html;
}

function makeInputSettings(player) {
  const inputs = getInputs(player);
  let html = makeHeading(2, 'Input_Settings', 'Input Settings');
  if (inputs.length === 0) {
    html += '<p>No input settings have been added.</p>';
  }
  for (let i = 0; i < inputs.length; i++) {
    html += makeInput(inputs[i], i + 1);
  }
  return html;
}

function makeGameSettings(player) {
  const gameSettings = player.gameSettings;
  if (!gameSettings) {
    return '';
  }

  const fps = gameSettings.fps;
  const refreshRate = gameSettings.refreshRate;
  const cbf = gameSettings.clickBetweenFrames;

  let html = makeHeading(2, 'Game_Settings', 'Game Settings');
  html += '<table class="wiki-table settings-table"><tbody>';
  html += makeRow('FPS', fps);
  html += makeRow('Refresh rate', refreshRate);
  html += makeRow('Click Between Frames', cbf);
  html += makeOtherRows(gameSettings, ['fps', 'refreshRate', 'clickBetweenFrames']);
  html += '</tbody></table>';
  return html;
}

function setupTabs(player) {
  if (!githubRepo) {
    return;
  }
  const file = 'data/' + encodeURIComponent(player.id) + '.json';
  const github = 'https://github.com/' + githubRepo;

  let html = '<li class="active"><a href="' + cleanText(window.location.pathname) + '">Page</a></li>';
  html += '<li><a id="editTab" href="' + github + '/edit/main/' + file + '">Edit</a></li>';
  html += '<li><a href="' + github + '/commits/main/' + file + '">History</a></li>';

  const tabs = document.getElementById('tabs');
  tabs.innerHTML = html;
  tabs.hidden = false;
}

function getPlayerIdFromUrl() {
  const path = window.location.pathname;
  if (path === '/player.html' || path === '/player') {
    const id = new URLSearchParams(window.location.search).get('id');
    return (id || '').toLowerCase();
  }

  let id = '';
  try {
    id = decodeURIComponent(path).toLowerCase();
  } catch (error) {
    return '';
  }
  if (id.startsWith('/')) {
    id = id.slice(1);
  }
  if (id.endsWith('/')) {
    id = id.slice(0, -1);
  }
  return id;
}

async function findPlayer(id) {
  if (id === '' || id.includes('/')) {
    return null;
  }

  const player = await loadPlayer(id);
  if (player) {
    return player;
  }

  const players = await loadAllPlayers();
  for (let i = 0; i < players.length; i++) {
    if (players[i].id.toLowerCase() === id || players[i].name.toLowerCase() === id) {
      return players[i];
    }
  }
  return null;
}

async function showPlayerPage() {
  const id = getPlayerIdFromUrl();
  if (id === 'players') {
    window.location.replace('/players');
    return;
  }

  const pageTitle = document.getElementById('pageTitle');
  const pageContent = document.getElementById('pageContent');
  const player = await findPlayer(id);

  if (!player) {
    document.title = 'Page not found - gdconfigs';
    pageTitle.textContent = 'Page not found';
    pageContent.innerHTML = '<p>There is currently no page here. See the <a href="/players">player list</a>.</p>';
    return;
  }

  const playerUrl = getPlayerUrl(player);
  if (window.location.pathname + window.location.search !== playerUrl) {
    history.replaceState(null, '', playerUrl + window.location.hash);
  }

  setupTabs(player);
  document.title = player.name + ' - gdconfigs';
  pageTitle.innerHTML = getFlag(player.country) + ' ' + cleanText(player.name);

  let html = makeInfobox(player);
  html += makeBio(player);
  html += makeContents(player);
  html += makeHardware(player);
  html += makeInputSettings(player);
  html += makeGameSettings(player);
  pageContent.innerHTML = html;
  setupFormLinks();

  const playerPicture = document.getElementById('playerPicture');
  playerPicture.addEventListener('error', function () {
    if (!playerPicture.src.endsWith(defaultPicture)) {
      playerPicture.src = defaultPicture;
    }
  });

  if (window.location.hash) {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) {
      section.scrollIntoView();
    }
  }
}


async function showPlayerList() {
  const players = await loadAllPlayers();
  players.sort(function (a, b) {
    return a.name.localeCompare(b.name);
  });

  const filters = document.getElementById('filters');
  const playerNameBox = document.getElementById('playerNameBox');
  const inputNameBox = document.getElementById('inputNameBox');
  const inputTypeBox = document.getElementById('inputTypeBox');
  const countryBox = document.getElementById('countryBox');

  const inputTypes = getAllInputTypes(players);
  for (let i = 0; i < inputTypes.length; i++) {
    inputTypeBox.add(new Option(getInputTypeName(inputTypes[i]), inputTypes[i]));
  }
  const countries = getAllCountries(players);
  for (let i = 0; i < countries.length; i++) {
    countryBox.add(new Option(getCountryName(countries[i]), countries[i]));
  }

  const params = new URLSearchParams(window.location.search);
  playerNameBox.value = params.get('q') || '';
  inputNameBox.value = params.get('input') || '';
  if (inputTypes.includes(params.get('device'))) {
    inputTypeBox.value = params.get('device');
  }
  if (countries.includes(params.get('country'))) {
    countryBox.value = params.get('country');
  }

  function updateTable() {
    const matchingPlayers = [];
    for (let i = 0; i < players.length; i++) {
      const player = players[i];
      if (!matchesPlayerName(player, playerNameBox.value)) {
        continue;
      }
      if (inputNameBox.value.trim() !== '' && !matchesInputName(player, inputNameBox.value)) {
        continue;
      }
      if (inputTypeBox.value !== '' && !matchesInputType(player, inputTypeBox.value)) {
        continue;
      }
      if (countryBox.value !== '' && player.country !== countryBox.value) {
        continue;
      }
      matchingPlayers.push(player);
    }
    document.getElementById('playerTable').innerHTML = makePlayerTable(matchingPlayers);
  }

  filters.addEventListener('input', updateTable);
  filters.addEventListener('submit', function (event) {
    event.preventDefault();
  });
  updateTable();
}


async function showHomePage() {
  const players = await loadAllPlayers();

  const recentPlayers = players.slice();
  recentPlayers.sort(function (a, b) {
    return (b.updated || '').localeCompare(a.updated || '');
  });
  document.getElementById('recentPlayers').innerHTML = makePlayerTable(recentPlayers.slice(0, 10));

  const inputTypes = getAllInputTypes(players);
  let inputListHtml = '';
  for (let i = 0; i < inputTypes.length; i++) {
    let count = 0;
    for (let j = 0; j < players.length; j++) {
      if (matchesInputType(players[j], inputTypes[i])) {
        count++;
      }
    }
    const url = '/players?device=' + encodeURIComponent(inputTypes[i]);
    inputListHtml += '<li><a href="' + url + '">' + cleanText(getInputTypeName(inputTypes[i])) + '</a> (' + count + ')</li>';
  }
  document.getElementById('inputList').innerHTML = inputListHtml;

  const countries = getAllCountries(players);
  let countryListHtml = '';
  for (let i = 0; i < countries.length; i++) {
    let count = 0;
    for (let j = 0; j < players.length; j++) {
      if (players[j].country === countries[i]) {
        count++;
      }
    }
    const url = '/players?country=' + encodeURIComponent(countries[i]);
    countryListHtml += '<li><a href="' + url + '">' + getFlag(countries[i]) + ' ' + cleanText(getCountryName(countries[i])) + '</a> (' + count + ')</li>';
  }
  document.getElementById('countryList').innerHTML = countryListHtml;
}


function setupSearch() {
  const searchForm = document.getElementById('searchForm');
  const searchBox = document.getElementById('searchBox');
  const searchResults = document.getElementById('searchResults');
  let players = [];

  searchBox.addEventListener('focus', async function () {
    players = await loadAllPlayers();
  });

  searchBox.addEventListener('input', async function () {
    players = await loadAllPlayers();
    let html = '';
    let count = 0;

    if (searchBox.value.trim() !== '') {
      for (let i = 0; i < players.length; i++) {
        if (count < 8 && matchesPlayerName(players[i], searchBox.value)) {
          html += '<a href="' + getPlayerUrl(players[i]) + '">' + getFlag(players[i].country) + ' ' + cleanText(players[i].name) + '</a>';
          count++;
        }
      }
    }

    searchResults.innerHTML = html;
    searchResults.hidden = count === 0;
  });

  searchForm.addEventListener('submit', function (event) {
    const search = searchBox.value.trim().toLowerCase();
    for (let i = 0; i < players.length; i++) {
      if (players[i].name.toLowerCase() === search) {
        event.preventDefault();
        window.location.href = getPlayerUrl(players[i]);
        return;
      }
    }
  });

  document.addEventListener('click', function (event) {
    if (!searchForm.contains(event.target)) {
      searchResults.hidden = true;
    }
  });
}

function setupThemeButton() {
  const page = document.documentElement;
  const themeButton = document.getElementById('themeButton');

  function updateButtonText() {
    if (page.classList.contains('dark-mode')) {
      themeButton.textContent = 'Light';
    } else {
      themeButton.textContent = 'Dark';
    }
  }

  themeButton.addEventListener('click', function () {
    page.classList.toggle('dark-mode');
    let newTheme = 'light';
    if (page.classList.contains('dark-mode')) {
      newTheme = 'dark';
    }
    try {
      localStorage.setItem('theme', newTheme);
    } catch (error) {
      console.log(error);
    }
    updateButtonText();
  });

  updateButtonText();
}

function setupStyleButton() {
  const page = document.documentElement;
  const styleButton = document.getElementById('styleButton');

  function updateButtonText() {
    if (page.classList.contains('pointercrate')) {
      styleButton.textContent = 'Simple';
    } else {
      styleButton.textContent = 'Pointercrate';
    }
  }

  styleButton.addEventListener('click', function () {
    page.classList.toggle('pointercrate');
    let newStyle = 'simple';
    if (page.classList.contains('pointercrate')) {
      newStyle = 'pointercrate';
    }
    try {
      localStorage.setItem('style', newStyle);
    } catch (error) {
      console.log(error);
    }
    updateButtonText();
  });

  updateButtonText();
}

function hideHtmlInUrl() {
  const path = window.location.pathname;
  const rest = window.location.search + window.location.hash;
  if (path === '/index.html') {
    history.replaceState(null, '', '/' + rest);
  }
  if (path === '/players.html') {
    history.replaceState(null, '', '/players' + rest);
  }
}

async function startPage() {
  hideHtmlInUrl();
  setupThemeButton();
  setupStyleButton();
  setupSearch();
  setupFormLinks();

  try {
    if (document.body.id === 'home') {
      await showHomePage();
    }
    if (document.body.id === 'playerList') {
      await showPlayerList();
    }
    if (document.body.id === 'playerPage') {
      await showPlayerPage();
    }
  } catch (error) {
    showError(error.message);
  }
}

startPage();
