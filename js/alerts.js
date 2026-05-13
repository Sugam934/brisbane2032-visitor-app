// js/alerts.js
function initAlertsTab() {
  const alertsList = document.getElementById("alerts-list");
  const refreshBtn = document.getElementById("refresh-alerts");
  const lastUpdatedSpan = document.getElementById("last-updated");

  function generateCrowdLevels() {
    return venues.map(venue => {
      const level = Math.floor(Math.random() * 101);
      let status = "Low";
      if (level >= 70) status = "High";
      else if (level >= 40) status = "Medium";
      return { id: venue.id, name: venue.name, level, status };
    });
  }

  function renderAlerts(data) {
    let html = "";
    data.sort((a,b) => b.level - a.level);
    data.forEach(item => {
      const barColor = item.status === "High" ? "#e74c3c" : item.status === "Medium" ? "#f39c12" : "#27ae60";
      html += `
        <div class="alert-item">
          <div class="alert-venue-name">${item.name}</div>
          <div class="crowd-bar-container">
            <div class="crowd-bar" style="width:${item.level}%; background:${barColor};"></div>
          </div>
          <span class="crowd-percentage">${item.level}% – ${item.status}</span>
          ${item.status === "High" ? '<span class="badge alert">⚠️ Near capacity</span>' : ''}
        </div>
      `;
    });
    alertsList.innerHTML = html;
    const now = new Date();
    lastUpdatedSpan.textContent = `Last updated: ${now.toLocaleTimeString()}`;
  }

  function updateAlerts() {
    const data = generateCrowdLevels();
    renderAlerts(data);
  }

  refreshBtn.addEventListener("click", updateAlerts);
  updateAlerts();
  setInterval(updateAlerts, 30000);
}