const destinationData = [
  {
    id: 'hunza', name: 'Hunza', region: 'Gilgit-Baltistan', type: 'mountain',
    image: 'images/hunza.png',
    description: 'Snow-capped peaks, apricot orchards, and postcard villages.',
    coordinates: { lat: 36.3200, lng: 74.6500 },
    highlights: ['Passu Cones', 'Attabad Lake', 'Altit Fort'],
    attractions: [
      { name: 'Passu Cones viewpoint', fee: 500 },
      { name: 'Attabad Lake boat ride', fee: 1200 },
      { name: 'Altit Fort', fee: 800 }
    ],
    sampleHotels: [
      { name: 'Serena Hunza', rating: 4.8, priceLevel: '$$$$', estimatedRate: 32000 },
      { name: 'Hunza Embassy', rating: 4.4, priceLevel: '$$$', estimatedRate: 18000 },
      { name: 'Aga Sarai', rating: 4.3, priceLevel: '$$', estimatedRate: 9000 }
    ],
    transport: { cheap: 24000, moderate: 36000, luxury: 62000, local: 3500 },
    foodPerDay: { cheap: 2800, moderate: 5000, luxury: 9000 },
    activityFees: { cheap: 700, moderate: 1500, luxury: 2500 },
    bestMonths: ['May', 'June', 'July', 'August', 'September']
  },
  {
    id: 'skardu', name: 'Skardu', region: 'Gilgit-Baltistan', type: 'mountain',
    image: 'images/skardu.png',
    description: 'High-altitude lakes, mountain culture, and gateway to the Karakorams.',
    coordinates: { lat: 35.2970, lng: 75.6330 },
    highlights: ['Satpara Lake', 'Shangrila Resort', 'Upper Kachura'],
    attractions: [
      { name: 'Satpara Lake', fee: 500 },
      { name: 'Shangrila Resort', fee: 800 },
      { name: 'Upper Kachura', fee: 900 }
    ],
    sampleHotels: [
      { name: 'Shangrila Resort', rating: 4.7, priceLevel: '$$$$', estimatedRate: 28000 },
      { name: 'Hotel One Skardu', rating: 4.2, priceLevel: '$$$', estimatedRate: 15000 },
      { name: 'Astore Inn', rating: 4.0, priceLevel: '$$', estimatedRate: 8000 }
    ],
    transport: { cheap: 22000, moderate: 34000, luxury: 58000, local: 3000 },
    foodPerDay: { cheap: 2600, moderate: 4800, luxury: 8500 },
    activityFees: { cheap: 600, moderate: 1400, luxury: 2200 },
    bestMonths: ['May', 'June', 'July', 'August', 'September']
  },
  {
    id: 'murree', name: 'Murree', region: 'Punjab', type: 'hill',
    image: 'images/murree.png',
    description: 'Cool hill station escapes with pine forests and market walks.',
    coordinates: { lat: 33.9084, lng: 73.3876 },
    highlights: ['Mall Road', 'Pindi Point', 'Patriata'],
    attractions: [
      { name: 'Pindi Point', fee: 200 },
      { name: 'Patriata chairlift', fee: 700 },
      { name: 'Mall Road heritage walk', fee: 0 }
    ],
    sampleHotels: [
      { name: 'Hotel Pine View', rating: 4.4, priceLevel: '$$$', estimatedRate: 15000 },
      { name: 'The Grand Hotel', rating: 4.2, priceLevel: '$$$', estimatedRate: 12000 },
      { name: 'Murree Hills Resort', rating: 4.0, priceLevel: '$$', estimatedRate: 8000 }
    ],
    transport: { cheap: 5000, moderate: 9000, luxury: 18000, local: 1800 },
    foodPerDay: { cheap: 2200, moderate: 3800, luxury: 7000 },
    activityFees: { cheap: 200, moderate: 600, luxury: 1000 },
    bestMonths: ['March', 'April', 'May', 'June', 'July', 'August']
  },
  {
    id: 'naran-kaghan', name: 'Naran-Kaghan', region: 'Khyber Pakhtunkhwa', type: 'mountain',
    image: 'images/naran-kaghan.png',
    description: 'Glacial lakes, alpine views, and classic northern road trips.',
    coordinates: { lat: 34.9072, lng: 73.6455 },
    highlights: ['Saif-ul-Mulook', 'Lulusar Lake', 'Babusar Top'],
    attractions: [
      { name: 'Saif-ul-Mulook Jeep trip', fee: 1200 },
      { name: 'Lulusar Lake viewpoint', fee: 600 },
      { name: 'Babusar Top', fee: 500 }
    ],
    sampleHotels: [
      { name: 'Hotel Naran Heights', rating: 4.3, priceLevel: '$$$', estimatedRate: 16000 },
      { name: 'Shangrila Naran', rating: 4.1, priceLevel: '$$$', estimatedRate: 14000 },
      { name: 'Aazai Lodge', rating: 4.0, priceLevel: '$$', estimatedRate: 9000 }
    ],
    transport: { cheap: 18000, moderate: 28000, luxury: 52000, local: 2600 },
    foodPerDay: { cheap: 2500, moderate: 4500, luxury: 8000 },
    activityFees: { cheap: 700, moderate: 1200, luxury: 2200 },
    bestMonths: ['June', 'July', 'August', 'September']
  },
  {
    id: 'swat', name: 'Swat', region: 'Khyber Pakhtunkhwa', type: 'mountain',
    image: 'images/swat.png',
    description: 'River valleys, pine forests, and beautiful mountain villages.',
    coordinates: { lat: 34.8136, lng: 72.3564 },
    highlights: ['Malam Jabba', 'Kalam Valley', 'Mahodand Lake'],
    attractions: [
      { name: 'Malam Jabba ski area', fee: 1000 },
      { name: 'Mahodand Lake boat ride', fee: 1100 },
      { name: 'Kalam bazaar walk', fee: 0 }
    ],
    sampleHotels: [
      { name: 'Malam Jabba Resort', rating: 4.5, priceLevel: '$$$$', estimatedRate: 22000 },
      { name: 'Hotel Green Palace', rating: 4.2, priceLevel: '$$$', estimatedRate: 12000 },
      { name: 'Kalam View Hotel', rating: 4.0, priceLevel: '$$', estimatedRate: 8000 }
    ],
    transport: { cheap: 15000, moderate: 24000, luxury: 46000, local: 2200 },
    foodPerDay: { cheap: 2300, moderate: 4200, luxury: 7600 },
    activityFees: { cheap: 500, moderate: 1100, luxury: 2000 },
    bestMonths: ['May', 'June', 'July', 'August', 'September']
  },
  {
    id: 'fairy-meadows', name: 'Fairy Meadows', region: 'Gilgit-Baltistan', type: 'mountain',
    image: 'images/fairy-meadows.png',
    description: 'A wide alpine meadow beneath Nanga Parbat for stargazing and trekking.',
    coordinates: { lat: 35.3547, lng: 74.5827 },
    highlights: ['Nanga Parbat viewpoint', 'Campfire nights', 'Trekking trails'],
    attractions: [
      { name: 'Nanga Parbat viewpoint', fee: 400 },
      { name: 'Trekking trail pass', fee: 600 },
      { name: 'Sunset meadow walk', fee: 0 }
    ],
    sampleHotels: [
      { name: 'Fairy Meadows Camps', rating: 4.5, priceLevel: '$$$', estimatedRate: 14000 },
      { name: 'Nanga Parbat Guesthouse', rating: 4.2, priceLevel: '$$', estimatedRate: 7000 },
      { name: 'Basecamp Cottages', rating: 4.1, priceLevel: '$$$', estimatedRate: 11000 }
    ],
    transport: { cheap: 26000, moderate: 38000, luxury: 65000, local: 3200 },
    foodPerDay: { cheap: 2700, moderate: 4900, luxury: 8800 },
    activityFees: { cheap: 600, moderate: 1300, luxury: 2200 },
    bestMonths: ['June', 'July', 'August', 'September']
  },
  {
    id: 'lahore', name: 'Lahore', region: 'Punjab', type: 'urban',
    image: 'images/lahore.png',
    description: 'Historic streets, food culture, museums, and vibrant nightlife.',
    coordinates: { lat: 31.5497, lng: 74.3436 },
    highlights: ['Badshahi Mosque', 'Walled City', 'Food Street'],
    attractions: [
      { name: 'Badshahi Mosque', fee: 0 },
      { name: 'Lahore Fort', fee: 500 },
      { name: 'Food Street dinner', fee: 1500 }
    ],
    sampleHotels: [
      { name: 'Avari Lahore', rating: 4.7, priceLevel: '$$$$', estimatedRate: 26000 },
      { name: 'Faletti\'s Hotel', rating: 4.5, priceLevel: '$$$', estimatedRate: 19000 },
      { name: 'Hotel One Lahore', rating: 4.1, priceLevel: '$$', estimatedRate: 11000 }
    ],
    transport: { cheap: 4000, moderate: 8000, luxury: 16000, local: 1400 },
    foodPerDay: { cheap: 2400, moderate: 4500, luxury: 8500 },
    activityFees: { cheap: 300, moderate: 800, luxury: 1500 },
    bestMonths: ['March', 'April', 'October', 'November']
  },
  {
    id: 'karachi', name: 'Karachi', region: 'Sindh', type: 'coastal',
    image: 'images/karachi.png',
    description: 'Sea breeze, bazaars, art, and the busiest city in the country.',
    coordinates: { lat: 24.8607, lng: 67.0011 },
    highlights: ['Clifton Beach', 'Frere Hall', 'Empress Market'],
    attractions: [
      { name: 'Clifton Beach sunset', fee: 0 },
      { name: 'Frere Hall', fee: 0 },
      { name: 'Empress Market walk', fee: 0 }
    ],
    sampleHotels: [
      { name: 'Pearl Continental Karachi', rating: 4.7, priceLevel: '$$$$', estimatedRate: 30000 },
      { name: 'Movenpick Hotel Karachi', rating: 4.5, priceLevel: '$$$', estimatedRate: 22000 },
      { name: 'Hotel Mehran', rating: 4.0, priceLevel: '$$', estimatedRate: 9000 }
    ],
    transport: { cheap: 5000, moderate: 9000, luxury: 18000, local: 1800 },
    foodPerDay: { cheap: 2600, moderate: 4800, luxury: 9000 },
    activityFees: { cheap: 100, moderate: 400, luxury: 1000 },
    bestMonths: ['November', 'December', 'January', 'February']
  },
  {
    id: 'islamabad', name: 'Islamabad', region: 'Islamabad Capital Territory', type: 'urban',
    image: 'images/islamabad.png',
    description: 'Wide avenues, green pockets, and easy access to the northern areas.',
    coordinates: { lat: 33.6844, lng: 73.0479 },
    highlights: ['Margalla Hills', 'Daman-e-Koh', 'Faisal Mosque'],
    attractions: [
      { name: 'Faisal Mosque', fee: 0 },
      { name: 'Daman-e-Koh viewpoint', fee: 0 },
      { name: 'Margalla hiking trail', fee: 0 }
    ],
    sampleHotels: [
      { name: 'Marriott Islamabad', rating: 4.8, priceLevel: '$$$$', estimatedRate: 32000 },
      { name: 'Hotel Margala', rating: 4.2, priceLevel: '$$$', estimatedRate: 15000 },
      { name: 'Islamabad Serena', rating: 4.6, priceLevel: '$$$$', estimatedRate: 28000 }
    ],
    transport: { cheap: 3000, moderate: 7000, luxury: 14000, local: 1200 },
    foodPerDay: { cheap: 2200, moderate: 4200, luxury: 8200 },
    activityFees: { cheap: 100, moderate: 400, luxury: 900 },
    bestMonths: ['March', 'April', 'October', 'November']
  },
  {
    id: 'neelum-valley', name: 'Neelum Valley', region: 'Azad Kashmir', type: 'mountain',
    image: 'images/neelum-valley.png',
    description: 'Deep blue rivers, pine forests, and quiet villages near the LoC.',
    coordinates: { lat: 34.7036, lng: 73.8307 },
    highlights: ['Keran', 'Sharda', 'Ratti Gali'],
    attractions: [
      { name: 'Sharda village visit', fee: 300 },
      { name: 'Ratti Gali lake trek', fee: 600 },
      { name: 'Keran riverside stop', fee: 0 }
    ],
    sampleHotels: [
      { name: 'Neelum Valley Guesthouse', rating: 4.2, priceLevel: '$$', estimatedRate: 7500 },
      { name: 'Sharda Resort', rating: 4.1, priceLevel: '$$$', estimatedRate: 12000 },
      { name: 'Keran Lodge', rating: 4.0, priceLevel: '$$', estimatedRate: 6500 }
    ],
    transport: { cheap: 14000, moderate: 24000, luxury: 45000, local: 2400 },
    foodPerDay: { cheap: 2200, moderate: 4100, luxury: 7600 },
    activityFees: { cheap: 400, moderate: 900, luxury: 1600 },
    bestMonths: ['May', 'June', 'July', 'August', 'September']
  },
  {
    id: 'gwadar', name: 'Gwadar', region: 'Balochistan', type: 'coastal',
    image: 'images/gwadar.png',
    description: 'Golden beaches, sea views, and a growing coastal city.',
    coordinates: { lat: 25.1260, lng: 62.3225 },
    highlights: ['Hammerhead', 'Princess of Hope', 'Gwadar Beach'],
    attractions: [
      { name: 'Gwadar Beach sunset', fee: 0 },
      { name: 'Hammerhead viewpoint', fee: 200 },
      { name: 'Princess of Hope', fee: 200 }
    ],
    sampleHotels: [
      { name: 'Gwadar Marriott', rating: 4.6, priceLevel: '$$$$', estimatedRate: 26000 },
      { name: 'Hotel Al-Hamza', rating: 4.1, priceLevel: '$$', estimatedRate: 8000 },
      { name: 'Beach Resort Gwadar', rating: 4.3, priceLevel: '$$$', estimatedRate: 15000 }
    ],
    transport: { cheap: 22000, moderate: 34000, luxury: 60000, local: 2800 },
    foodPerDay: { cheap: 2500, moderate: 4700, luxury: 9000 },
    activityFees: { cheap: 200, moderate: 600, luxury: 1200 },
    bestMonths: ['October', 'November', 'December', 'January', 'February']
  },
  {
    id: 'multan', name: 'Multan', region: 'Punjab', type: 'urban',
    image: 'images/multan.png',
    description: 'Historic shrines, bazaars, and a laid-back southern city vibe.',
    coordinates: { lat: 30.1984, lng: 71.4687 },
    highlights: ['Multan Fort', 'Shrines', 'Sadar Bazaar'],
    attractions: [
      { name: 'Multan Fort', fee: 300 },
      { name: 'Heritage shrine visit', fee: 100 },
      { name: 'Sadar Bazaar walk', fee: 0 }
    ],
    sampleHotels: [
      { name: 'Hotel One Multan', rating: 4.3, priceLevel: '$$', estimatedRate: 9000 },
      { name: 'The Nishat Hotel', rating: 4.2, priceLevel: '$$$', estimatedRate: 12000 },
      { name: 'Pearl Continental Multan', rating: 4.6, priceLevel: '$$$$', estimatedRate: 24000 }
    ],
    transport: { cheap: 3600, moderate: 7200, luxury: 14000, local: 1400 },
    foodPerDay: { cheap: 2200, moderate: 4000, luxury: 7600 },
    activityFees: { cheap: 250, moderate: 700, luxury: 1200 },
    bestMonths: ['October', 'November', 'December', 'February']
  }
];

const pakistanCities = [
  'Islamabad', 'Lahore', 'Karachi', 'Peshawar', 'Quetta',
  'Rawalpindi', 'Murree', 'Multan', 'Faisalabad', 'Sialkot',
  'Abbottabad', 'Gilgit', 'Skardu', 'Mingora', 'Sukkur'
];

const packingData = {
  essentials: [
    'Valid CNIC / Passport', 'Cash (ATMs scarce up north)', 'Phone charger & power bank',
    'First aid kit', 'Personal medications', 'Copies of documents', 'Reusable water bottle'
  ],
  mountain: {
    clothing: ['Heavy warm jacket', 'Thermal inner layers', 'Hiking boots', 'Wool socks (3+ pairs)', 'Fleece pullover', 'Rain jacket / poncho', 'Gloves', 'Warm beanie', 'Scarf / neck gaiter', 'Quick-dry pants'],
    gear: ['Backpack (40-60L)', 'Trekking poles', 'Headlamp / flashlight', 'UV sunglasses', 'Sleeping bag (if camping)', 'Daypack for short hikes'],
    toiletries: ['Sunscreen SPF 50+', 'Lip balm with SPF', 'Moisturizer', 'Insect repellent', 'Wet wipes']
  },
  hill: {
    clothing: ['Light jacket', 'Comfortable walking shoes', 'Layered clothing', 'Light sweater', 'Rain jacket', 'Casual outfits', 'Comfortable pants'],
    gear: ['Umbrella', 'Small backpack', 'Camera', 'Sunglasses'],
    toiletries: ['Sunscreen', 'Moisturizer', 'Basic toiletries', 'Insect repellent']
  },
  coastal: {
    clothing: ['Light cotton clothes', 'Sandals / flip-flops', 'Swimwear', 'Sun hat', 'Light scarf', 'Shorts', 'Breathable shirts'],
    gear: ['UV sunglasses', 'Beach towel', 'Waterproof phone case', 'Camera', 'Small cooler bag'],
    toiletries: ['High SPF sunscreen', 'Aloe vera gel', 'Insect repellent', 'After-sun lotion']
  },
  urban: {
    clothing: ['Comfortable walking shoes', 'Smart casual outfits', 'Light jacket (evenings)', 'Modest clothing for mosques', 'Scarf / shawl'],
    gear: ['Offline maps downloaded', 'Small crossbody bag', 'Camera', 'Portable charger'],
    toiletries: ['Basic toiletries', 'Hand sanitizer', 'Sunscreen', 'Face mask (pollution)']
  },
  seasonal: {
    summer: ['Extra water bottles', 'Electrolyte packets', 'Cooling towel', 'Cap / sun hat'],
    winter: ['Heavy thermals', 'Snow boots', 'Hand warmers', 'Extra warm layers'],
    monsoon: ['Waterproof bags for gear', 'Extra rain gear', 'Quick-dry clothing', 'Waterproof phone case']
  }
};

function getSeason(month) {
  if (!month || month === 'Any') return null;
  const summer = ['May', 'June', 'July', 'August'];
  const winter = ['November', 'December', 'January', 'February'];
  const monsoon = ['July', 'August', 'September'];
  if (monsoon.includes(month)) return 'monsoon';
  if (summer.includes(month)) return 'summer';
  if (winter.includes(month)) return 'winter';
  return null;
}
