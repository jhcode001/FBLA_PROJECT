// The key used to save gold in the browser.
const goldKey = "PlayerGold";

// Starting gold for a new player.
const startGold = 100;

// Load the saved gold balance when the game starts.
function loadGold() {
  const savedGold = localStorage.getItem(goldKey);

  // Give new players their starting gold.
  if (savedGold === null) {
    localStorage.setItem(goldKey, startGold);
    return startGold;
  }

  const amount = Number(savedGold);

  // If the saved value is invalid, reset it to the starting amount.
  if (!Number.isSafeInteger(amount) || amount < 0) {
    localStorage.setItem(goldKey, startGold);
    return startGold;
  }

  return amount;
}

// The player's current gold balance.
let playerGold = loadGold();

// Save the current balance to local storage.
function saveGold() {
  localStorage.setItem(goldKey, playerGold);

  // Let the rest of the game know the balance changed.
  window.dispatchEvent(
    new CustomEvent("goldChanged", {
      detail: { balance: playerGold },
    }),
  );
}

// Add gold to the player's balance.
function addGold(amount) {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    console.error("Gold amount must be a positive whole number.");
    return false;
  }

  playerGold += amount;
  saveGold();

  return true;
}

// Spend gold if the player has enough.
function spendGold(amount) {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    console.error("Gold cost must be a positive whole number.");
    return false;
  }

  // Do not allow the player's balance to go below zero.
  if (playerGold < amount) {
    return false;
  }

  playerGold -= amount;
  saveGold();

  return true;
}

// Set the balance directly.
// This can be useful for testing or loading a saved game.
function setGold(amount) {
  if (!Number.isSafeInteger(amount) || amount < 0) {
    console.error("Gold balance must be a whole number of zero or more.");
    return false;
  }

  playerGold = amount;
  saveGold();

  return true;
}

// Make the gold functions available to app.js and other game files.
window.GameGold = {
  getBalance: function () {
    return playerGold;
  },

  add: addGold,
  spend: spendGold,
  setBalance: setGold,
};
