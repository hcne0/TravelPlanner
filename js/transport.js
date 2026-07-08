/* Pakistan Transport Database — bus companies, flights, fuel calculator */

const PETROL_PRICE = 299; // PKR per liter (2025)
const CAR_KM_PER_LITER = 12;
const VAN_KM_PER_LITER = 8;

const busCompanies = {
  daewoo: { name: 'Daewoo Express', tier: 'luxury', logo: '🚌' },
  faisal: { name: 'Faisal Movers', tier: 'luxury', logo: '🚌' },
  skyways: { name: 'Skyways', tier: 'moderate', logo: '🚐' },
  bilal: { name: 'Bilal Travels', tier: 'cheap', logo: '🚐' },
  natco: { name: 'NATCO', tier: 'moderate', logo: '🚐' },
  kohistan: { name: 'Kohistan Express', tier: 'cheap', logo: '🚐' },
  roadmaster: { name: 'Road Master', tier: 'cheap', logo: '🚐' },
  mashabrum: { name: 'Mashabrum Movers', tier: 'moderate', logo: '🚐' }
};

const airlines = {
  pia: { name: 'PIA', logo: '✈️' },
  serene: { name: 'Serene Air', logo: '✈️' },
  airsial: { name: 'AirSial', logo: '✈️' },
  airblue: { name: 'AirBlue', logo: '✈️' }
};

// Route-specific bus fares (one-way, per person)
const busRoutes = {
  'karachi-lahore': [
    { co: 'daewoo', fare: 5500, duration: '18h', type: 'Business', freq: '4x daily' },
    { co: 'faisal', fare: 4800, duration: '18h', type: 'Business', freq: '3x daily' },
    { co: 'bilal', fare: 3200, duration: '20h', type: 'Economy', freq: '2x daily' }
  ],
  'karachi-islamabad': [
    { co: 'daewoo', fare: 6200, duration: '19h', type: 'Business', freq: '3x daily' },
    { co: 'faisal', fare: 5500, duration: '19h', type: 'Business', freq: '2x daily' },
    { co: 'bilal', fare: 3800, duration: '22h', type: 'Economy', freq: 'Daily' }
  ],
  'karachi-multan': [
    { co: 'daewoo', fare: 4200, duration: '12h', type: 'Business', freq: '2x daily' },
    { co: 'faisal', fare: 3600, duration: '12h', type: 'Business', freq: 'Daily' },
    { co: 'roadmaster', fare: 2400, duration: '14h', type: 'Economy', freq: 'Daily' }
  ],
  'lahore-islamabad': [
    { co: 'daewoo', fare: 2200, duration: '4.5h', type: 'Business', freq: '8x daily' },
    { co: 'faisal', fare: 1800, duration: '5h', type: 'Business', freq: '6x daily' },
    { co: 'skyways', fare: 1600, duration: '5h', type: 'Standard', freq: '4x daily' },
    { co: 'bilal', fare: 1200, duration: '5.5h', type: 'Economy', freq: '3x daily' }
  ],
  'lahore-multan': [
    { co: 'daewoo', fare: 2400, duration: '5h', type: 'Business', freq: '4x daily' },
    { co: 'faisal', fare: 2000, duration: '5h', type: 'Business', freq: '3x daily' },
    { co: 'bilal', fare: 1400, duration: '6h', type: 'Economy', freq: '2x daily' }
  ],
  'islamabad-murree': [
    { co: 'skyways', fare: 800, duration: '1.5h', type: 'Standard', freq: 'Hourly' },
    { co: 'bilal', fare: 400, duration: '2h', type: 'Local', freq: 'Hourly' }
  ],
  'lahore-murree': [
    { co: 'daewoo', fare: 2800, duration: '6h', type: 'Business', freq: '2x daily' },
    { co: 'faisal', fare: 2400, duration: '6h', type: 'Business', freq: 'Daily' },
    { co: 'bilal', fare: 1600, duration: '7h', type: 'Economy', freq: 'Daily' }
  ],
  'islamabad-naran-kaghan': [
    { co: 'natco', fare: 2500, duration: '8h', type: 'Standard', freq: 'Daily (summer)' },
    { co: 'kohistan', fare: 1800, duration: '9h', type: 'Economy', freq: 'Daily' }
  ],
  'islamabad-hunza': [
    { co: 'natco', fare: 4500, duration: '20h', type: 'Standard', freq: 'Daily' },
    { co: 'mashabrum', fare: 5200, duration: '18h', type: 'Deluxe', freq: '3x weekly' }
  ],
  'islamabad-skardu': [
    { co: 'natco', fare: 4800, duration: '22h', type: 'Standard', freq: 'Daily' },
    { co: 'mashabrum', fare: 5500, duration: '20h', type: 'Deluxe', freq: '3x weekly' }
  ],
  'islamabad-swat': [
    { co: 'natco', fare: 1800, duration: '6h', type: 'Standard', freq: 'Daily' },
    { co: 'kohistan', fare: 1200, duration: '7h', type: 'Economy', freq: '2x daily' }
  ],
  'islamabad-fairy-meadows': [
    { co: 'natco', fare: 3800, duration: '14h', type: 'Standard to Raikot Bridge', freq: 'Daily' }
  ],
  'islamabad-neelum-valley': [
    { co: 'natco', fare: 2200, duration: '8h', type: 'Standard to Muzaffarabad', freq: 'Daily' },
    { co: 'kohistan', fare: 1600, duration: '9h', type: 'Economy', freq: 'Daily' }
  ],
  'karachi-gwadar': [
    { co: 'bilal', fare: 4500, duration: '18h', type: 'Economy', freq: 'Daily' },
    { co: 'roadmaster', fare: 3800, duration: '20h', type: 'Economy', freq: 'Daily' }
  ],
  'lahore-karachi': [
    { co: 'daewoo', fare: 5500, duration: '18h', type: 'Business', freq: '4x daily' },
    { co: 'faisal', fare: 4800, duration: '18h', type: 'Business', freq: '3x daily' },
    { co: 'bilal', fare: 3200, duration: '20h', type: 'Economy', freq: '2x daily' }
  ]
};

// Flight routes (one-way, per person, economy)
const flightRoutes = {
  'karachi-islamabad': [
    { al: 'pia', fare: 15000, duration: '2h', freq: '5x daily', luxury: 28000 },
    { al: 'serene', fare: 17000, duration: '1h 55m', freq: '3x daily', luxury: 32000 },
    { al: 'airblue', fare: 16000, duration: '2h', freq: '3x daily', luxury: 30000 }
  ],
  'karachi-lahore': [
    { al: 'pia', fare: 12000, duration: '1h 45m', freq: '4x daily', luxury: 24000 },
    { al: 'serene', fare: 14500, duration: '1h 40m', freq: '2x daily', luxury: 28000 },
    { al: 'airsial', fare: 13000, duration: '1h 45m', freq: '2x daily', luxury: 26000 }
  ],
  'lahore-islamabad': [
    { al: 'pia', fare: 8000, duration: '55m', freq: '3x daily', luxury: 16000 },
    { al: 'airblue', fare: 9500, duration: '55m', freq: '2x daily', luxury: 18000 }
  ],
  'islamabad-skardu': [
    { al: 'pia', fare: 12000, duration: '1h 10m', freq: 'Daily (weather)', luxury: 22000 }
  ],
  'islamabad-gilgit': [
    { al: 'pia', fare: 10000, duration: '1h', freq: 'Daily (weather)', luxury: 20000 }
  ],
  'karachi-multan': [
    { al: 'pia', fare: 11000, duration: '1h 30m', freq: '2x daily', luxury: 22000 },
    { al: 'airsial', fare: 12500, duration: '1h 25m', freq: 'Daily', luxury: 24000 }
  ],
  'lahore-karachi': [
    { al: 'pia', fare: 12000, duration: '1h 45m', freq: '4x daily', luxury: 24000 },
    { al: 'serene', fare: 14500, duration: '1h 40m', freq: '2x daily', luxury: 28000 }
  ],
  'islamabad-karachi': [
    { al: 'pia', fare: 15000, duration: '2h', freq: '5x daily', luxury: 28000 },
    { al: 'serene', fare: 17000, duration: '1h 55m', freq: '3x daily', luxury: 32000 }
  ],
  'karachi-gwadar': [
    { al: 'pia', fare: 9000, duration: '1h 15m', freq: '3x weekly', luxury: 18000 }
  ],
  'islamabad-quetta': [
    { al: 'pia', fare: 12000, duration: '1h 30m', freq: 'Daily', luxury: 23000 }
  ]
};

// Van rental rates per day by region
const vanRental = {
  northern: { perDay: 12000, fuel: 'excluded', note: 'Hiace/Coaster with driver' },
  southern: { perDay: 8000, fuel: 'excluded', note: 'Hiace with driver' },
  urban: { perDay: 6000, fuel: 'excluded', note: 'Hiace/Bolan with driver' }
};

// Per-destination specific daily suggestions
const dailySuggestions = {
  hunza: [
    { title: 'Karimabad & Baltit Fort', places: ['Baltit Fort (entry ₨800)', 'Eagle\'s Nest viewpoint at sunset', 'Karimabad bazaar for dry fruits'], meals: 'Chapshuro at Café de Hunza' },
    { title: 'Attabad Lake & Passu', places: ['Attabad Lake boat ride (₨1200/person)', 'Passu Cones viewpoint', 'Passu suspension bridge walk'], meals: 'Trout fish at lakeside dhaba' },
    { title: 'Altit Fort & Duiker', places: ['Altit Fort & Royal Garden (₨500)', 'Duiker viewpoint for sunrise', 'Local apricot farm visit'], meals: 'Hunza bread & butter tea at local home' },
    { title: 'Borith Lake & Hussaini Bridge', places: ['Borith Lake scenic walk', 'Hussaini suspension bridge', 'Gulmit weaving center'], meals: 'Local walnut cake & chai' }
  ],
  skardu: [
    { title: 'Shangrila & Upper Kachura', places: ['Shangrila Resort & Lake (₨800)', 'Upper Kachura Lake kayaking (₨1500)', 'Skardu Fort viewpoint'], meals: 'Tibetan momo at Shangrila' },
    { title: 'Satpara Lake & Buddha Rock', places: ['Satpara Lake (₨500)', 'Buddha Rock carving site', 'Skardu bazaar walk'], meals: 'Trout at K2 Motel restaurant' },
    { title: 'Deosai National Park', places: ['Deosai Plains jeep safari (₨8000/jeep)', 'Sheosar Lake', 'Wildlife spotting (brown bears)'], meals: 'Packed lunch on the plateau' },
    { title: 'Cold Desert & Mantokha', places: ['Katpana Cold Desert', 'Mantokha waterfall', 'Local polo ground'], meals: 'Balti cuisine at local restaurant' }
  ],
  murree: [
    { title: 'Mall Road & Pindi Point', places: ['Mall Road heritage walk (free)', 'Pindi Point chairlift (₨200)', 'Kashmir Point photos'], meals: 'Chicken karahi at Usmania Restaurant' },
    { title: 'Patriata & Ayubia', places: ['Patriata chairlift (₨700)', 'Ayubia National Park trek', 'Pipeline Track walk'], meals: 'Corn on the cob & pakoras from vendors' },
    { title: 'Bhurban & Nathia Gali', places: ['Bhurban PC hotel viewpoint', 'Nathia Gali forest hike', 'Mushkpuri Top trek (2hrs)'], meals: 'Sajji at Nathia Gali roadside' }
  ],
  'naran-kaghan': [
    { title: 'Saif-ul-Mulook Lake', places: ['Jeep ride to Saif-ul-Mulook (₨1200/person)', 'Lake photography & walk', 'Lulusar Lake stop'], meals: 'Maggi & chai at lake vendors' },
    { title: 'Babusar Top', places: ['Drive to Babusar Top (4,173m)', 'Lulusar Lake viewpoint', 'Scenic KKH drive'], meals: 'Paratha & omelette at Babusar dhaba' },
    { title: 'Naran Town & Lalazar', places: ['Lalazar Plateau jeep trip (₨3000)', 'Naran bazaar shopping', 'Kunhar River walk'], meals: 'Fresh trout at Naran restaurants' }
  ],
  swat: [
    { title: 'Mingora & Malam Jabba', places: ['Swat Museum (₨200)', 'Malam Jabba ski/chairlift (₨1000)', 'Fizagat Park'], meals: 'Chappal kabab at Mingora bazaar' },
    { title: 'Kalam Valley', places: ['Kalam bazaar walk (free)', 'Ushu Forest hike', 'Mahodand Lake jeep (₨4000)'], meals: 'River trout at Kalam hotel' },
    { title: 'Bahrain & Madyan', places: ['Bahrain river viewpoint', 'Madyan bazaar (antiques)', 'Jarogo waterfall'], meals: 'Local Swati pulao' }
  ],
  'fairy-meadows': [
    { title: 'Trek to Fairy Meadows', places: ['Jeep to Tato village (₨3000)', '3-hour trek to meadows', 'Set up camp, acclimatize'], meals: 'Camp dinner by host' },
    { title: 'Nanga Parbat Base Camp', places: ['Trek to Nanga Parbat viewpoint (₨400)', 'Beyal Camp hike', 'Photography & stargazing'], meals: 'Dal chawal at campsite' },
    { title: 'Meadow Exploration', places: ['Sunrise at meadows', 'Wildflower meadow walk', 'Local shepherd village visit'], meals: 'Chapati & eggs at camp kitchen' }
  ],
  lahore: [
    { title: 'Walled City & Mughal Trail', places: ['Badshahi Mosque (free)', 'Lahore Fort (₨500)', 'Shahi Hammam (₨300)'], meals: 'Food Street dinner (₨1500/person)' },
    { title: 'Cultural Lahore', places: ['Anarkali Bazaar shopping', 'Lahore Museum (₨200)', 'Minar-e-Pakistan'], meals: 'Butt Karahi for lunch, Cuckoo\'s Den for dinner' },
    { title: 'Modern Lahore', places: ['Packages Mall', 'Shalimar Gardens (₨100)', 'Wagah Border ceremony (free, arrive by 3pm)'], meals: 'Gawalmandi food street' }
  ],
  karachi: [
    { title: 'Sea & Heritage', places: ['Clifton Beach sunset (free)', 'Mohatta Palace (₨200)', 'Do Darya seafood strip'], meals: 'BBQ at Kolachi or Burns Garden area' },
    { title: 'Old City & Markets', places: ['Empress Market walk (free)', 'Frere Hall & gardens', 'Saddar shopping district'], meals: 'Biryani at Student Biryani or BBQ Tonight' },
    { title: 'Port Grand & Sea View', places: ['Port Grand food walk', 'Sea View Beach', 'Quaid-e-Azam\'s Mausoleum (free)'], meals: 'Seafood at Port Grand' }
  ],
  islamabad: [
    { title: 'Margalla & Faisal Mosque', places: ['Faisal Mosque (free)', 'Trail 3 hike in Margalla', 'Daman-e-Koh viewpoint (free)'], meals: 'Monal restaurant dinner (views)' },
    { title: 'Culture & Shopping', places: ['Lok Virsa Museum (₨200)', 'Centaurus Mall', 'F-7 Jinnah Super market walk'], meals: 'Savour Foods for pulao' },
    { title: 'Taxila & Day Trip', places: ['Taxila Museum (₨500)', 'Dharmarajika Stupa ruins', 'Taxila ancient city walk'], meals: 'Local dhaba near Taxila' }
  ],
  'neelum-valley': [
    { title: 'Muzaffarabad to Keran', places: ['Muzaffarabad bazaar', 'Riverside drive along Neelum', 'Keran viewpoint across LoC'], meals: 'Kashmiri chai & roti at Keran' },
    { title: 'Sharda & Kel', places: ['Sharda University ruins (₨300)', 'Sharda temple site', 'Drive to Kel valley'], meals: 'Local Kashmiri wazwan if available' },
    { title: 'Ratti Gali Trek', places: ['Ratti Gali Lake trek (₨600 guide)', 'Alpine meadow walk', 'Camping by the lake'], meals: 'Packed lunch on the trail' }
  ],
  gwadar: [
    { title: 'Hammerhead & Beaches', places: ['Hammerhead peninsula (₨200)', 'Gwadar Beach walk', 'Fish harbor tour'], meals: 'Fresh seafood at local fish market' },
    { title: 'Coastal Drive', places: ['Princess of Hope rock (₨200)', 'Sphinx rock formation', 'Ormara Beach stop'], meals: 'Grilled lobster at beach dhaba' },
    { title: 'Marine Drive & Sunset', places: ['Marine Drive corniche walk', 'Old town exploration', 'Sunset from East Bay'], meals: 'Sajji at local Balochi restaurant' }
  ],
  multan: [
    { title: 'Shrines & Fort', places: ['Shah Rukn-e-Alam shrine (free)', 'Multan Fort (₨300)', 'Hussain Agahi Bazaar'], meals: 'Multani sohan halwa & lassi' },
    { title: 'Heritage Walk', places: ['Bahauddin Zakariya shrine', 'Ghanta Ghar clock tower', 'Blue pottery workshop visit'], meals: 'Seekh kabab at old city vendors' },
    { title: 'Crafts & Culture', places: ['Nishtar Park gardens', 'Local camel skin lamp shop', 'Shrine of Mai Maharban'], meals: 'Multani biryani at Bundu Khan' }
  ]
};

/* --- CALCULATOR FUNCTIONS --- */

function normalizeRoute(from, to) {
  const a = from.toLowerCase().replace(/[^a-z]+/g, '-').replace(/(^-|-$)/g, '');
  const b = to.toLowerCase().replace(/[^a-z]+/g, '-').replace(/(^-|-$)/g, '');
  return `${a}-${b}`;
}

function findBusOptions(from, to) {
  const direct = normalizeRoute(from, to);
  const reverse = normalizeRoute(to, from);
  let routes = busRoutes[direct] || busRoutes[reverse];
  if (!routes) {
    // Try matching partial names
    const keys = Object.keys(busRoutes);
    const match = keys.find(k => k.includes(direct.split('-')[1]) || k.includes(reverse.split('-')[1]));
    if (match) routes = busRoutes[match];
  }
  return routes || null;
}

function findFlightOptions(from, to) {
  const direct = normalizeRoute(from, to);
  const reverse = normalizeRoute(to, from);
  return flightRoutes[direct] || flightRoutes[reverse] || null;
}

function calculateFuelCost(distanceKm, vehicleType) {
  const kmPerLiter = vehicleType === 'van' ? VAN_KM_PER_LITER : CAR_KM_PER_LITER;
  const liters = distanceKm / kmPerLiter;
  const roundTrip = liters * 2;
  return {
    liters: Math.round(liters),
    costOneWay: Math.round(liters * PETROL_PRICE),
    costRoundTrip: Math.round(roundTrip * PETROL_PRICE),
    pricePerLiter: PETROL_PRICE,
    kmPerLiter
  };
}

function getVanRental(destinationType) {
  if (['mountain'].includes(destinationType)) return vanRental.northern;
  if (['coastal'].includes(destinationType)) return vanRental.southern;
  return vanRental.urban;
}

function getTransportBreakdown(from, to, mode, budgetTier, travelers, distanceKm, destType) {
  const result = { mode, options: [], totalPerPerson: 0, totalAll: 0, details: '' };

  if (mode === 'bus') {
    const buses = findBusOptions(from, to);
    if (buses) {
      result.options = buses.map(b => ({
        name: busCompanies[b.co]?.name || b.co,
        logo: busCompanies[b.co]?.logo || '🚌',
        fare: b.fare,
        type: b.type,
        duration: b.duration,
        frequency: b.freq,
        tier: busCompanies[b.co]?.tier || 'moderate',
        roundTrip: b.fare * 2
      }));
      const tierMap = { Cheap: 'cheap', Moderate: 'moderate', Luxury: 'luxury' };
      const preferred = result.options.find(o => o.tier === tierMap[budgetTier]) || result.options[0];
      result.totalPerPerson = preferred.roundTrip;
      result.totalAll = preferred.roundTrip * travelers;
      result.recommended = preferred;
      result.details = `${preferred.name} — ₨${preferred.fare.toLocaleString()} one-way × 2 × ${travelers} travelers`;
    } else {
      const estimate = budgetTier === 'Cheap' ? 3000 : budgetTier === 'Luxury' ? 6000 : 4500;
      result.totalPerPerson = estimate * 2;
      result.totalAll = estimate * 2 * travelers;
      result.details = `Estimated bus fare: ₨${estimate.toLocaleString()} one-way per person`;
    }
  } else if (mode === 'own car') {
    const fuel = calculateFuelCost(distanceKm || 500, 'car');
    result.fuel = fuel;
    const tollsParking = budgetTier === 'Luxury' ? 5000 : budgetTier === 'Cheap' ? 2000 : 3000;
    result.totalPerPerson = fuel.costRoundTrip + tollsParking;
    result.totalAll = fuel.costRoundTrip + tollsParking;
    result.details = `${fuel.liters}L petrol × ₨${PETROL_PRICE}/L = ₨${fuel.costOneWay.toLocaleString()} one-way + tolls ₨${tollsParking.toLocaleString()}`;
  } else if (mode === 'van') {
    const rental = getVanRental(destType);
    const fuel = calculateFuelCost(distanceKm || 500, 'van');
    const days = Math.max(Math.ceil((distanceKm || 500) / 300), 2);
    result.rental = rental;
    result.fuel = fuel;
    result.totalPerPerson = Math.round((rental.perDay * days + fuel.costRoundTrip) / travelers);
    result.totalAll = rental.perDay * days + fuel.costRoundTrip;
    result.details = `${rental.note} — ₨${rental.perDay.toLocaleString()}/day × ${days} days + fuel ₨${fuel.costRoundTrip.toLocaleString()}`;
  } else if (mode === 'flight') {
    const flights = findFlightOptions(from, to);
    if (flights) {
      result.options = flights.map(f => ({
        name: airlines[f.al]?.name || f.al,
        logo: airlines[f.al]?.logo || '✈️',
        fare: budgetTier === 'Luxury' ? f.luxury : f.fare,
        duration: f.duration,
        frequency: f.freq,
        class: budgetTier === 'Luxury' ? 'Business' : 'Economy'
      }));
      const cheapest = result.options.reduce((a, b) => a.fare < b.fare ? a : b);
      result.totalPerPerson = cheapest.fare * 2;
      result.totalAll = cheapest.fare * 2 * travelers;
      result.recommended = cheapest;
      result.details = `${cheapest.name} ${cheapest.class} — ₨${cheapest.fare.toLocaleString()} one-way × 2 × ${travelers} travelers`;
    } else {
      result.details = 'No direct flights found. Consider bus + connecting flight via Islamabad.';
      const fallbackBuses = findBusOptions(from, 'islamabad');
      const fallbackFlight = findFlightOptions('islamabad', to);
      if (fallbackBuses && fallbackFlight) {
        const busFare = fallbackBuses[0].fare;
        const flightFare = fallbackFlight[0].fare;
        result.totalPerPerson = (busFare + flightFare) * 2;
        result.totalAll = (busFare + flightFare) * 2 * travelers;
        result.details = `Bus to Islamabad (₨${busFare.toLocaleString()}) + flight (₨${flightFare.toLocaleString()}) per person`;
      } else {
        result.totalPerPerson = 20000;
        result.totalAll = 20000 * travelers;
      }
    }
  }

  return result;
}

function getDailySuggestions(destId, dayIndex) {
  const suggestions = dailySuggestions[destId];
  if (!suggestions || suggestions.length === 0) return null;
  return suggestions[dayIndex % suggestions.length];
}

// Expose globally
window.getTransportBreakdown = getTransportBreakdown;
window.getDailySuggestions = getDailySuggestions;
window.findBusOptions = findBusOptions;
window.findFlightOptions = findFlightOptions;
window.calculateFuelCost = calculateFuelCost;
window.PETROL_PRICE = PETROL_PRICE;
