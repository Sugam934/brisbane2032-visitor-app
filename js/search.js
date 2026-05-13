function initSearch() {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const venueList = document.getElementById('venue-list');

  // Search on button click
  searchBtn.addEventListener('click', () => performSearch());

  // Search on Enter key
  searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') performSearch();
  });

  // Show all venues initially
  renderVenueCards(venues);
}

function performSearch() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();

  if (query === '') {
    renderVenueCards(venues);
    addMarkers(venues);
    return;
  }

  const filtered = venues.filter(v =>
    v.name.toLowerCase().includes(query) ||
    v.sport.toLowerCase().includes(query)
  );

  renderVenueCards(filtered);
  addMarkers(filtered);

  // Center map on first result
  if (filtered.length > 0 && map) {
    map.setView([filtered[0].lat, filtered[0].lng], 14);
  }
}

function renderVenueCards(venueArray) {
  const venueList = document.getElementById('venue-list');
  venueList.innerHTML = '';

  if (venueArray.length === 0) {
    venueList.innerHTML = '<p style="padding:20px;">No venues match your search.</p>';
    return;
  }

  venueArray.forEach(venue => {
    venue.crowdLevel = getCrowdLevel();  // Simulate live data

    const card = document.createElement('div');
    card.className = 'venue-card';
    card.innerHTML = `
      <h3>${venue.name}</h3>
      <p>${venue.sport}</p>
      <p class="crowd-${venue.crowdLevel.toLowerCase()}">👥 ${venue.crowdLevel}</p>
      ${venue.accessible ? '<p class="accessible">♿ Step‑Free Access</p>' : '<p>⚠️ Limited Accessibility</p>'}
      <button class="fav-btn" onclick="toggleFavourite(${venue.id})">
        ${isFavourite(venue.id) ? '❤️' : '🤍'}
      </button>
    `;

    // Clicking the card zooms to that venue on the map
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('fav-btn')) return;
      map.setView([venue.lat, venue.lng], 15);
    });

    venueList.appendChild(card);
  });
}