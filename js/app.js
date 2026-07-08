let currentTrip = null;
let waypointCount = 0;
const MAX_WAYPOINTS = 3;

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function getTravelerCount(companionValue) {
  const map = { 'Just Me': 1, 'A Couple': 2, Family: 4, Friends: 5 };
  return map[companionValue] || 1;
}

function findDestination(inputValue) {
  const trimmed = String(inputValue || '').split(',')[0].trim();
  const normalizedInput = normalizeText(trimmed.replace(/\bpakistan\b/, ''));
  const exactMatch = destinationData.find((d) => normalizeText(d.name) === normalizedInput);
  if (exactMatch) return exactMatch;
  return (
    destinationData.find((d) => normalizeText(d.name).includes(normalizedInput)) ||
    destinationData.find((d) => normalizedInput.includes(normalizeText(d.name))) ||
    null
  );
}

function createGenericDestination(name, placeData) {
  const location = placeData?.location;
  return {
    id: normalizeText(name).replace(/\s+/g, '-'),
    name,
    region: 'Pakistan',
    type: 'urban',
    image: '',
    description: `Discover ${name} with local hotel and food recommendations.`,
    coordinates: location ? { lat: location.lat(), lng: location.lng() } : { lat: 30.3753, lng: 69.3451 },
    highlights: ['Local culture', 'Nearby attractions', 'Scenic route'],
    attractions: [
      { name: `${name} walking tour`, fee: 300 },
      { name: 'Popular nearby attraction', fee: 500 }
    ],
    sampleHotels: [],
    transport: { cheap: 9000, moderate: 15000, luxury: 28000, local: 2500 },
    foodPerDay: { cheap: 2200, moderate: 4200, luxury: 8200 },
    activityFees: { cheap: 300, moderate: 800, luxury: 1500 },
    bestMonths: ['Any']
  };
}

function getAccommodationRate(destination, budgetTier) {
  const base = { Cheap: 9000, Moderate: 15000, Luxury: 26000 };
  const fallback = destination.sampleHotels?.[0]?.estimatedRate || base[budgetTier] || base.Moderate;
  return budgetTier === 'Cheap' ? Math.round(fallback * 0.75) : budgetTier === 'Luxury' ? Math.round(fallback * 1.3) : fallback;
}

function getTierValue(destination, key, budgetTier) {
  const normalizedTier = budgetTier === 'Cheap' ? 'cheap' : budgetTier === 'Luxury' ? 'luxury' : 'moderate';
  return destination[key]?.[normalizedTier] ?? destination[key]?.moderate ?? 0;
}

function formatCurrency(value) {
  return `₨ ${Math.round(value).toLocaleString('en-PK')}`;
}

function populateCityList() {
  const cityList = document.getElementById('city-list');
  const destinationList = document.getElementById('destination-list');
  if (!cityList && !destinationList) return;
  const cityOptions = [...new Set([...pakistanCities, ...destinationData.map((d) => d.name)])]
    .map((city) => `<option value="${city}"></option>`)
    .join('');
  if (cityList) cityList.innerHTML = cityOptions;
  if (destinationList) destinationList.innerHTML = cityOptions;
}

/* ===== DESTINATION GALLERY ===== */
function renderDestinationGallery() {
  const gallery = document.getElementById('destinations-gallery');
  if (!gallery) return;

  gallery.innerHTML = destinationData
    .map(
      (dest) => `
      <div class="dest-card fade-in" data-dest="${dest.id}">
        <div class="dest-card-img">
          ${dest.image ? `<img src="${dest.image}" alt="${dest.name}" loading="lazy" />` : `<div style="height:100%;background:linear-gradient(135deg,#ff7a00,#0f766e);"></div>`}
          <span class="dest-card-badge">${dest.type}</span>
        </div>
        <div class="dest-card-body">
          <h3>${dest.name}</h3>
          <p class="region">${dest.region}</p>
          <p class="desc">${dest.description}</p>
          <div class="dest-card-highlights">
            ${dest.highlights.map((h) => `<span>${h}</span>`).join('')}
          </div>
        </div>
        <div class="dest-card-cta">Plan a trip to ${dest.name} →</div>
      </div>
    `
    )
    .join('');

  gallery.addEventListener('click', (e) => {
    const card = e.target.closest('.dest-card');
    if (!card) return;
    const destId = card.dataset.dest;
    const dest = destinationData.find((d) => d.id === destId);
    if (dest) {
      document.getElementById('destination-input').value = dest.name;
      document.getElementById('planner').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ===== WAYPOINT MANAGEMENT ===== */
function addWaypoint() {
  if (waypointCount >= MAX_WAYPOINTS) {
    alert('Maximum 3 stops allowed.');
    return;
  }
  waypointCount++;
  const waypointList = document.getElementById('waypointList');
  const row = document.createElement('div');
  row.className = 'waypoint-row';
  row.dataset.index = waypointCount;
  row.innerHTML = `
    <input type="text" class="waypoint-input" list="city-list" placeholder="Stop ${waypointCount} — city or place" />
    <button type="button" class="remove-stop-btn" title="Remove stop">×</button>
  `;
  waypointList.appendChild(row);

  row.querySelector('.remove-stop-btn').addEventListener('click', () => {
    row.remove();
    waypointCount--;
    renumberWaypoints();
  });

  // Add autocomplete if Google Places is available
  const input = row.querySelector('.waypoint-input');
  if (window.google && google.maps && google.maps.places) {
    new google.maps.places.Autocomplete(input, { componentRestrictions: { country: 'pk' } });
  }
}

function renumberWaypoints() {
  const rows = document.querySelectorAll('.waypoint-row');
  rows.forEach((row, i) => {
    row.dataset.index = i + 1;
    row.querySelector('.waypoint-input').placeholder = `Stop ${i + 1} — city or place`;
  });
}

function getWaypoints() {
  return Array.from(document.querySelectorAll('.waypoint-input'))
    .map((input) => input.value.trim())
    .filter((v) => v);
}

function clearWaypoints() {
  document.getElementById('waypointList').innerHTML = '';
  waypointCount = 0;
}

/* ===== PACKING CHECKLIST ===== */
function generatePackingList(destination, month) {
  const type = destination.type || 'urban';
  const season = typeof getSeason === 'function' ? getSeason(month) : null;
  const items = {};

  items['Essentials'] = { icon: '📋', items: [...packingData.essentials] };

  const typeData = packingData[type] || packingData.urban;
  items['Clothing'] = { icon: '👕', items: [...typeData.clothing] };
  items['Gear'] = { icon: '🎒', items: [...typeData.gear] };
  items['Toiletries'] = { icon: '🧴', items: [...typeData.toiletries] };

  if (season && packingData.seasonal[season]) {
    items['Seasonal'] = { icon: '🌦️', items: [...packingData.seasonal[season]] };
  }

  return items;
}

function renderPackingList(packingItems) {
  const container = document.getElementById('packing-list');
  const progressEl = document.getElementById('packing-progress');
  if (!container) return;

  const tripId = currentTrip ? currentTrip.destination.id : 'default';
  const storageKey = `safar-packing-${tripId}`;
  const checkedItems = JSON.parse(localStorage.getItem(storageKey) || '[]');

  let totalItems = 0;
  let totalChecked = 0;

  container.innerHTML = Object.entries(packingItems)
    .map(([category, data]) => {
      const categoryItems = data.items
        .map((item, i) => {
          const itemId = `${category}-${i}`;
          const isChecked = checkedItems.includes(itemId);
          totalItems++;
          if (isChecked) totalChecked++;
          return `
            <div class="packing-item ${isChecked ? 'checked' : ''}">
              <input type="checkbox" id="pack-${itemId}" data-item-id="${itemId}" ${isChecked ? 'checked' : ''} />
              <label for="pack-${itemId}">${item}</label>
            </div>
          `;
        })
        .join('');

      return `
        <div class="packing-category">
          <h4>${data.icon} ${category}</h4>
          ${categoryItems}
        </div>
      `;
    })
    .join('');

  updatePackingProgress(totalChecked, totalItems);

  container.addEventListener('change', (e) => {
    if (!e.target.matches('input[type="checkbox"]')) return;
    const itemId = e.target.dataset.itemId;
    const packingItem = e.target.closest('.packing-item');
    let saved = JSON.parse(localStorage.getItem(storageKey) || '[]');

    if (e.target.checked) {
      if (!saved.includes(itemId)) saved.push(itemId);
      packingItem.classList.add('checked');
    } else {
      saved = saved.filter((id) => id !== itemId);
      packingItem.classList.remove('checked');
    }
    localStorage.setItem(storageKey, JSON.stringify(saved));

    const allBoxes = container.querySelectorAll('input[type="checkbox"]');
    const checkedBoxes = container.querySelectorAll('input[type="checkbox"]:checked');
    updatePackingProgress(checkedBoxes.length, allBoxes.length);
  });
}

function updatePackingProgress(checked, total) {
  const progressEl = document.getElementById('packing-progress');
  if (!progressEl) return;
  const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
  progressEl.innerHTML = `
    <span>${checked}/${total} items packed</span>
    <div class="bar-track"><div class="bar-fill" style="width: ${pct}%;"></div></div>
    <span>${pct}%</span>
  `;
}

/* ===== TRIP SUMMARY ===== */
function getTripSummaryMarkup(trip) {
  const routeInfo = trip.travelDetails?.route
    ? `${trip.travelDetails.route.distanceText} • ${trip.travelDetails.route.durationText}`
    : 'Route preview available';

  const stopsInfo = trip.waypoints && trip.waypoints.length > 0
    ? `<p class="meta">Stops: ${trip.waypoints.join(' → ')}</p>`
    : '';

  return `
    <div class="summary-pills">
      <span>${trip.destination.name}</span>
      <span>${trip.duration} days</span>
      <span>${trip.budgetTier}</span>
      <span>${trip.companions}</span>
      <span>${trip.transport}</span>
      ${trip.waypoints && trip.waypoints.length > 0 ? `<span>${trip.waypoints.length} stop${trip.waypoints.length > 1 ? 's' : ''}</span>` : ''}
    </div>
    <p class="meta">${trip.destination.description}</p>
    <p class="meta">Estimated travel window: ${trip.month || 'Any month'} • Best season: ${trip.destination.bestMonths.join(', ')}</p>
    <p class="meta">Route estimate: ${routeInfo}</p>
    ${stopsInfo}
  `;
}

function renderBudget(trip) {
  const { budgetBreakdown } = trip;
  const tableWrapper = document.getElementById('budget-table');
  const chartWrapper = document.getElementById('budget-chart');
  const rows = [
    ['Transport', budgetBreakdown.transport],
    ['Accommodation', budgetBreakdown.accommodation],
    ['Food', budgetBreakdown.food],
    ['Activities', budgetBreakdown.activities],
    ['Buffer', budgetBreakdown.buffer]
  ];
  const total = budgetBreakdown.total;

  tableWrapper.innerHTML = `
    <table>
      <thead><tr><th>Category</th><th>Estimated cost</th></tr></thead>
      <tbody>
        ${rows.map(([label, value]) => `<tr><td>${label}</td><td>${formatCurrency(value)}</td></tr>`).join('')}
        <tr class="total-row"><td>Grand total</td><td>${formatCurrency(total)}</td></tr>
      </tbody>
    </table>
  `;

  const maxValue = Math.max(...rows.map(([, value]) => value), 1);
  chartWrapper.innerHTML = `
    <div class="chart">
      ${rows.map(([label, value]) => `
        <div class="bar-row">
          <div class="bar-label"><span>${label}</span><span>${formatCurrency(value)}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width: ${(value / maxValue) * 100}%;"></div></div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderItinerary(trip) {
  const itineraryWrapper = document.getElementById('itinerary');
  const dayCards = trip.itinerary
    .map(
      (day) => `
      <div class="itinerary-item">
        <h3>Day ${day.day}: ${day.title}</h3>
        <p class="meta">${day.summary}</p>
        <ul>${day.activities.map((item) => `<li>${item}</li>`).join('')}</ul>
        ${day.travelNote ? `<p class="meta">${day.travelNote}</p>` : ''}
      </div>
    `
    )
    .join('');
  itineraryWrapper.innerHTML = `<div class="itinerary-list">${dayCards}</div>`;
}

function renderTransportDetails(trip) {
  const card = document.getElementById('transport-details-card');
  const container = document.getElementById('transport-details');
  if (!card || !container) return;

  const tData = trip.travelDetails.transportBreakdown;
  if (!tData) {
    card.classList.add('hidden');
    return;
  }

  let html = `<p class="meta">${tData.details}</p>`;

  if (tData.options && tData.options.length > 0) {
    html += `<div class="transport-options-grid">`;
    tData.options.forEach((opt, idx) => {
      const isRecommended = tData.recommended && tData.recommended.name === opt.name;
      html += `
        <div class="transport-option ${isRecommended ? 'recommended' : ''}">
          <div class="t-logo">${opt.logo}</div>
          <div class="t-info">
            <div class="t-name">${opt.name} ${opt.class || opt.type || ''} ${isRecommended ? '⭐' : ''}</div>
            <div class="t-meta">Duration: ${opt.duration} • ${opt.frequency}</div>
          </div>
          <div class="t-fare">
            <div class="fare-amount">${formatCurrency(opt.fare)}</div>
            <div class="fare-label">one-way / person</div>
          </div>
        </div>
      `;
    });
    html += `</div>`;
  } else if (tData.fuel) {
    html += `
      <div class="fuel-breakdown">
        <div class="fuel-stat">
          <div class="stat-value">${tData.fuel.liters} L</div>
          <div class="stat-label">Est. Fuel Need</div>
        </div>
        <div class="fuel-stat">
          <div class="stat-value">${formatCurrency(tData.fuel.pricePerLiter)}</div>
          <div class="stat-label">Price per Liter</div>
        </div>
        <div class="fuel-stat">
          <div class="stat-value">${tData.fuel.kmPerLiter}</div>
          <div class="stat-label">KM / Liter</div>
        </div>
        <div class="fuel-stat">
          <div class="stat-value">${formatCurrency(tData.fuel.costRoundTrip)}</div>
          <div class="stat-label">Round Trip Est.</div>
        </div>
      </div>
    `;
    if (tData.rental) {
      html += `
        <div class="transport-summary">
          <h4>Van Rental</h4>
          <p>${tData.rental.note} • ${formatCurrency(tData.rental.perDay)} per day</p>
        </div>
      `;
    }
  }

  container.innerHTML = html;
  card.classList.remove('hidden');
}

function renderLocalPrices(trip) {
  const pricesCard = document.getElementById('live-prices-card');
  const localPrices = document.getElementById('local-prices');
  if (!pricesCard || !localPrices) return;

  const hotelRows = trip.travelDetails.hotels.slice(0, 4).map((hotel) => {
    let priceStr = hotel.priceLevel;
    if (hotel.estimatedRate) {
      priceStr = '₨ ' + hotel.estimatedRate.toLocaleString('en-PK');
    } else {
      let numericLevel = typeof hotel.priceLevel === 'number' ? hotel.priceLevel : (String(hotel.priceLevel).length || 2);
      let estimatedRate = numericLevel * 5000 + 3000;
      priceStr = '₨ ' + estimatedRate.toLocaleString('en-PK');
    }
    return `<tr><td>${hotel.name}</td><td>${hotel.address || '—'}</td><td>${hotel.rating.toFixed(1)}</td><td>${priceStr}</td></tr>`;
  }).join('');

  const restaurantRows = trip.travelDetails.restaurants.slice(0, 4).map((r) => `
    <tr><td>${r.name}</td><td>${r.address || '—'}</td><td>${r.rating.toFixed(1)}</td><td>${'₨ ' + (r.priceLevel * 600).toLocaleString('en-PK')}</td></tr>
  `).join('');

  localPrices.innerHTML = `
    <div class="local-prices-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
      <div>
        <h3>Top hotels</h3>
        <table>
          <thead><tr><th>Name</th><th>Address</th><th>Rating</th><th>Price</th></tr></thead>
          <tbody>${hotelRows || '<tr><td colspan="4">No hotel data available yet.</td></tr>'}</tbody>
        </table>
      </div>
      <div>
        <h3>Popular food spots</h3>
        <table>
          <thead><tr><th>Name</th><th>Location</th><th>Rating</th><th>Avg meal</th></tr></thead>
          <tbody>${restaurantRows || '<tr><td colspan="4">No restaurant data available yet.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
  pricesCard.classList.remove('hidden');
}

function renderSavedTrips() {
  const savedTripsList = document.getElementById('saved-trips-list');
  if (!savedTripsList) return;
  const savedTrips = JSON.parse(localStorage.getItem('safar-trips') || '[]');
  if (!savedTrips.length) {
    savedTripsList.innerHTML = '<p class="meta">No trips saved yet. Generate one and save it here.</p>';
    return;
  }
  savedTripsList.innerHTML = savedTrips
    .map(
      (trip) => `
      <div class="trip-card">
        <div>
          <strong>${trip.destinationName}</strong>
          <p class="meta">${trip.duration} days • ${trip.budgetTier} • saved ${new Date(trip.savedAt).toLocaleDateString()}</p>
        </div>
        <button type="button" data-id="${trip.id}">Delete</button>
      </div>
    `
    )
    .join('');
}

function saveCurrentTrip() {
  if (!currentTrip) { alert('Generate an itinerary first.'); return; }
  const savedTrips = JSON.parse(localStorage.getItem('safar-trips') || '[]');
  const tripToSave = {
    id: Date.now().toString(),
    destinationName: currentTrip.destination.name,
    duration: currentTrip.duration,
    budgetTier: currentTrip.budgetTier,
    savedAt: new Date().toISOString(),
    summary: currentTrip.summary,
    budgetBreakdown: currentTrip.budgetBreakdown,
    itinerary: currentTrip.itinerary
  };
  savedTrips.unshift(tripToSave);
  localStorage.setItem('safar-trips', JSON.stringify(savedTrips.slice(0, 8)));
  renderSavedTrips();
  alert('Trip saved to My Trips.');
}

/* ===== FORM SUBMIT ===== */
async function handleSubmit(event) {
  event.preventDefault();

  const form = document.getElementById('trip-form');
  const formData = new FormData(form);
  const startCity = formData.get('startCity')?.toString().trim();
  const destinationInput = formData.get('destination')?.toString().trim();
  const duration = Number(formData.get('duration'));
  const budgetTier = formData.get('budget')?.toString();
  const companions = formData.get('companions')?.toString();
  const transport = formData.get('transport')?.toString();
  const month = formData.get('month')?.toString();
  const waypoints = getWaypoints();

  let destination = findDestination(destinationInput);
  if (!destination) {
    const place = await window.getPlaceLocation(destinationInput);
    if (place) destination = createGenericDestination(place.name, place);
  }

  if (!destination) {
    alert('Type any location in Pakistan. The planner accepts cities, towns, regions, and landmarks across Pakistan.');
    return;
  }

  // Build itinerary with waypoint stops
  const itinerary = [];
  const attractionPool = destination.attractions;
  const travelers = getTravelerCount(companions);
  const nights = Math.max(duration - 1, 1);
  const allStops = waypoints.length > 0 ? [startCity, ...waypoints, destination.name] : [startCity, destination.name];

  for (let day = 1; day <= duration; day += 1) {
    let title, summary, travelNote = '';
    let activities = [];

    if (day === 1) {
      title = `Departure from ${startCity}`;
      summary = 'Ease into your trip with a scenic start.';
      travelNote = waypoints.length > 0
        ? `Route: ${allStops.join(' → ')}`
        : `Start from ${startCity} and head toward ${destination.name}.`;
      activities = [`Travel to ${waypoints.length > 0 ? waypoints[0] : destination.name}`];
    } else if (waypoints.length > 0 && day <= waypoints.length + 1) {
      const stopName = waypoints[day - 2];
      title = `Stop: ${stopName}`;
      summary = `Explore ${stopName} and enjoy local sights.`;
      travelNote = `Continue your journey from ${allStops[day - 1]} to ${allStops[day] || destination.name}.`;
      activities = [`Visit highlights of ${stopName}`];
    } else if (day === duration) {
      title = `Wrap up in ${destination.name}`;
      summary = `Final day in ${destination.name}. Enjoy last moments before heading home.`;
      activities = ['Enjoy a final scenic walk and souvenir stop before heading home.'];
    } else {
      const destDayIndex = day - (waypoints.length > 0 ? waypoints.length + 2 : 2);
      const suggestion = window.getDailySuggestions ? window.getDailySuggestions(destination.id, destDayIndex >= 0 ? destDayIndex : 0) : null;
      
      if (suggestion) {
        title = suggestion.title;
        summary = `Detailed day plan for ${destination.name}.`;
        activities = suggestion.places;
        if (suggestion.meals) travelNote = `🍽️ Recommended Meal: ${suggestion.meals}`;
      } else {
        const attraction = attractionPool[(day - 1) % attractionPool.length];
        title = `${destination.name} discovery`;
        summary = `Take your time to explore ${destination.name} at your own pace.`;
        activities = [
          `Spend the morning discovering ${attraction.name}.`,
          budgetTier === 'Cheap' ? 'Keep the trip easy with local food and low-cost stops.' : 'Balance the day with a mix of sightseeing and relaxed dining.'
        ];
      }
    }

    if (day === 1 && waypoints.length === 0) {
      const suggestion = window.getDailySuggestions ? window.getDailySuggestions(destination.id, 0) : null;
      if (suggestion) {
        activities.push(...suggestion.places.slice(0, 1));
        if (suggestion.meals) travelNote += ` 🍽️ Meal idea: ${suggestion.meals}`;
      } else {
        activities.push(`Settle into your journey and enjoy ${destination.highlights[0]}.`);
      }
    }

    itinerary.push({ day, title, summary, activities, travelNote });
  }

  const routeDetails = await window.drawRoute(startCity, destination.name, destination.coordinates, waypoints);
  const matrixDetails = await window.getDistanceMatrix(startCity, destination.name);
  let hotelSuggestions = await window.getHotels(destination.name, destination.coordinates);
  if ((!hotelSuggestions || hotelSuggestions.length === 0) && destination.sampleHotels) {
    hotelSuggestions = destination.sampleHotels;
  }
  const restaurantSuggestions = await window.getRestaurants(destination.name, destination.coordinates);

  let distanceKm = 500;
  if (routeDetails && routeDetails.distanceValue) {
    distanceKm = routeDetails.distanceValue / 1000;
  } else if (matrixDetails && matrixDetails.distanceValue) {
    distanceKm = matrixDetails.distanceValue / 1000;
  }

  const transportBreakdown = window.getTransportBreakdown ? 
    window.getTransportBreakdown(startCity, destination.name, transport, budgetTier, travelers, distanceKm, destination.type) :
    { totalAll: getTierValue(destination, 'transport', budgetTier) * travelers };

  const transportCostAll = transportBreakdown.totalAll + (destination.transport.local || 2500) * travelers;
  const accommodationCostAll = getAccommodationRate(destination, budgetTier) * nights * travelers;
  const foodCostAll = getTierValue(destination, 'foodPerDay', budgetTier) * duration * travelers;
  const activityCostAll = getTierValue(destination, 'activityFees', budgetTier) * duration * travelers;
  const bufferAll = Math.round((transportCostAll + accommodationCostAll + foodCostAll + activityCostAll) * 0.1);

  const budgetBreakdown = {
    transport: transportCostAll,
    accommodation: accommodationCostAll,
    food: foodCostAll,
    activities: activityCostAll,
    buffer: bufferAll,
    total: transportCostAll + accommodationCostAll + foodCostAll + activityCostAll + bufferAll
  };

  currentTrip = {
    startCity, destination, duration, budgetTier, companions, transport, month, waypoints,
    summary: `${destination.name} for ${duration} days with a ${budgetTier.toLowerCase()} budget`,
    travelDetails: { route: routeDetails, matrix: matrixDetails, hotels: hotelSuggestions, restaurants: restaurantSuggestions, transportBreakdown },
    itinerary, budgetBreakdown
  };

  const resultsSection = document.getElementById('results');
  document.getElementById('trip-summary').innerHTML = getTripSummaryMarkup(currentTrip);
  renderBudget(currentTrip);
  if (typeof renderTransportDetails === 'function') renderTransportDetails(currentTrip);
  renderLocalPrices(currentTrip);
  renderItinerary(currentTrip);

  // Packing checklist
  const packingItems = generatePackingList(destination, month);
  renderPackingList(packingItems);

  updateGoogleMapsLink(startCity, destination.name, waypoints);
  resultsSection.classList.remove('hidden');
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateGoogleMapsLink(origin, destination, waypoints) {
  const mapLinks = [document.getElementById('google-maps-link-form'), document.getElementById('google-maps-link')];
  const start = encodeURIComponent(origin || 'Pakistan');
  const end = encodeURIComponent(destination);
  const waypointParam = waypoints && waypoints.length > 0
    ? `&waypoints=${waypoints.map(encodeURIComponent).join('|')}`
    : '';
  const href = `https://www.google.com/maps/dir/?api=1&origin=${start}&destination=${end}${waypointParam}&travelmode=driving`;
  mapLinks.forEach((link) => { if (link) link.href = href; });
}

function resetForm() {
  document.getElementById('trip-form').reset();
  document.getElementById('results').classList.add('hidden');
  clearWaypoints();
}

function bindEvents() {
  document.getElementById('trip-form').addEventListener('submit', handleSubmit);
  document.getElementById('reset-btn').addEventListener('click', resetForm);
  document.getElementById('save-trip-btn').addEventListener('click', saveCurrentTrip);
  document.getElementById('export-btn').addEventListener('click', () => window.print());
  document.getElementById('addStopBtn').addEventListener('click', addWaypoint);

  document.getElementById('saved-trips-list').addEventListener('click', (event) => {
    const deleteButton = event.target.closest('button[data-id]');
    if (!deleteButton) return;
    const savedTrips = JSON.parse(localStorage.getItem('safar-trips') || '[]');
    const filtered = savedTrips.filter((trip) => trip.id !== deleteButton.dataset.id);
    localStorage.setItem('safar-trips', JSON.stringify(filtered));
    renderSavedTrips();
  });
}

function initialize() {
  populateCityList();
  bindEvents();
  renderSavedTrips();
  renderDestinationGallery();
  if (window.google && google.maps) {
    initMap();
  }
}

window.addEventListener('DOMContentLoaded', initialize);
