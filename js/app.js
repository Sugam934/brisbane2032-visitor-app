// js/app.js
// No more tab navigation – everything loads together.
document.addEventListener("DOMContentLoaded", () => {
  // These functions are defined in their own files.
  // If they use DOMContentLoaded themselves, they will run automatically.
  // For safety, call any global init functions here:
  if (typeof initMap === "function") initMap();        // from map.js
  if (typeof initSearch === "function") initSearch();  // from search.js
  if (typeof initFavourites === "function") initFavourites(); // from favourites.js
  if (typeof initTransportTab === "function") initTransportTab(); // from transport.js
  if (typeof initAccessibilityTab === "function") initAccessibilityTab(); // from accessibility.js
  if (typeof initAlertsTab === "function") initAlertsTab(); // from alerts.js
});