// ============================================================
//  RATE YOUR FAVOURITE DISNEY RIDES — Main Script
//  Features: Park tabs, star ratings, drag-and-drop tier list
// ============================================================

'use strict';

// ============================================================
//  PARK & RIDE DATA
// ============================================================
const PARKS = {
  'magic-kingdom': {
    name: 'Magic Kingdom',
    icon: '🏰',
    tagline: 'The Most Magical Place on Earth',
    accentColor: '#3B82F6',
    rides: [
      { id: 'mk-01', name: 'Space Mountain',                    icon: '🚀', type: 'thrill',  desc: 'Blast through the cosmos on this iconic indoor roller coaster in total darkness.' },
      { id: 'mk-02', name: 'Big Thunder Mountain Railroad',     icon: '⛏️', type: 'thrill',  desc: 'The wildest ride in the wilderness — a runaway mine train through haunted canyons.' },
      { id: 'mk-03', name: "Tiana's Bayou Adventure",          icon: '🐸', type: 'family',  desc: 'A musical journey through the Louisiana bayou filled with beloved characters.' },
      { id: 'mk-04', name: 'Pirates of the Caribbean',         icon: '☠️', type: 'classic', desc: 'Set sail on a swashbuckling voyage alongside the pirates of the Caribbean.' },
      { id: 'mk-05', name: 'Haunted Mansion',                  icon: '👻', type: 'classic', desc: '999 happy haunts wait to meet you in this legendary dark ride.' },
      { id: 'mk-06', name: 'Seven Dwarfs Mine Train',          icon: '💎', type: 'family',  desc: 'Heigh-ho! Swing and sway through the diamond mine with Snow White\'s seven friends.' },
      { id: 'mk-07', name: "Peter Pan's Flight",               icon: '🧚', type: 'classic', desc: 'Soar over Neverland in a flying ship on this timeless magical journey.' },
      { id: 'mk-08', name: "It's a Small World",               icon: '🌍', type: 'classic', desc: 'Float past singing children from countries across the globe in this beloved classic.' },
      { id: 'mk-09', name: "Buzz Lightyear's Space Ranger Spin", icon: '🤖', type: 'family', desc: 'Grab a blaster and help Buzz defeat Emperor Zurg in this interactive shooter ride.' },
      { id: 'mk-10', name: 'TRON Lightcycle / Run',            icon: '💡', type: 'thrill',  desc: 'Race through the Grid on a thrilling high-speed motorbike roller coaster.' },
    ],
  },

  'epcot': {
    name: 'Epcot',
    icon: '🌐',
    tagline: 'Experience. Discover. Celebrate.',
    accentColor: '#06B6D4',
    rides: [
      { id: 'ep-01', name: 'Guardians of the Galaxy: Cosmic Rewind', icon: '🚀', type: 'thrill',  desc: 'Blast off in a reverse-launch coaster through the cosmos with the Guardians.' },
      { id: 'ep-02', name: 'Test Track',                        icon: '🚗', type: 'thrill',  desc: 'Design your own SimCar, then test it through extreme conditions at 65 mph.' },
      { id: 'ep-03', name: "Soarin' Around the World",         icon: '✈️', type: 'family',  desc: 'Hang glide over iconic world landmarks in this breathtaking aerial adventure.' },
      { id: 'ep-04', name: 'Frozen Ever After',                icon: '❄️', type: 'family',  desc: 'Journey to Arendelle and sing along with Elsa, Anna, Olaf, and Sven.' },
      { id: 'ep-05', name: "Remy's Ratatouille Adventure",     icon: '🐀', type: 'family',  desc: 'Shrink to Remy\'s size and scurry through Gusteau\'s famous Parisian restaurant.' },
      { id: 'ep-06', name: 'Mission: SPACE',                   icon: '🌌', type: 'thrill',  desc: 'Train as an astronaut and blast off on an intense voyage to Mars.' },
      { id: 'ep-07', name: 'Living with the Land',             icon: '🌱', type: 'classic', desc: 'A peaceful boat tour through living greenhouses and aquaculture research labs.' },
      { id: 'ep-08', name: 'Journey Into Imagination with Figment', icon: '🦄', type: 'family', desc: 'Explore the quirky Imagination Institute with the beloved purple dragon Figment.' },
    ],
  },

  'hollywood-studios': {
    name: 'Hollywood Studios',
    icon: '🎬',
    tagline: 'Lights, Camera, Magic!',
    accentColor: '#EF4444',
    rides: [
      { id: 'hs-01', name: 'Star Wars: Rise of the Resistance', icon: '⭐', type: 'thrill',  desc: 'Be captured by the First Order in this massive, ground-breaking Star Wars adventure.' },
      { id: 'hs-02', name: 'Millennium Falcon: Smugglers Run',   icon: '🛸', type: 'thrill',  desc: 'Take the controls of the legendary Millennium Falcon on a daring secret mission.' },
      { id: 'hs-03', name: 'Tower of Terror',                   icon: '⚡', type: 'thrill',  desc: 'Check into the Twilight Zone Hotel and plummet in a haunted elevator shaft.' },
      { id: 'hs-04', name: "Rock 'n' Roller Coaster",           icon: '🎸', type: 'thrill',  desc: 'Launch from 0 to 60 mph and rock through Los Angeles to an Aerosmith soundtrack.' },
      { id: 'hs-05', name: 'Slinky Dog Dash',                   icon: '🐕', type: 'family',  desc: "Ride on Slinky Dog's back through twists and turns of Andy's giant backyard toy set." },
      { id: 'hs-06', name: 'Toy Story Mania!',                  icon: '🎯', type: 'family',  desc: 'Grab your 4D glasses and shoot targets in a series of Toy Story-themed carnival games.' },
      { id: 'hs-07', name: "Mickey & Minnie's Runaway Railway",  icon: '🎠', type: 'family',  desc: "Step inside a Mickey Mouse cartoon and go on a runaway train adventure." },
      { id: 'hs-08', name: 'Alien Swirling Saucers',            icon: '👽', type: 'kids',    desc: 'Spin with the Little Green Men as they reach for the claw in their flying saucers.' },
    ],
  },

  'animal-kingdom': {
    name: 'Animal Kingdom',
    icon: '🦁',
    tagline: 'Nahtazu. Not Just a Zoo.',
    accentColor: '#22C55E',
    rides: [
      { id: 'ak-01', name: 'Avatar Flight of Passage',  icon: '🐉', type: 'thrill',  desc: 'Bond with a banshee and soar over the breathtaking moon of Pandora.' },
      { id: 'ak-02', name: "Na'vi River Journey",       icon: '🌿', type: 'family',  desc: 'Float through a bioluminescent rainforest to meet the Na\'vi Shaman of Songs.' },
      { id: 'ak-03', name: 'Expedition Everest',        icon: '🏔️', type: 'thrill',  desc: 'Face the legendary Yeti on a high-speed mountain roller coaster through the Himalayas.' },
      { id: 'ak-04', name: 'DINOSAUR',                  icon: '🦕', type: 'thrill',  desc: 'Travel back to the Cretaceous period and rescue a dinosaur before the meteor strikes.' },
      { id: 'ak-05', name: 'Kilimanjaro Safaris',       icon: '🦒', type: 'safari',  desc: 'An open-vehicle adventure through an African savanna with real animals roaming free.' },
      { id: 'ak-06', name: 'Kali River Rapids',         icon: '💧', type: 'water',   desc: 'Raft down a raging river through a rainforest destroyed by logging — prepare to get soaked!' },
      { id: 'ak-07', name: 'TriceraTop Spin',           icon: '🦖', type: 'kids',    desc: 'Soar and spin on a dinosaur family ride perfect for young adventurers.' },
    ],
  },
};

// Tier boundaries for auto-ranking
const STAR_TO_TIER = { 5: 'S', 4: 'A', 3: 'B', 2: 'C', 1: 'D' };

// Park accent colours for chip dots
const PARK_COLORS = {
  'magic-kingdom':     '#3B82F6',
  'epcot':             '#06B6D4',
  'hollywood-studios': '#EF4444',
  'animal-kingdom':    '#22C55E',
};

// Rating labels
const RATING_LABELS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Outstanding!'];

// ============================================================
//  STATE
// ============================================================
let state = {
  currentPark: 'magic-kingdom',
  ratings: {},     // { rideId: 1-5 }
  tierList: {},    // { rideId: 'S'|'A'|'B'|'C'|'D'|'unranked' }
};

// ============================================================
//  LOCALSSTORAGE PERSISTENCE
// ============================================================
function loadState() {
  try {
    const saved = localStorage.getItem('disney-rides-v2');
    if (saved) {
      const parsed = JSON.parse(saved);
      state.ratings  = parsed.ratings  || {};
      state.tierList = parsed.tierList || {};
    }
  } catch (_) { /* ignore */ }
}

function saveState() {
  try {
    localStorage.setItem('disney-rides-v2', JSON.stringify({
      ratings:  state.ratings,
      tierList: state.tierList,
    }));
  } catch (_) { /* ignore */ }
}

// ============================================================
//  HELPERS
// ============================================================
function getRideById(id) {
  for (const [parkId, park] of Object.entries(PARKS)) {
    const ride = park.rides.find(r => r.id === id);
    if (ride) return { ride, parkId };
  }
  return null;
}

function getAllRides() {
  return Object.entries(PARKS).flatMap(([parkId, park]) =>
    park.rides.map(ride => ({ ...ride, parkId }))
  );
}

// ============================================================
//  RENDER PARK TABS
// ============================================================
function setupParkTabs() {
  document.querySelectorAll('.park-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const parkId = btn.dataset.park;
      switchPark(parkId);
    });
  });
}

function switchPark(parkId) {
  state.currentPark = parkId;

  // Update tab active state
  document.querySelectorAll('.park-tab').forEach(btn => {
    const isActive = btn.dataset.park === parkId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  // Show/hide park sections
  document.querySelectorAll('.park-section').forEach(sec => {
    sec.classList.toggle('active', sec.dataset.park === parkId);
  });

  updateParkStats(parkId);
}

// ============================================================
//  BUILD PARK SECTIONS (HTML)
// ============================================================
function buildParkSections() {
  const container = document.getElementById('park-display');
  container.innerHTML = '';

  Object.entries(PARKS).forEach(([parkId, park], i) => {
    const section = document.createElement('section');
    section.className = `park-section${i === 0 ? ' active' : ''}`;
    section.id        = `park-${parkId}`;
    section.dataset.park = parkId;
    section.setAttribute('role', 'tabpanel');
    section.setAttribute('aria-labelledby', `tab-${parkId}`);

    section.innerHTML = `
      <div class="park-banner">
        <span class="park-banner-icon">${park.icon}</span>
        <div class="park-banner-text">
          <h2 class="park-banner-name">${park.name}</h2>
          <p class="park-banner-tagline">${park.tagline}</p>
        </div>
        <div class="park-banner-stats">
          <div class="park-stat-label">Rides Rated</div>
          <div class="park-stat-val" id="park-stat-${parkId}">0 / ${park.rides.length}</div>
        </div>
      </div>
      <div class="rides-grid" id="grid-${parkId}"></div>
    `;

    container.appendChild(section);

    // Build ride cards
    const grid = section.querySelector(`#grid-${parkId}`);
    park.rides.forEach(ride => {
      grid.appendChild(buildRideCard(ride, parkId));
    });
  });
}

// ============================================================
//  BUILD RIDE CARD
// ============================================================
function buildRideCard(ride, parkId) {
  const rating = state.ratings[ride.id] || 0;
  const card   = document.createElement('div');
  card.className = `ride-card${rating ? ' is-rated' : ''}`;
  card.dataset.rideId = ride.id;
  card.dataset.type   = ride.type;

  card.innerHTML = `
    <div class="ride-visual">
      <span class="ride-type-badge">${formatType(ride.type)}</span>
      <span class="ride-rated-badge" title="Rated ${rating}★">${rating}★</span>
      <span class="ride-emoji">${ride.icon}</span>
    </div>
    <div class="ride-card-body">
      <h3 class="ride-name">${ride.name}</h3>
      <p class="ride-desc">${ride.desc}</p>
      ${buildStarHTML(ride.id, rating)}
    </div>
  `;

  // Attach star events
  attachStarEvents(card, ride.id, parkId);
  return card;
}

function formatType(type) {
  return type === 'safari' ? 'Safari' :
         type === 'water'  ? 'Water'  :
         type.charAt(0).toUpperCase() + type.slice(1);
}

function buildStarHTML(rideId, currentRating) {
  const stars = [1, 2, 3, 4, 5].map(n => `
    <span class="star${n <= currentRating ? ' filled' : ''}" data-value="${n}" aria-label="${n} star" role="button" tabindex="0">⭐</span>
  `).join('');
  const label = RATING_LABELS[currentRating] || 'Tap to rate';
  return `
    <div class="star-rating" data-ride-id="${rideId}">
      ${stars}
      <span class="rating-label">${label}</span>
    </div>
  `;
}

// ============================================================
//  STAR RATING EVENTS
// ============================================================
function attachStarEvents(card, rideId, parkId) {
  const ratingEl = card.querySelector('.star-rating');
  if (!ratingEl) return;

  const stars = ratingEl.querySelectorAll('.star');

  // Hover preview
  stars.forEach(star => {
    star.addEventListener('mouseenter', () => {
      const val = +star.dataset.value;
      stars.forEach(s => s.classList.toggle('hover-active', +s.dataset.value <= val));
    });
    star.addEventListener('mouseleave', () => {
      stars.forEach(s => s.classList.remove('hover-active'));
    });
  });

  ratingEl.addEventListener('mouseleave', () => {
    stars.forEach(s => s.classList.remove('hover-active'));
  });

  // Click to rate
  stars.forEach(star => {
    const handleRate = () => {
      const val = +star.dataset.value;
      setRating(rideId, val, parkId);

      // Pop animation
      star.classList.add('pop');
      star.addEventListener('animationend', () => star.classList.remove('pop'), { once: true });
    };
    star.addEventListener('click', handleRate);
    star.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handleRate(); });
  });
}

function setRating(rideId, value, parkId) {
  const prev = state.ratings[rideId];
  // Toggle off if same star clicked again
  state.ratings[rideId] = (prev === value) ? 0 : value;
  saveState();

  // Re-render the card stars
  refreshCardStars(rideId);

  // Update park stats + global summary
  updateParkStats(parkId);
  updateSummaryBar();

  // Update tier chip (if ride is in unranked pool or tier, refresh chip appearance)
  refreshChipForRide(rideId);
}

function refreshCardStars(rideId) {
  const rating = state.ratings[rideId] || 0;
  document.querySelectorAll(`.ride-card[data-ride-id="${rideId}"]`).forEach(card => {
    const stars = card.querySelectorAll('.star');
    stars.forEach(s => s.classList.toggle('filled', +s.dataset.value <= rating));

    const label = card.querySelector('.rating-label');
    if (label) label.textContent = RATING_LABELS[rating] || 'Tap to rate';

    const badge = card.querySelector('.ride-rated-badge');
    if (badge) badge.textContent = rating ? `${rating}★` : '';

    card.classList.toggle('is-rated', rating > 0);
  });
}

// ============================================================
//  PARK STATS
// ============================================================
function updateParkStats(parkId) {
  const park  = PARKS[parkId];
  const rated = park.rides.filter(r => state.ratings[r.id]).length;
  const el    = document.getElementById(`park-stat-${parkId}`);
  if (el) el.textContent = `${rated} / ${park.rides.length}`;
}

// ============================================================
//  GLOBAL SUMMARY BAR
// ============================================================
function updateSummaryBar() {
  const allRides  = getAllRides();
  const rated     = allRides.filter(r => state.ratings[r.id] > 0);
  const count     = rated.length;
  const avg       = count ? (rated.reduce((s, r) => s + state.ratings[r.id], 0) / count).toFixed(1) : null;
  const topRide   = rated.sort((a, b) => state.ratings[b.id] - state.ratings[a.id])[0];

  document.getElementById('summary-rated').textContent = count;
  document.getElementById('summary-avg').textContent   = avg ? `${avg}★` : '—';
  document.getElementById('summary-fave').textContent  = topRide ? topRide.name.split(' ').slice(0, 2).join(' ') : '—';
}

// ============================================================
//  TIER LIST RENDERING
// ============================================================
function renderTierList() {
  // Clear all tier rows
  ['S', 'A', 'B', 'C', 'D'].forEach(tier => {
    const el = document.getElementById(`tier-${tier}`);
    if (el) {
      el.innerHTML = '<span class="tier-placeholder">Drop rides here…</span>';
      el.classList.remove('has-chips');
    }
  });

  // Clear unranked pool
  const pool = document.getElementById('unranked-pool');
  pool.innerHTML = '';

  // Place chips according to state.tierList
  Object.entries(state.tierList).forEach(([rideId, tier]) => {
    const info = getRideById(rideId);
    if (!info) return;
    const chip = buildTierChip(info.ride, info.parkId);

    if (tier === 'unranked') {
      pool.appendChild(chip);
    } else {
      const tierEl = document.getElementById(`tier-${tier}`);
      if (tierEl) {
        // Remove placeholder if present
        const ph = tierEl.querySelector('.tier-placeholder');
        if (ph) ph.remove();
        tierEl.classList.add('has-chips');
        tierEl.appendChild(chip);
      }
    }
  });

  // Show placeholder in pool if empty
  if (pool.children.length === 0) {
    pool.innerHTML = '<span class="tier-placeholder pool-placeholder">Rate some rides to see them here…</span>';
  }
}

function buildTierChip(ride, parkId) {
  const chip = document.createElement('div');
  chip.className    = 'tier-chip';
  chip.draggable    = true;
  chip.dataset.rideId = ride.id;

  const color = PARK_COLORS[parkId] || '#fff';

  chip.innerHTML = `
    <span class="chip-icon">${ride.icon}</span>
    <span class="chip-name" title="${ride.name}">${ride.name}</span>
    <span class="chip-park-dot" style="background:${color}" title="${PARKS[parkId].name}"></span>
    <span class="chip-remove" title="Remove from tier list" role="button" tabindex="0">✕</span>
  `;

  // Remove button
  chip.querySelector('.chip-remove').addEventListener('click', e => {
    e.stopPropagation();
    removeFromTierList(ride.id);
  });
  chip.querySelector('.chip-remove').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); removeFromTierList(ride.id); }
  });

  // Drag events
  chip.addEventListener('dragstart', onChipDragStart);
  chip.addEventListener('dragend',   onChipDragEnd);

  return chip;
}

function refreshChipForRide(rideId) {
  // If ride is in tier list, re-render chip (e.g. after re-rating)
  if (state.tierList[rideId] !== undefined) {
    renderTierList();
  }
}

function addToTierList(rideId, tier) {
  state.tierList[rideId] = tier;
  saveState();
  renderTierList();
}

function removeFromTierList(rideId) {
  delete state.tierList[rideId];
  saveState();
  renderTierList();
}

// ============================================================
//  DRAG & DROP
// ============================================================
let dragId = null;

function onChipDragStart(e) {
  dragId = e.currentTarget.dataset.rideId;
  e.currentTarget.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  document.body.classList.add('dragging-active');
}

function onChipDragEnd(e) {
  e.currentTarget.classList.remove('dragging');
  document.body.classList.remove('dragging-active');
  // Clear all drop highlights
  document.querySelectorAll('.drop-active').forEach(el => el.classList.remove('drop-active'));
  document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
}

function setupDropZones() {
  // Tier content zones
  document.querySelectorAll('.tier-content').forEach(zone => {
    zone.addEventListener('dragover', e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      zone.classList.add('drop-active');
      zone.closest('.tier-row').classList.add('drag-over');
    });
    zone.addEventListener('dragleave', e => {
      if (!zone.contains(e.relatedTarget)) {
        zone.classList.remove('drop-active');
        zone.closest('.tier-row').classList.remove('drag-over');
      }
    });
    zone.addEventListener('drop', e => {
      e.preventDefault();
      zone.classList.remove('drop-active');
      zone.closest('.tier-row').classList.remove('drag-over');
      if (!dragId) return;
      const tier = zone.dataset.tier;
      addToTierList(dragId, tier);
      dragId = null;
    });
  });

  // Unranked pool
  const pool = document.getElementById('unranked-pool');
  pool.addEventListener('dragover', e => {
    e.preventDefault();
    pool.classList.add('drop-active');
  });
  pool.addEventListener('dragleave', e => {
    if (!pool.contains(e.relatedTarget)) pool.classList.remove('drop-active');
  });
  pool.addEventListener('drop', e => {
    e.preventDefault();
    pool.classList.remove('drop-active');
    if (!dragId) return;
    addToTierList(dragId, 'unranked');
    dragId = null;
  });
}

// ============================================================
//  AUTO-RANK
// ============================================================
function autoRank() {
  const allRides = getAllRides();
  let added = 0;

  allRides.forEach(({ id, parkId: _p }) => {
    const rating = state.ratings[id];
    if (rating && rating > 0) {
      state.tierList[id] = STAR_TO_TIER[rating];
      added++;
    }
  });

  if (added === 0) {
    showToast('Rate some rides first, then Auto-Rank!');
    return;
  }

  saveState();
  renderTierList();
  showToast(`✨ Auto-ranked ${added} rides based on your star ratings!`);

  // Scroll to tier list
  document.getElementById('tierlist-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================================
//  CLEAR TIER LIST
// ============================================================
function clearTierList() {
  if (Object.keys(state.tierList).length === 0) {
    showToast('The tier list is already empty!');
    return;
  }
  if (!confirm('Clear the entire tier list? Your star ratings will be kept.')) return;
  state.tierList = {};
  saveState();
  renderTierList();
  showToast('Tier list cleared.');
}

// ============================================================
//  TOAST NOTIFICATION
// ============================================================
function showToast(message) {
  // Remove any existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 1.5rem;
    left: 50%;
    transform: translateX(-50%) translateY(0);
    background: linear-gradient(135deg, #FFD700, #FFA500);
    color: #1a1a2e;
    padding: 0.7rem 1.5rem;
    border-radius: 50px;
    font-family: 'Nunito', sans-serif;
    font-size: 0.9rem;
    font-weight: 700;
    z-index: 9999;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    pointer-events: none;
    animation: toastIn 0.35s ease forwards;
  `;

  // Inject toast animation if not already there
  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.textContent = `
      @keyframes toastIn  { from { opacity:0; transform:translateX(-50%) translateY(20px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }
      @keyframes toastOut { from { opacity:1; transform:translateX(-50%) translateY(0); } to { opacity:0; transform:translateX(-50%) translateY(20px); } }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.35s ease forwards';
    setTimeout(() => toast.remove(), 350);
  }, 2800);
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  buildParkSections();
  setupParkTabs();
  setupDropZones();

  // Restore ratings display on cards
  getAllRides().forEach(({ id, parkId }) => {
    if (state.ratings[id]) {
      refreshCardStars(id);
      updateParkStats(parkId);
    }
  });

  // Restore tier list
  renderTierList();

  // Update summary
  updateSummaryBar();

  // Button: Auto-rank
  document.getElementById('btn-autorank').addEventListener('click', autoRank);

  // Button: Clear
  document.getElementById('btn-clear').addEventListener('click', clearTierList);

  console.log('✨ Disney Rides Rater loaded!');
});
