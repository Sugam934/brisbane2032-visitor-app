// js/transport.js
function initTransportTab() {
  const venueSelect = document.getElementById("venue-select-transport");
  const detailsDiv = document.getElementById("transport-details");

  // Populate venue dropdown
  venueSelect.innerHTML = `<option value="">-- Select a venue --</option>`;
  venues.forEach(venue => {
    const option = document.createElement("option");
    option.value = venue.id;
    option.textContent = venue.name;
    venueSelect.appendChild(option);
  });

  venueSelect.addEventListener("change", () => {
    const venueId = parseInt(venueSelect.value);
    const venue = venues.find(v => v.id === venueId);
    if (!venue) {
      detailsDiv.innerHTML = "";
      return;
    }
    renderTransport(venue, detailsDiv);
  });
}

function renderTransport(venue, container) {
  const t = venue.transport;
  let html = `<h3>Nearest stops for <em>${venue.name}</em></h3><ul class="transport-list">`;

  if (t.bus) {
    html += `
      <li>
        <span class="icon">🚌</span>
        <strong>Bus:</strong> ${t.bus.name} – ${t.bus.distance} (${t.bus.walkTime})
        <span class="badge green">Frequent</span>
      </li>`;
  }
  if (t.train) {
    html += `
      <li>
        <span class="icon">🚆</span>
        <strong>Train:</strong> ${t.train.name} – ${t.train.distance} (${t.train.walkTime})
        <span class="badge green">Express</span>
      </li>`;
  }
  if (t.ferry) {
    html += `
      <li>
        <span class="icon">⛴️</span>
        <strong>Ferry:</strong> ${t.ferry.name} – ${t.ferry.distance} (${t.ferry.walkTime})
      </li>`;
  }

  html += `</ul>
    <p class="note">Free Olympic shuttle buses connect all major transport hubs. Look for the "B2032" sign.</p>`;
  container.innerHTML = html;
}