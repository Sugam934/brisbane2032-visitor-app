// js/accessibility.js
function initAccessibilityTab() {
  const stepfreeCheckbox = document.getElementById("toggle-stepfree");
  const wheelchairCheckbox = document.getElementById("toggle-wheelchair");
  const fontSizeSelect = document.getElementById("font-size");
  const applyBtn = document.getElementById("apply-accessibility");
  const statusDiv = document.getElementById("accessibility-status");

  // Load saved settings
  if (localStorage.getItem("accessibility")) {
    const settings = JSON.parse(localStorage.getItem("accessibility"));
    stepfreeCheckbox.checked = settings.stepfree || false;
    wheelchairCheckbox.checked = settings.wheelchair || false;
    fontSizeSelect.value = settings.fontSize || "default";
    applyFontSize(settings.fontSize);
  }

  applyBtn.addEventListener("click", () => {
    const settings = {
      stepfree: stepfreeCheckbox.checked,
      wheelchair: wheelchairCheckbox.checked,
      fontSize: fontSizeSelect.value
    };
    localStorage.setItem("accessibility", JSON.stringify(settings));
    applyFontSize(settings.fontSize);
    filterVenuesOnMap(settings);
    statusDiv.textContent = "✅ Settings applied! The venue list and map now reflect your choices.";
    setTimeout(() => { statusDiv.textContent = ""; }, 3000);
  });

  // Auto-apply on change (optional)
  stepfreeCheckbox.addEventListener("change", () => applyBtn.click());
  wheelchairCheckbox.addEventListener("change", () => applyBtn.click());
  fontSizeSelect.addEventListener("change", () => applyBtn.click());
}

function applyFontSize(size) {
  document.body.classList.remove("font-large", "font-xlarge");
  if (size === "large") document.body.classList.add("font-large");
  else if (size === "xlarge") document.body.classList.add("font-xlarge");
}

function filterVenuesOnMap(settings) {
  // Dispatch event so map.js can react
  const event = new CustomEvent("accessibility-changed", { detail: settings });
  document.dispatchEvent(event);
}