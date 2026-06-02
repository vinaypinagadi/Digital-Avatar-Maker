// Master configuration for the Avatar Bot Options
const avatarConfig = {
  top: ["antenna", "antennaCrooked", "bulb01", "glowingBulb01", "horns", "lights", "pyramid", "radar"],
  eyes: ["bulging", "dizzy", "eva", "frame1", "glow", "happy", "robocop", "round", "sensor"],
  mouth: ["bite", "diagram", "grill01", "grill02", "smile01", "smile02", "square01"],
  sides: ["antenna01", "antenna02", "cables01", "cables02", "round", "square"]
};

// State object to keep track of current selections
const state = {
  top: 0,
  eyes: 0,
  mouth: 0,
  sides: 0
};

// Base URL for the API
const API_BASE = "https://api.dicebear.com/7.x/bottts/svg";

// Update the actual image source based on current state
function renderAvatar() {
  const topVal = avatarConfig.top[state.top];
  const eyesVal = avatarConfig.eyes[state.eyes];
  const mouthVal = avatarConfig.mouth[state.mouth];
  const sidesVal = avatarConfig.sides[state.sides];

  // Construct query parameters
  const url = `${API_BASE}?top=${topVal}&eyes=${eyesVal}&mouth=${mouthVal}&sides=${sidesVal}`;
  
  document.getElementById("avatar-preview").src = url;
}

// Generate the UI controls dynamically
function buildControls() {
  const container = document.getElementById("controls-container");
  container.innerHTML = ""; // Clear existing

  Object.keys(avatarConfig).forEach(category => {
    // Create row container
    const row = document.createElement("div");
    row.className = "control-row";

    // Label
    const label = document.createElement("div");
    label.className = "control-label";
    label.innerText = category;

    // Selector Group
    const selector = document.createElement("div");
    selector.className = "selector-group";

    // Prev Button
    const prevBtn = document.createElement("button");
    prevBtn.className = "nav-btn";
    prevBtn.innerHTML = "&lt;";
    prevBtn.onclick = () => updateState(category, -1);

    // Current Option Display
    const textSpan = document.createElement("span");
    textSpan.id = `label-${category}`;
    textSpan.innerText = `${state[category] + 1} / ${avatarConfig[category].length}`;

    // Next Button
    const nextBtn = document.createElement("button");
    nextBtn.className = "nav-btn";
    nextBtn.innerHTML = "&gt;";
    nextBtn.onclick = () => updateState(category, 1);

    selector.appendChild(prevBtn);
    selector.appendChild(textSpan);
    selector.appendChild(nextBtn);

    row.appendChild(label);
    row.appendChild(selector);
    container.appendChild(row);
  });
}

// Handle cycling left/right through the arrays
function updateState(category, direction) {
  const arrayLength = avatarConfig[category].length;
  let currentIndex = state[category];

  currentIndex += direction;

  // Modulo math for continuous looping
  if (currentIndex < 0) {
    currentIndex = arrayLength - 1;
  } else if (currentIndex >= arrayLength) {
    currentIndex = 0;
  }

  state[category] = currentIndex;
  
  // Update the text label for this specific category
  document.getElementById(`label-${category}`).innerText = `${currentIndex + 1} / ${arrayLength}`;
  
  // Re-render the image
  renderAvatar();
}

// Randomize everything at once
document.getElementById("randomize-btn").addEventListener("click", () => {
  Object.keys(avatarConfig).forEach(category => {
    const randomIdx = Math.floor(Math.random() * avatarConfig[category].length);
    state[category] = randomIdx;
    
    // Update label
    document.getElementById(`label-${category}`).innerText = `${randomIdx + 1} / ${avatarConfig[category].length}`;
  });
  renderAvatar();
});

// Initialize app on load
buildControls();
renderAvatar();