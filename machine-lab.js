'use strict';

const worldWidth = 1200;
const worldHeight = worldWidth * 941 / 1672;

// x/y mark the front of the visible foundation on the terrain, measured on the
// 1200px reference map. anchor and baseY align the visible base inside the PNG.
// Each shadow footprint follows the foundation outline measured on a 250px reference.
const machines = [
  ['plasmabohrer', 'Plasmabohrer', 'Titanerz', 'Metall', 171, 247, 151, .49, 1191, '23,183 111,154 222,160 227,174 113,238 94,238 24,201'],
  ['induktionsofen', 'Induktionsofen', 'Titanbarren', 'Metall', 322, 217, 142, .50, 1192, '17,170 115,141 220,153 232,182 138,233 121,238 110,235 17,190'],
  ['plattenpresse', 'Plattenpresse', 'Titanplatten', 'Metall', 478, 194, 146, .49, 1221, '9,177 91,153 225,151 239,176 229,187 130,242 101,244 11,198'],
  ['kristallextraktor', 'Kristallextraktor', 'Rohkristalle', 'Kristall', 733, 197, 144, .50, 1245, '2,195 120,166 235,167 247,182 243,200 156,242 102,248 68,245 4,218'],
  ['kristallraffinerie', 'Kristallraffinerie', 'Reinkristalle', 'Kristall', 870, 224, 151, .50, 1238, '3,179 125,154 240,173 247,191 236,205 117,247 101,245 8,201'],
  ['kernassembler', 'Kernassembler', 'Energiekerne', 'Kristall', 1026, 263, 147, .50, 1254, '11,189 119,155 225,161 240,191 225,207 113,249 88,246 12,211'],
  ['lithiumfoerderer', 'Lithiumförderer', 'Lithiumerz', 'Chemie', 148, 465, 149, .50, 1245, '4,189 113,151 224,171 247,199 226,211 138,244 96,248 42,239 6,213'],
  ['chemiewerk', 'Chemiewerk', 'Lithiumkonzentrat', 'Chemie', 288, 428, 155, .50, 1253, '4,190 104,159 232,168 246,195 231,211 111,249 83,248 7,209'],
  ['elektrolytfabrik', 'Elektrolytfabrik', 'Elektrolyt', 'Chemie', 433, 483, 156, .50, 1242, '4,181 121,160 232,172 247,193 238,206 141,246 111,247 7,202'],
  ['forschungslabor', 'Forschungslabor', 'Forschungspunkte', 'Forschung', 886, 476, 168, .50, 1251, '7,194 120,173 216,175 240,194 238,217 146,246 113,249 69,243 7,214']
].map(([id, name, material, industry, x, y, width, anchor, baseY, footprint]) => ({
  id, name, material, industry, x, y, width, anchor, baseY, footprint, sourceWidth: 1254,
  sourceHeight: 1254, src: 'assets/machines/' + id + '.png'
}));
const headquarters = {
  id: 'koloniezentrale', name: 'Koloniezentrale', x: 600, y: 345, width: 183, anchor: .50, baseY: 1015,
  sourceWidth: 1536, sourceHeight: 1024, src: 'assets/world/koloniezentrale.png'
};
const buildings = [...machines, headquarters];
const get = id => document.getElementById(id);
const viewport = get('viewport');
const world = get('world');
const panel = get('panel');
const panelContent = get('panel-content');
const preset = get('preset');
const industry = get('industry');
const buildingPicker = get('building');
const statePicker = get('building-state');
const assetPicker = get('asset');
const states = new Map();
const markers = new Map();
const labels = { locked: 'Gesperrt', inactive: 'Freigeschaltet · inaktiv', producing: 'Produziert' };

function setPreset(mode) {
  if (mode !== 'custom') {
    for (const building of buildings) {
      states.set(building, mode === 'all' || building === machines[0] ? 'inactive' : 'locked');
    }
  }
  get('individual').hidden = mode !== 'custom';
  updateMarkers();
  updateStatePicker();
}

function updateMarkers() {
  for (const [building, marker] of markers) {
    const state = states.get(building);
    marker.classList.toggle('locked', state === 'locked');
    marker.classList.toggle('producing', state === 'producing');
    marker.querySelector('.badge').hidden = state === 'inactive';
    marker.title = building.name + ' · ' + labels[state];
    marker.setAttribute('aria-label', marker.title);
  }
}

function updateStatePicker() {
  const building = buildings.find(item => item.id === buildingPicker.value);
  const choices = building === headquarters ? ['locked', 'inactive'] : Object.keys(labels);
  statePicker.replaceChildren(...choices.map(value => new Option(labels[value], value)));
  statePicker.value = states.get(building);
}

function updateFilter() {
  const matches = machines.filter(machine => !industry.value || machine.industry === industry.value);
  const selected = assetPicker.value;
  for (const [building, marker] of markers) {
    marker.hidden = building !== headquarters && !matches.includes(building);
  }
  const assets = industry.value ? matches : buildings;
  assetPicker.replaceChildren(...assets.map(building => new Option(building.name, building.id)));
  if (assets.some(building => building.id === selected)) assetPicker.value = selected;
}

function showPanel(title, ...content) {
  panel.classList.remove('wide');
  get('panel-title').textContent = title;
  panelContent.replaceChildren(...content);
  if (!panel.open) panel.showModal();
  panel.querySelector('.close').focus();
}

function message(text) {
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  return paragraph;
}

function preview(title) {
  showPanel(title, message('Vorschau'));
}

function openBuilding(building) {
  const state = states.get(building);
  const facts = document.createElement('dl');
  const fields = building.material
    ? [['Produziertes Material', building.material], ['Industrie', building.industry]]
    : [];
  fields.push(['Zustand', labels[state]]);
  for (const [label, value] of fields) {
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = label;
    detail.textContent = value;
    facts.append(term, detail);
  }
  if (state === 'locked') {
    showPanel(building.name, facts, message('Dieses Gebäude muss noch freigeschaltet werden.'));
  } else if (building === headquarters) {
    const actions = document.createElement('div');
    actions.className = 'menu-actions';
    for (const title of ['Mitarbeiter', 'Galaktische Handelsbörse']) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = title;
      button.addEventListener('click', () => {
        const back = document.createElement('button');
        back.type = 'button';
        back.textContent = 'Zurück zur Koloniezentrale';
        back.addEventListener('click', () => openBuilding(headquarters));
        showPanel(title, message('Vorschau'), back);
      });
      actions.append(button);
    }
    showPanel(building.name, facts, actions);
  } else if (building.id === 'forschungslabor') {
    const heading = document.createElement('h3');
    heading.textContent = 'Forschungsmenü';
    showPanel(building.name, facts, heading, message('Vorschau'));
  } else {
    showPanel(building.name, facts);
  }
}

function makeMarker(building) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'building';
  button.dataset.building = building.id;
  button.style.width = building.width + 'px';
  button.style.left = building.x - building.width * building.anchor + 'px';
  button.style.top = building.y - building.width * building.baseY / building.sourceWidth + 'px';
  button.style.zIndex = building.y;
  const image = new Image(building.sourceWidth, building.sourceHeight);
  image.src = building.src;
  image.alt = '';
  image.draggable = false;
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.setAttribute('aria-hidden', 'true');
  const picture = document.createElement('picture');
  const webp = document.createElement('source');
  webp.type = 'image/webp';
  webp.srcset = building.src.replace(/\.png$/, '.webp');
  picture.append(webp, image);

  if (building.footprint) {
    const shadow = document.createElement('span');
    shadow.className = 'foundation-shadow';
    shadow.setAttribute('aria-hidden', 'true');
    const points = building.footprint.split(' ').map(point =>
      point.split(',').map(value => value / 2.5 + '%').join(' ')
    );
    shadow.style.setProperty('--footprint', 'polygon(' + points.join(', ') + ')');
    button.append(shadow);
  }
  button.append(picture, badge);
  button.addEventListener('click', event => {
    if (event.detail === 0 || !camera.dragged) openBuilding(building);
  });
  button.addEventListener('focus', () => {
    if (button.matches(':focus-visible')) keepMarkerVisible(button);
  });
  return button;
}

const camera = { scale: 1, x: 0, y: 0, fit: 1, drag: null, dragged: false };

function constrain(offset, viewportSize, worldSize) {
  if (worldSize <= viewportSize) return (viewportSize - worldSize) / 2;
  return Math.max(viewportSize - worldSize, Math.min(0, offset));
}

function renderCamera() {
  camera.x = constrain(camera.x, viewport.clientWidth, worldWidth * camera.scale);
  camera.y = constrain(camera.y, viewport.clientHeight, worldHeight * camera.scale);
  world.style.transform = `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`;
}

function resetCamera() {
  camera.fit = Math.min(viewport.clientWidth / worldWidth, viewport.clientHeight / worldHeight);
  camera.scale = camera.fit;
  camera.x = 0;
  camera.y = 0;
  renderCamera();
}

function zoomBy(factor, x = viewport.clientWidth / 2, y = viewport.clientHeight / 2) {
  const next = Math.max(camera.fit, Math.min(camera.fit * 4, camera.scale * factor));
  const ratio = next / camera.scale;
  camera.x = x - (x - camera.x) * ratio;
  camera.y = y - (y - camera.y) * ratio;
  camera.scale = next;
  renderCamera();
}

function keepMarkerVisible(marker) {
  const bounds = viewport.getBoundingClientRect();
  const target = marker.getBoundingClientRect();
  if (target.left < bounds.left || target.right > bounds.right ||
      target.top < bounds.top || target.bottom > bounds.bottom) {
    camera.x += bounds.left + (bounds.width - target.width) / 2 - target.left;
    camera.y += bounds.top + (bounds.height - target.height) / 2 - target.top;
    renderCamera();
  }
}

viewport.addEventListener('wheel', event => {
  if (event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  const bounds = viewport.getBoundingClientRect();
  zoomBy(event.deltaY < 0 ? 1.16 : 1 / 1.16, event.clientX - bounds.left, event.clientY - bounds.top);
}, { passive: false });

viewport.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  camera.dragged = false;
  camera.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: camera.x, startY: camera.y };
});

viewport.addEventListener('pointermove', event => {
  const drag = camera.drag;
  if (!drag || drag.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!camera.dragged && Math.hypot(dx, dy) < 6) return;
  if (!camera.dragged) {
    camera.dragged = true;
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('dragging');
  }
  camera.x = drag.startX + dx;
  camera.y = drag.startY + dy;
  renderCamera();
});

function endDrag(event) {
  if (camera.drag?.id !== event.pointerId) return;
  camera.drag = null;
  viewport.classList.remove('dragging');
}
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  window.addEventListener(event, endDrag);
}

viewport.addEventListener('keydown', event => {
  if (event.target !== viewport) return;
  switch (event.key) {
    case '+': zoomBy(1.3); break;
    case '-': zoomBy(1 / 1.3); break;
    case 'Home': resetCamera(); break;
    case 'ArrowLeft': camera.x += 50; break;
    case 'ArrowRight': camera.x -= 50; break;
    case 'ArrowUp': camera.y += 50; break;
    case 'ArrowDown': camera.y -= 50; break;
    default: return;
  }
  event.preventDefault();
  renderCamera();
});

get('zoom-in').addEventListener('click', () => zoomBy(1.3));
get('zoom-out').addEventListener('click', () => zoomBy(1 / 1.3));
get('reset-camera').addEventListener('click', resetCamera);
get('settings').addEventListener('click', () => preview('Einstellungen'));
preset.addEventListener('change', () => setPreset(preset.value));
industry.addEventListener('change', updateFilter);
buildingPicker.addEventListener('change', updateStatePicker);
statePicker.addEventListener('change', () => {
  states.set(buildings.find(item => item.id === buildingPicker.value), statePicker.value);
  updateMarkers();
});
get('original').addEventListener('click', () => {
  const building = buildings.find(item => item.id === assetPicker.value);
  const scroll = document.createElement('div');
  scroll.className = 'original-image';
  scroll.tabIndex = 0;
  scroll.setAttribute('role', 'region');
  scroll.setAttribute('aria-label', 'Originalgrafik, scrollbar');
  const image = new Image(building.sourceWidth, building.sourceHeight);
  image.src = building.src;
  image.alt = building.name;
  scroll.append(image);
  showPanel(building.name + ' · Originalgröße', scroll);
  panel.classList.add('wide');
});

for (const building of buildings) {
  const marker = makeMarker(building);
  markers.set(building, marker);
  world.append(marker);
  buildingPicker.add(new Option(building.name, building.id));
}
setPreset('start');
updateFilter();
resetCamera();
new ResizeObserver(resetCamera).observe(viewport);
