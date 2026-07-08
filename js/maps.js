let map;
let directionsService;
let directionsRenderer;
let placesService;
let activeMarkers = [];

function initMap() {
  const mapElement = document.getElementById('map');
  if (!mapElement || typeof google === 'undefined' || !google.maps) {
    return;
  }

  map = new google.maps.Map(mapElement, {
    center: { lat: 30.3753, lng: 69.3451 },
    zoom: 5,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true
  });

  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer({
    suppressMarkers: false,
    polylineOptions: { strokeColor: '#ff7a00', strokeWeight: 4 }
  });
  directionsRenderer.setMap(map);
  placesService = new google.maps.places.PlacesService(map);

  initializeAutocomplete();
}

function initializeAutocomplete() {
  const destinationInput = document.getElementById('destination-input');
  const startCityInput = document.getElementById('start-city');

  if (destinationInput && window.google && google.maps.places) {
    const destinationAutocomplete = new google.maps.places.Autocomplete(destinationInput, {
      componentRestrictions: { country: 'pk' }
    });
    destinationAutocomplete.addListener('place_changed', () => {
      const place = destinationAutocomplete.getPlace();
      if (place && place.geometry) {
        destinationInput.dataset.place = place.name;
      }
    });
  }

  if (startCityInput && window.google && google.maps.places) {
    const startAutocomplete = new google.maps.places.Autocomplete(startCityInput, {
      componentRestrictions: { country: 'pk' }
    });
    startAutocomplete.addListener('place_changed', () => {
      const place = startAutocomplete.getPlace();
      if (place && place.geometry) {
        startCityInput.dataset.place = place.name;
      }
    });
  }
}

function clearMarkers() {
  activeMarkers.forEach((marker) => marker.setMap(null));
  activeMarkers = [];
}

function drawRoute(origin, destination, coordinates, waypoints) {
  return new Promise((resolve) => {
    if (!directionsService || !directionsRenderer || !origin || !destination) {
      resolve(null);
      return;
    }

    const waypointList = (waypoints || [])
      .filter((wp) => wp && wp.trim())
      .map((wp) => ({ location: wp, stopover: true }));

    directionsService.route(
      {
        origin,
        destination,
        waypoints: waypointList,
        optimizeWaypoints: false,
        travelMode: google.maps.TravelMode.DRIVING
      },
      (result, status) => {
        if (status === google.maps.DirectionsStatus.OK && result) {
          directionsRenderer.setDirections(result);
          const legs = result.routes[0].legs;
          let totalDistance = 0;
          let totalDuration = 0;
          legs.forEach((leg) => {
            totalDistance += leg.distance.value;
            totalDuration += leg.duration.value;
          });
          if (coordinates) {
            clearMarkers();
            const marker = new google.maps.Marker({
              position: coordinates,
              map,
              title: destination
            });
            activeMarkers.push(marker);
            map.setCenter(coordinates);
            map.setZoom(7);
          }
          resolve({
            distanceText: (totalDistance / 1000).toFixed(0) + ' km',
            durationText: Math.round(totalDuration / 3600) + ' hours',
            distanceValue: totalDistance,
            durationValue: totalDuration,
            legs: legs.map((leg) => ({
              start: leg.start_address,
              end: leg.end_address,
              distance: leg.distance.text,
              duration: leg.duration.text
            }))
          });
        } else {
          resolve(null);
        }
      }
    );
  });
}

function getDistanceMatrix(origin, destination) {
  return new Promise((resolve) => {
    if (!window.google || !google.maps.DistanceMatrixService) {
      resolve(null);
      return;
    }

    const service = new google.maps.DistanceMatrixService();
    service.getDistanceMatrix(
      {
        origins: [origin],
        destinations: [destination],
        travelMode: google.maps.TravelMode.DRIVING,
        unitSystem: google.maps.UnitSystem.METRIC,
        avoidHighways: false,
        avoidTolls: false
      },
      (response, status) => {
        if (status === google.maps.DistanceMatrixStatus.OK && response.rows[0].elements[0].status === 'OK') {
          const element = response.rows[0].elements[0];
          resolve({
            distanceText: element.distance.text,
            durationText: element.duration.text
          });
        } else {
          resolve(null);
        }
      }
    );
  });
}

function getHotels(destinationName, coordinates) {
  return new Promise((resolve) => {
    if (!placesService || !coordinates) {
      resolve([]);
      return;
    }

    const request = {
      location: coordinates,
      radius: 22000,
      type: 'lodging'
    };

    placesService.nearbySearch(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK) {
        const hotels = results.slice(0, 5).map((place) => ({
          name: place.name,
          rating: place.rating || 4.0,
          priceLevel: place.price_level || '$$',
          placeId: place.place_id,
          address: place.vicinity || ''
        }));
        resolve(hotels);
      } else {
        resolve([]);
      }
    });
  });
}

function getRestaurants(destinationName, coordinates) {
  return new Promise((resolve) => {
    if (!placesService || !coordinates) {
      resolve([]);
      return;
    }

    const request = {
      location: coordinates,
      radius: 22000,
      type: 'restaurant'
    };

    placesService.nearbySearch(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK) {
        const restaurants = results
          .filter((place) => place.rating)
          .slice(0, 6)
          .map((place) => ({
            name: place.name,
            rating: place.rating,
            priceLevel: place.price_level || 2,
            address: place.vicinity || ''
          }));
        resolve(restaurants);
      } else {
        resolve([]);
      }
    });
  });
}

function getPlaceLocation(query) {
  return new Promise((resolve) => {
    if (!placesService || !query) {
      resolve(null);
      return;
    }

    const request = {
      query,
      fields: ['name', 'geometry', 'formatted_address']
    };

    placesService.findPlaceFromQuery(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && results[0] && results[0].geometry) {
        resolve({
          name: results[0].name,
          address: results[0].formatted_address || query,
          location: results[0].geometry.location
        });
      } else {
        resolve(null);
      }
    });
  });
}

window.initMap = initMap;
window.drawRoute = drawRoute;
window.getDistanceMatrix = getDistanceMatrix;
window.getHotels = getHotels;
window.getRestaurants = getRestaurants;
window.getPlaceLocation = getPlaceLocation;
