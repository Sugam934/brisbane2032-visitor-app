let map;
let markersLayer;

function initMap() {
  // Create map centred on Brisbane
  map = L.map('map').setView([-27.47, 153.025], 11);

  // Add OpenStreetMap tiles (free, no API key needed)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  // Add markers for all venues
  addMarkers(venues);
}

function addMarkers(venueArray) {
  // Remove old markers if any
  if (markersLayer) {
    map.removeLayer(markersLayer);
  }

  markersLayer = L.layerGroup();

  venueArray.forEach(venue => {
    // Marker colour based on accessibility
    const markerIcon = venue.accessible
      ? L.divIcon({
          className: 'venue-marker accessible-marker',
          html: '📍',
          iconSize: [30, 30]
        })
      : L.divIcon({
          className: 'venue-marker',
          html: '📍',
          iconSize: [30, 30]
        });

    const marker = L.marker([venue.lat, venue.lng], { icon: markerIcon });

    // Popup with venue info
    const accessibilityBadge = venue.accessible
      ? '<span class="accessible">♿ Step‑Free Access</span>'
      : '<span class="not-accessible">⚠️ Limited Accessibility</span>';

    marker.bindPopup(`
      <b>${venue.name}</b><br>
      <i>${venue.sport}</i><br>
      ${accessibilityBadge}<br>
      Crowd Level: <span class="crowd-${venue.crowdLevel.toLowerCase()}">${venue.crowdLevel}</span>
    `);

    markersLayer.addLayer(marker);
  });

  markersLayer.addTo(map);
}