// Load favourites from localStorage
function loadFavourites() {
  const stored = localStorage.getItem('brisbane2032_favourites');
  return stored ? JSON.parse(stored) : [];
}

// Save favourites to localStorage
function saveFavourites(favs) {
  localStorage.setItem('brisbane2032_favourites', JSON.stringify(favs));
}

// Check if a venue is in favourites
function isFavourite(venueId) {
  const favs = loadFavourites();
  return favs.includes(venueId);
}

// Toggle favourite status
function toggleFavourite(venueId) {
  let favs = loadFavourites();

  if (favs.includes(venueId)) {
    favs = favs.filter(id => id !== venueId);
  } else {
    favs.push(venueId);
  }

  saveFavourites(favs);
  renderVenueCards(venues);   // Refresh cards to update heart icon
  renderFavouritesList();    // Refresh favourites panel
}

// Show favourites in the side panel
function renderFavouritesList() {
  const favList = document.getElementById('fav-list');
  const favs = loadFavourites();

  favList.innerHTML = '';

  if (favs.length === 0) {
    favList.innerHTML = '<li>No favourites saved yet.</li>';
    return;
  }

  favs.forEach(id => {
    const venue = venues.find(v => v.id === id);
    if (venue) {
      const li = document.createElement('li');
      li.textContent = venue.name;
      favList.appendChild(li);
    }
  });
}

// Toggle favourites panel visibility
function initFavouritesPanel() {
  const toggleBtn = document.getElementById('fav-toggle');
  const panel = document.getElementById('favourites-panel');

  toggleBtn.addEventListener('click', () => {
    const isVisible = panel.style.display !== 'none';
    panel.style.display = isVisible ? 'none' : 'block';
    if (!isVisible) renderFavouritesList();
  });
}