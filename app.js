let curpet = null;
let HomePageBool = false;

let activeSaveSlot = null;
const saveSlotsKey = "GetAJobSaveSlots";

// Initialize pet stats
let health = 100;
let thirst = 100;
let hunger = 100;
let hygiene = 100;
let mood = 100;
let energy = 100;
let intelligence = 50;
let intelligenceDec = 0;
let goldBonus = 1;
let expBonus = 1;
let healthDec = 1;
let thirstDec = 1;
let hungerDec = 1;
let hygieneDec = 1;
let moodDec = 1;
let energyDec = 1;
let goodEventChance = 0;
let badEventChance = 0;

/* levels */
let level = 1;
let xp = 0;
let baseXP = 25;


// Tracks the cat's previous mood.
let previousCatMood = null;
let previousCatName = null;
let moodPopupTimer;

const songs = [
    "assets/audio/Just_noise.mp3",
    "assets/audio/DG.mp3"
];

let currentSong = 0;
let shuffle = false;
let music = null;

// Displays a message when the cat's mood changes.
function showMoodPopup(catMood) {
    let popup = document.getElementById("mood-popup");

    // Create the popup if it does not exist.
    if (!popup) {
        popup = document.createElement("div");
        popup.id = "mood-popup";
        document.body.appendChild(popup);
    }

    // Choose a message based on the cat's mood.
    let message = "";

    if (catMood === "happy") {
        message = `${curpet} is feeling great! Keep up the good care!`;
    } else if (catMood === "sad") {
        message = `${curpet} seems a little down. Check its needs!`;
    } else if (catMood === "angry") {
        message = `${curpet} is getting grumpy. It might need some attention!`;
    } else if (catMood === "tired") {
        message = `${curpet} is feeling sleepy. Some rest might help!`;
    }

    popup.textContent = message;

    // Show the popup.
    popup.classList.add("show");

    // Remove the popup after a few seconds.
    clearTimeout(moodPopupTimer);

    moodPopupTimer = setTimeout(() => {
        popup.classList.remove("show");
    }, 3000);
}

// Items available in the shop and their effects on the cat.
//test shop for inventory
const shopItems = [
  {
    id: "food",
    name: "Basic Food",
    price: 10,
    emoji: "🐟",
    effect: { hunger: 25 },
  },
  {
    id: "water",
    name: "Fresh Water",
    price: 8,
    emoji: "💧",
    effect: { thirst: 25 },
  },
  {
    id: "toy",
    name: "Cat Toy",
    price: 25,
    emoji: "🧸",
    effect: { mood: 20 },
  },
  {
    id: "blanket",
    name: "Soft Blanket",
    price: 35,
    emoji: "🛏️",
    effect: { energy: 15 },
  },
  {
    id: "brush",
    name: "Grooming Brush",
    price: 20,
    emoji: "🪮",
    effect: { hygiene: 25 },
  },
  {
    id: "treat",
    name: "Treat Pack",
    price: 15,
    emoji: "🦴",
    effect: { hunger: 10, mood: 10 },
  },
  {
    id: "bed",
    name: "Comfy Bed",
    price: 50,
    emoji: "🐈",
    effect: { energy: 30 },
  },
  {
    id: "scratch",
    name: "Scratch Post",
    price: 45,
    emoji: "🪵",
    effect: { mood: 30 },
  },
  {
    id: "medicine",
    name: "Medicine",
    price: 30,
    emoji: "💊",
    effect: { health: 25 },
  },
];

// The player's inventory.
let playerInventory = {};

// Save the inventory.
function saveInventory() {
    saveCurrentGame();
}

// Add an item to the inventory.
function addInventoryItem(itemId) {
  if (!shopItems.some((item) => item.id === itemId)) {
    return false;
  }

  playerInventory[itemId] = (playerInventory[itemId] || 0) + 1;

  saveInventory();
  updateInventoryDisplay();

  return true;
}

// Display the player's inventory.
function updateInventoryDisplay() {
  const inventoryGrid = document.getElementById("inventoryGrid");

  if (!inventoryGrid) return;

  let inventoryHTML = "";

  shopItems.forEach((item) => {
    const quantity = playerInventory[item.id] || 0;

    inventoryHTML += `
            <div class="inventory-item">
                <span>${item.emoji}</span>
                <p>${item.name}</p>
                <p>x${quantity}</p>

                <button
                    onclick="useInventoryItem('${item.id}')"
                    ${quantity <= 0 ? "disabled" : ""}
                >
                    Use
                </button>
            </div>
        `;
  });

  inventoryGrid.innerHTML = inventoryHTML;
}

// Use an item from the inventory on the cat.
function useInventoryItem(itemId) {
  const item = shopItems.find((item) => item.id === itemId);

  if (!item) return;

  // Check if the player owns the item.
  if (!playerInventory[itemId] || playerInventory[itemId] <= 0) {
    showGameMessage("You don't have this item!", "⚠️");
    return;
  }

  // Apply the item's effects to the cat.
  for (const stat in item.effect) {
    // Increase the stat without exceeding 100.
    if (stat === "health") {
      health = Math.min(100, health + item.effect[stat]);
    }

    if (stat === "thirst") {
      thirst = Math.min(100, thirst + item.effect[stat]);
    }

    if (stat === "hunger") {
      hunger = Math.min(100, hunger + item.effect[stat]);
    }

    if (stat === "hygiene") {
      hygiene = Math.min(100, hygiene + item.effect[stat]);
    }

    if (stat === "mood") {
      mood = Math.min(100, mood + item.effect[stat]);
    }

    if (stat === "energy") {
      energy = Math.min(100, energy + item.effect[stat]);
    }

    if (stat === "intelligence") {
      intelligence = Math.min(100, intelligence + item.effect[stat]);
    }
  }

  // Remove one item from the inventory.
  playerInventory[itemId]--;

  // Save the updated inventory.
  saveInventory();

  // Refresh the cat's stats and inventory.
  updateStats();
  updateInventoryDisplay();

  showGameMessage("Your cat enjoyed the " + item.name + "!", item.emoji);
}

// Array containing the available jobs

const jobs = [
  { name: "Dog Walker", hours: 40, salary: 12, level: 1 },
  { name: "Pet Store Assistant", hours: 60, salary: 16, level: 2 },
  { name: "Cashier", hours: 80, salary: 20, level: 3 },
  { name: "Grocery Clerk", hours: 80, salary: 22, level: 5 },
  { name: "Barista", hours: 100, salary: 26, level: 7 },
  { name: "Pizza Delivery", hours: 100, salary: 30, level: 9 },
  { name: "Valet", hours: 100, salary: 34, level: 12 },
  { name: "Delivery Driver", hours: 120, salary: 38, level: 15 },
  { name: "Lifeguard", hours: 120, salary: 44, level: 18 },
  { name: "Receptionist", hours: 120, salary: 48, level: 20 },
  { name: "Office Assistant", hours: 140, salary: 54, level: 23 },
  { name: "Garbage Collector", hours: 160, salary: 60, level: 26 },
  { name: "Pet Groomer", hours: 140, salary: 66, level: 30 },
  { name: "Veterinary Assistant", hours: 160, salary: 72, level: 35 },
  { name: "Barber", hours: 140, salary: 80, level: 40 },
  { name: "Photographer", hours: 120, salary: 90, level: 45 },
  { name: "Personal Trainer", hours: 140, salary: 100, level: 50 },
  {
    name: "Content Creator",
    hours: 180,
    salary: { min: 8, max: 200 },
    level: 60,
  },
  { name: "Pediatrician", hours: 200, salary: 160, level: 75 },
];

// Store the selected job

let currentJob = null;
let monthsWorked = 0;
let raisesReceived = 0;
let promotionsReceived = 0;
let askedForRaise = false;
let askedForPromotion = false;
let extraHours = 0;
let monthlyIncome = 0;

// Starting date
let month = 11;
let year = 2026;

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const firsthtml = `<header id="headerthing">
    <div class="left-side-nav">
        <img id="GameLogoImg"/>
    </div>
    <div class="right-side-nav"> </div>
</header>

<div id="bgthing"></div>

<div id="mainBody">
    <h1 id="title">GET A J*B <span id="deluxe">(deluxe edition)</span></h1>
    <button id="startGame" class="start-game-btn" onclick="startGame(this)">Start Game</button>
    <button id="LoadSaves" class="Load-gamesaves-btn" onclick="openLoadSaves()">Load Saves</button>
</div>

<footer id="footerthing"></footer>`;

const secondadditionaryhtml = `<div id="bgthing"></div>
<br>
<h1 id="pageTitle">Pick Your Pet</h1>

<div id="gameOptions">
    <div class="game-option">
        <h2 class="career-title">Mochi ❤️</h2>
        <div class="game-icon career-icon">
            <img src="assets/icons/tuxedoCat.png" alt="Tuxedo Cat">
        </div>
        <button class="career-button" onclick="Homepagestart('Mochi')">SELECT</button>
    </div>

    <div class="game-option">
        <h2 class="money-title">Nyan 🐈</h2>
        <div class="game-icon money-icon">
            <img src="assets/icons/calicoCat.png" alt="Calico Cat">
        </div>
        <button class="money-button" onclick="Homepagestart('Nyan')">SELECT</button>
    </div>

    <div class="game-option">
        <h2 class="life-title">Evil Cat 🗑️</h2>
        <div class="game-icon life-icon">
            <img src="assets/icons/orangeCat.png" alt="Orange Cat">
        </div>
        <button class="life-button" onclick="Homepagestart('Evil Cat')">SELECT</button>
    </div>
</div>`;

const HomePagehtml = () => ` 
    <div id="bgthing"></div>

    <section id="MainBoxxy">

        <div id="MainPartFrame" style="display: flex; justify-content: center; align-items: center; flex-direction: column;">
        <button id="HomePageButton" onclick="toggleSidePart()">☰</button>
        
        <button id="playwithcatbtn" onclick="playwithcat()"></button>

        <div id="TopRightDisplay">

            <div id="LevelDisplay">
                <div id="LevelText">
                    ⭐ Level <span id="levelAmount">${level}</span>
                </div>

                <div id="xpAmount">
                    ${xp} / ${getRequiredXP()} XP
                </div>

                <div id="xpBar">
                    <div id="xpFill"
                        style="width: ${(xp / getRequiredXP()) * 100}%">
                    </div>
                </div>
            </div>

            <div id="GoldDisplay">
                🪙 Gold: <span id="goldAmount">0</span>
            </div>

        </div>

        <!--side bar -->
        <div id="SidePartFrame" style="grid-column: 1;">
          <button id="HomePageXButton" onclick="toggleSidePart()" disabled>X</button>
          <div class="sidebar-menu">
            <button id="homeMenuButton" class="sidebar-button" onclick="goHome()">Home</button>
            <button class="sidebar-button" onclick="selectMenu(this); openInventory()">Inventory</button>
            <button class="sidebar-button" onclick="selectMenu(this); openJobs()">Jobs</button>
            <button class="sidebar-button" onclick="selectMenu(this); openShop()">Shop</button>
            <button class="sidebar-button" onclick="selectMenu(this); openSettings()">Settings</button>
          </div>
        </div>

            <h1 style="color: black; font-size: 40px; margin-bottom: 2rem;">${curpet}</h1>

            <img id="imagepet" src=${imagesetter(curpet)}
                 alt="Pet">

            <div id="StatsContainer">

            <button id="hideGuibutton" onclick="hidegui()">></button>

            <div class="dateButton">
                <p id="date">December 2026</p>
                <button id="NextMonthButton" onclick="nextMonth()">Next Month</button>
            </div>

            <div id="EvenetLog"><ol style="list-style-type: disc"> <ol></div>

                <div class="stats-layout">

    <!-- left side: intelligence -->

    <div class="stats-intelligence">
        <div class="intelligence-container">

            <div class="intelligence-bar">
                <div id="intelligenceFill"></div>
            </div>

            <p>Intelligence: <span id="intelligenceText">50</span>%</p>

        </div>
    </div>

    <!-- middle: main stats -->

    <div class="stats-left">

        <div class="stat">
            <p>Health: <span id="healthText">100</span>%</p>
            <div class="bar">
                <div class="fill" id="healthFill"></div>
            </div>
        </div>

        <div class="stat">
            <p>Thirst: <span id="thirstText">100</span>%</p>
            <div class="bar">
                <div class="fill" id="thirstFill"></div>
            </div>
        </div>

        <div class="stat">
            <p>Hunger: <span id="hungerText">100</span>%</p>
            <div class="bar">
                <div class="fill" id="hungerFill"></div>
            </div>
        </div>

        <div class="stat">
            <p>Hygiene: <span id="hygieneText">100</span>%</p>
            <div class="bar">
                <div class="fill" id="hygieneFill"></div>
            </div>
        </div>

        <div class="stat">
            <p>Mood: <span id="moodText">100</span>%</p>
            <div class="bar">
                <div class="fill" id="moodFill"></div>
            </div>
        </div>

    </div>

    <!-- right side: energy -->

    <div class="stats-right">
        <div class="energy-container">

            <div class="lightning-bolt">
                <div class="lightning-fill" id="energyFill"></div>
            </div>

            <p>Energy: <span id="energyText">100</span>%</p>

        </div>
    </div>

</div>

            </div>

            <!-- BARS END HERE -->

            <div id="JobsPopup" class="hidden">

              <div class="jobs-popup-content">

                  <button id="JobsXButton" onclick="closeJobs()">X</button>

                  <h1 class="jobs-heading">Jobs</h1>

                  <section id="job-selection" class="job-screen">

                      <div class="job-container">

                          <h2>Job Chosen</h2>

                          <div id="random-job-name">
                              No job selected
                          </div>

                          <button id="find-job" onclick="findJob()">
                              Find a Job
                          </button>

                      </div>

                  </section>

                  <section id="job-details" class="job-screen hidden">

                      <div class="job-details-container">

                          <div class="job-title">

                            <h2 id="selected-job-name">Job Name</h2>

                            <p id="selected-job-pay">$0/hr</p>

                            <p id="selected-job-hours">0 hours per week</p>

                            <p id="selected-job-monthly-pay">Monthly Pay: $0</p>

                            <p id="months-worked">Months Worked: 0</p>

                            <p id="raises-received">Raises: 0</p>

                            <p id="promotions-received">Promotions: 0</p>

                            <p id="raise-chance">Raise Chance: 0%</p>

                            <p id="promotion-chance">Promotion Chance: 0%</p>

                          </div>

                          <div class="job-actions">

                            <button id="extra-hours" onclick="workExtraHours()">Extra Hours</button>

                            <button id="request-raise" onclick="requestRaise()">Raise</button>

                            <button id="request-promotion" onclick="requestPromotion()">Promotion</button>

                            <button id="quit-job" onclick="quitJob()">Quit</button>

                          </div>

                          <p id="job-message"></p>

                      </div>

                  </section>

              </div>

          </div>

            <div id="SidePartFrame2">
              <button id="InventoryXButton" onclick="closeInventory()">X</button>
              <h2>Inventory</h2>
              
              <div class="inventory-grid" id="inventoryGrid">
              </div>
          </div>

        </div>

    </section>
`;

function updateGoldDisplay() {
  const goldAmount = document.getElementById("goldAmount");

  if (goldAmount && window.GameGold) {
    goldAmount.textContent = window.GameGold.getBalance().toFixed(2);
  }
}

function getRequiredXP() {
  if (level === 1) {
    return 50;
  }

  return 50 + level * 10;
}

/* level functions */

function addXP(amount) {
  xp += amount;

  while (xp >= getRequiredXP()) {
    xp -= getRequiredXP();
    level++;

    levelUpRewards();

    showGameMessage("Level Up! Level " + level, "⭐");
  }

  updateLevelDisplay();
  updateStats();
}

function updateLevelDisplay() {
  const requiredXP = getRequiredXP();

  document.getElementById("levelAmount").textContent = level;

  document.getElementById("xpAmount").textContent =
    xp + " / " + requiredXP + " XP";

  document.getElementById("xpFill").style.width = (xp / requiredXP) * 100 + "%";
}

/* buffs for leveling up perm */

function applyLevelBuffs() {

    if (level >= 2) {
        goldBonus *= 1.02;
        expBonus *= 1.02;
    }

    if (level >= 3) {
        hungerDec *= 0.98;
        thirstDec *= 0.98;
    }

    if (level >= 5) {
        goldBonus *= 1.05;
        healthDec *= 0.98;
        energyDec *= 0.98;
    }

    if (level >= 7) {
        hygieneDec *= 0.97;
        moodDec *= 0.97;
    }

    if (level >= 9) {
        expBonus *= 1.05;
        intelligenceDec *= 0.95;
    }

    if (level >= 12) {
        goldBonus *= 1.05;
        hungerDec *= 0.95;
        thirstDec *= 0.95;
    }

    if (level >= 15) {
        expBonus *= 1.10;
        energyDec *= 0.95;
    }

    if (level >= 18) {
        healthDec *= 0.95;
        hygieneDec *= 0.95;
    }

    if (level >= 20) {
        goldBonus *= 1.10;
        moodDec *= 0.95;
        intelligenceDec *= 0.90;
    }

    if (level >= 23) {
        hungerDec *= 0.95;
        thirstDec *= 0.95;
    }

    if (level >= 26) {
        energyDec *= 0.95;
        hygieneDec *= 0.95;
    }

    if (level >= 30) {
        goldBonus *= 1.10;
        expBonus *= 1.10;
        healthDec *= 0.95;
    }

    if (level >= 35) {
        moodDec *= 0.90;
        intelligenceDec *= 0.90;
    }

    if (level >= 40) {
        goldBonus *= 1.10;
        hungerDec *= 0.90;
        thirstDec *= 0.90;
    }

    if (level >= 45) {
        hygieneDec *= 0.90;
        energyDec *= 0.90;
    }

    if (level >= 50) {
        goldBonus *= 1.15;
        expBonus *= 1.15;
        healthDec *= 0.90;
        moodDec *= 0.90;
    }

    if (level >= 60) {
        goldBonus *= 1.15;
        expBonus *= 1.15;
        intelligenceDec *= 0.85;
    }

    if (level >= 75) {
        goldBonus *= 1.25;
        expBonus *= 1.20;
        healthDec *= 0.90;
        thirstDec *= 0.90;
        hungerDec *= 0.90;
        hygieneDec *= 0.90;
        moodDec *= 0.90;
        energyDec *= 0.90;
        intelligenceDec *= 0.90;
    }
}

/* stuff for one time rewards for leveling up */

function levelUpRewards() {

    // Every level up
    health = Math.min(100, health + 2);
    thirst = Math.min(100, thirst + 3);
    hunger = Math.min(100, hunger + 3);
    hygiene = Math.min(100, hygiene + 2);
    mood = Math.min(100, mood + 3);
    energy = Math.min(100, energy + 3);
    intelligence = Math.min(100, intelligence + 1);

    // Every 5 levels
    if (level % 5 === 0) {
        health = Math.min(100, health + 5);
        thirst = Math.min(100, thirst + 5);
        hunger = Math.min(100, hunger + 5);
        hygiene = Math.min(100, hygiene + 5);
        mood = Math.min(100, mood + 5);
        energy = Math.min(100, energy + 5);
        intelligence = Math.min(100, intelligence + 2);
        xp += 10;
    }

    // Every 10 levels
    if (level % 10 === 0) {
        health = Math.min(100, health + 10);
        thirst = Math.min(100, thirst + 10);
        hunger = Math.min(100, hunger + 10);
        hygiene = Math.min(100, hygiene + 10);
        mood = Math.min(100, mood + 10);
        energy = Math.min(100, energy + 10);
        intelligence = Math.min(100, intelligence + 3);
        xp += 25;
    }

    // Special milestone rewards
    if (level === 25) {
        intelligence = Math.min(100, intelligence + 5);
        xp += 50;
    }

    if (level === 50) {
        intelligence = Math.min(100, intelligence + 10);
        xp += 100;
    }

    if (level === 75) {
        health = 100;
        thirst = 100;
        hunger = 100;
        hygiene = 100;
        mood = 100;
        energy = 100;
        intelligence = 100;
        xp += 150;
    }
}

/* end of level functions */

function bg() {
  const bg = document.getElementById("bgthing");

  bg.style.cssText = `
        background: black;
        width: 100%;
        height: 100dvh;
        position: fixed;
        inset: 0;
        z-index: 100;
        opacity: 0;
    `;

  return bg.animate(
    [
      { opacity: 0 },
      { opacity: 0.2 },
      { opacity: 0.4 },
      { opacity: 0.6 },
      { opacity: 0.8 },
      { opacity: 1 },
    ],
    {
      duration: 1000,
      iterations: 1,
      easing: "ease-in-out",
      fill: "forwards",
    },
  ).finished;
}

function bg2() {
  const newBg = document.getElementById("bgthing");

  return newBg.animate(
    [
      { opacity: 1 },
      { opacity: 0.8 },
      { opacity: 0.6 },
      { opacity: 0.4 },
      { opacity: 0.2 },
      { opacity: 0 },
    ],
    {
      duration: 2000,
      iterations: 1,
      easing: "ease-in-out",
      fill: "forwards",
    },
  ).finished;
}

async function startup() {
  document.body.innerHTML = secondadditionaryhtml;

  await bg2();
}

async function startGame(event) {
  console.log(event);
  event.disabled = true;

  await bg();

  setTimeout(() => {
    startup();
  }, 1000);
}

function HomePageSkip() {
    document.body.innerHTML = firsthtml;
}

function imagesetter(petname) {
  if (petname) {
    if (petname == "Nyan") {
      return "assets/icons/calicoCat.png";
    } else if (petname == "Mochi") {
      return "assets/icons/tuxedoCat.png";
    } else if (petname == "Evil Cat") {
      return "assets/icons/orangeCat.png";
    } else {
      return "assets/images/nick.jpeg";
    }
  }
}

//change cat based on mood
function updateCatAppearance() {
    const petImage = document.getElementById("imagepet");

    if (!petImage || !curpet) return;

    let catType = "";

    if (curpet === "Mochi") {
        catType = "Tuxedo";
    } else if (curpet === "Nyan") {
        catType = "Calico";
    } else if (curpet === "Evil Cat") {
        catType = "Ginger";
    }

    let catMood = "happy";

    if (health <= 30 || hunger <= 20 || thirst <= 20) {
        catMood = "sad";
    } else if (energy <= 20) {
        catMood = "tired";
    } else if (hygiene <= 20 || mood <= 25) {
        catMood = "angry";
    } else if (mood <= 50) {
        catMood = "sad";
    } else if (mood < 75) {
        catMood = "tired";
    }

    const newImage = `assets/icons/${catMood}${catType}.png`;

    if (petImage.getAttribute("src") !== newImage) {
        petImage.style.opacity = "0";

        setTimeout(() => {
            petImage.src = newImage;
            petImage.alt = `${catType} cat - ${catMood}`;
            petImage.style.opacity = "1";
        }, 350);
    }

    if (previousCatName === curpet && previousCatMood !== catMood) {
        showMoodPopup(catMood);
    }

    previousCatName = curpet;
    previousCatMood = catMood;
}


async function Homepagestart(petname) {

    const slot = chooseSaveSlot();

    if (slot === null) return;

    const buttons = document.body.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    resetGameState();

    activeSaveSlot = slot;
    curpet = petname;

    setupMusicElement();
    loadSong();

    await bg();

    document.body.innerHTML = HomePagehtml();

    HomePageBool = true;

    updateStats();
    updateJobScreen();
    updateGoldDisplay();
    updateInventoryDisplay();
    updateLevelDisplay();

    saveCurrentGame();

    await bg2();
}

function playwithcat(){
  let kitty = document.getElementById("imagepet")
  const sound = new Audio('assets/audio/meow.mp3');
  sound.play();
  
  kitty.animate(
    [
      { transform: 'translateY(0)' },
      { transform: 'translateY(-20px)', offset: 0.5 },
      { transform: 'translateY(0)' }
    ],
    {
      duration: 300,
      easing: 'ease-out',
      composite: 'add' // Stacks active animations together
    }
  )
}

function hidegui(){
  let button = document.getElementById("hideGuibutton");
  let thing = document.getElementById("StatsContainer");
  let thing2 = document.getElementById("EvenetLog");

  button.classList.toggle('closedver');
  thing.classList.toggle('hideobject');
  thing2.classList.toggle('invisobject');
  
}

function textlog(arg, arg2){
  let thing = document.getElementById("EvenetLog");
  let obj = document.createElement("li");

  obj.innerHTML = `${document.getElementById("date").textContent} • ` + arg;

  if (arg2){
    if(arg2 == "gren"){
      obj.style.color = "green";
    }else{
      obj.style.color = "red";
    }
    }

  thing.appendChild(obj);
  obj.scrollIntoView();


}


// The following code makes the hambuger menu work once it is given items
function toggleMenu() {
  var menu = document.getElementById("menuItems");
  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}

// Select a menu item in the sidebar

function selectMenu(button) {
  document.querySelectorAll(".sidebar-button").forEach((btn) => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
}

// Go to the home button function

function goHome() {
    saveCurrentGame();

    stopMusic();

    activeSaveSlot = null;
    HomePageBool = false;
    curpet = null;

    document.body.innerHTML = firsthtml;
}

function toggleSidePart() {
  let sidepart = document.getElementById("SidePartFrame");
  let button = document.getElementById("HomePageButton");
  let button2 = document.getElementById("HomePageXButton");

  if (sidepart.style.opacity == 1) {
    button2.disabled = true;

    sidepart.animate([{ transform: "translateX(-12.2rem)" }], {
      duration: 500,
      easing: "ease-out",
      fill: "forwards",
    });
    setTimeout(() => {
      sidepart.style.opacity = 0;
      button.disabled = false;
      button.style.visibility = "visible";
    }, 500);
  } else {
    button.disabled = true;
    sidepart.style.opacity = 1;
    button.style.visibility = "hidden";

    sidepart.animate([{ transform: "translateX(12.2rem)" }], {
      duration: 500,
      easing: "ease-out",
      fill: "forwards",
    });

    setTimeout(() => {
      button2.disabled = false;
    }, 500);
  }
}

/* function closeAllMenus() {
    document.getElementById("SidePartFrame2")?.classList.remove("open");
    document.getElementById("JobsPopup")?.classList.add("hidden");
    document.getElementById("shopPopout")?.remove();
} */

function closeAllMenus() {
  document.getElementById("SidePartFrame2")?.classList.remove("open");
  document.getElementById("JobsPopup")?.classList.add("hidden");
  document.getElementById("shopPopout")?.remove();
  document.getElementById("settingsPopout")?.remove();
}

function openInventory() {
  closeAllMenus();

  const inventory = document.getElementById("SidePartFrame2");

  inventory.classList.add("open");

  updateInventoryDisplay();
}

function closeInventory() {
  document.getElementById("SidePartFrame2").classList.remove("open");
}

/* this is the saving system for the game where it loads the saves on a screen */

function getSaveSlots() {
    const savedData = localStorage.getItem(saveSlotsKey);

    if (!savedData) {
        return [null, null, null];
    }

    try {
        const slots = JSON.parse(savedData);

        if (Array.isArray(slots)) {
            return [
                slots[0] ?? null,
                slots[1] ?? null,
                slots[2] ?? null
            ];
        }
    } catch (error) {
        console.error("Could not load saves:", error);
    }

    return [null, null, null];
}

/* this function is the function where you can save your save slot */

function chooseSaveSlot() {
    const slots = getSaveSlots();

    const emptySlot = slots.findIndex(save => save === null);

    if (emptySlot !== -1) {
        return emptySlot;
    }

    const choice = prompt(
        "All save slots are full.\n" +
        "Choose a save to replace:\n\n" +
        slots.map((save, index) =>
            `${index + 1}: ${save.curpet} - Level ${save.level}`
        ).join("\n")
    );

    if (choice === null) return null;

    const slot = Number(choice) - 1;

    if (!Number.isInteger(slot) || slot < 0 || slot > 2) {
        alert("Invalid save slot!");
        return null;
    }

    if (!confirm("Replace Save " + (slot + 1) + "?")) {
        return null;
    }

    return slot;
}

/* to save everything */

function saveCurrentGame() {
    if (activeSaveSlot === null || !curpet || health <= 0) {
        return;
    }

    const slots = getSaveSlots();

    slots[activeSaveSlot] = {
        curpet: curpet,

        health: health,
        thirst: thirst,
        hunger: hunger,
        hygiene: hygiene,
        mood: mood,
        energy: energy,
        intelligence: intelligence,

        level: level,
        xp: xp,

        gold: window.GameGold.getBalance(),

        month: month,
        year: year,

        playerInventory: playerInventory,

        currentJob: currentJob,
        monthsWorked: monthsWorked,
        raisesReceived: raisesReceived,
        promotionsReceived: promotionsReceived,
        askedForRaise: askedForRaise,
        askedForPromotion: askedForPromotion,
        extraHours: extraHours,
        monthlyIncome: monthlyIncome,

        goldBonus: goldBonus,
        expBonus: expBonus,

        savedAt: Date.now()
    };

    localStorage.setItem(
        saveSlotsKey,
        JSON.stringify(slots)
    );
}

/* this is to manual save the game */

function manualSave() {
    if (activeSaveSlot === null || health <= 0) return;

    saveCurrentGame();

    showGameMessage(
        "Game saved successfully!",
        "💾"
    );
}

/* this is to create the loaded saves when you click on a save slot */

function openLoadSaves() {
    const slots = getSaveSlots();

    document.body.innerHTML = `
        <div id="SavePage">

            <h1>LOAD SAVES</h1>

            <div id="SaveSlots">

                ${slots.map((save, index) => `
                    <div class="save-card">

                        <h2>Save ${index + 1}</h2>

                        ${save ? `
                            <img src="${imagesetter(save.curpet)}"
                                 alt="Saved Cat">

                            <h2>${save.curpet}</h2>

                            <p>⭐ Level ${save.level}</p>
                            <p>🪙 Gold: ${save.gold}</p>
                            <p>❤️ Health: ${Math.round(save.health)}%</p>

                            <p>${months[save.month]} ${save.year}</p>

                            <button onclick="loadGameSave(${index})">
                                Load Game
                            </button>

                            <button onclick="deleteSaveSlot(${index})">
                                Delete
                            </button>
                        ` : `
                            <div class="empty-save">💾</div>

                            <h2>Empty Slot</h2>

                            <p>No saved game</p>

                            <button disabled>
                                Load Game
                            </button>
                        `}

                    </div>
                `).join("")}

            </div>

            <button id="SaveBackButton" onclick="HomePageSkip()">
                Back
            </button>

        </div>
    `;
}

/* this loads everything so the money the pet info the level ect */

function loadGameSave(slot) {
    const slots = getSaveSlots();
    const game = slots[slot];

    if (!game || game.health <= 0) return;

    activeSaveSlot = slot;

    curpet = game.curpet;

    health = game.health;
    thirst = game.thirst;
    hunger = game.hunger;
    hygiene = game.hygiene;
    mood = game.mood;
    energy = game.energy;
    intelligence = game.intelligence;

    level = game.level;
    xp = game.xp;

    month = game.month;
    year = game.year;

    playerInventory = game.playerInventory || {};

    currentJob = game.currentJob;
    monthsWorked = game.monthsWorked;
    raisesReceived = game.raisesReceived;
    promotionsReceived = game.promotionsReceived;
    askedForRaise = game.askedForRaise;
    askedForPromotion = game.askedForPromotion;
    extraHours = game.extraHours;
    monthlyIncome = game.monthlyIncome || 0;

    goldBonus = game.goldBonus ?? 1;
    expBonus = game.expBonus ?? 1;

    previousCatMood = null;
    previousCatName = null;

    window.GameGold.setBalance(game.gold ?? 0);

    HomePageBool = true;

    document.body.innerHTML = HomePagehtml();

    document.getElementById("date").textContent =
        months[month] + " " + year;

    updateStats();
    updateJobScreen();
    updateGoldDisplay();
    updateInventoryDisplay();
    updateLevelDisplay();

    setupMusicElement();
    loadSong();
}

/* this is to delete the active save slot */

function removeActiveSave() {
    if (activeSaveSlot === null) return;

    const slots = getSaveSlots();

    slots[activeSaveSlot] = null;

    localStorage.setItem(
        saveSlotsKey,
        JSON.stringify(slots)
    );

    activeSaveSlot = null;
}

/* this is to delete the save slots that are on the home screen */

function deleteSaveSlot(slot) {
    if (!confirm("Are you sure you want to delete this save?")) {
        return;
    }

    const slots = getSaveSlots();

    slots[slot] = null;

    localStorage.setItem(
        saveSlotsKey,
        JSON.stringify(slots)
    );

    openLoadSaves();
}

/* this is just for the delete save button */

function deleteSave() {
    if (!confirm("Are you sure you want to delete your current save?")) {
        return;
    }

    removeActiveSave();

    stopMusic();

    HomePageBool = false;
    curpet = null;

    document.body.innerHTML = firsthtml;
}

/* this function deletes everything */

function resetGameState() {
    curpet = null;

    health = 100;
    thirst = 100;
    hunger = 100;
    hygiene = 100;
    mood = 100;
    energy = 100;
    intelligence = 50;

    intelligenceDec = 0;

    goldBonus = 1;
    expBonus = 1;

    healthDec = 1;
    thirstDec = 1;
    hungerDec = 1;
    hygieneDec = 1;
    moodDec = 1;
    energyDec = 1;

    goodEventChance = 0;
    badEventChance = 0;

    level = 1;
    xp = 0;

    month = 11;
    year = 2026;

    currentJob = null;
    monthsWorked = 0;
    raisesReceived = 0;
    promotionsReceived = 0;
    askedForRaise = false;
    askedForPromotion = false;
    extraHours = 0;
    monthlyIncome = 0;

    playerInventory = {};

    previousCatMood = null;
    previousCatName = null;

    window.GameGold.setBalance(0);
}

function addShopStyles() {
    if (document.getElementById("shopStyles")) return;

    const style = document.createElement("style");
    style.id = "shopStyles";

    style.textContent = `
        #shopPopout {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);

            width: 550px;
            max-width: 90vw;
            max-height: 80vh;

            z-index: 1000;
            background: white;
            padding: 20px;
            overflow-y: auto;
            border-radius: 12px;
            box-sizing: border-box;
        }

        #shopHeader {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        #shopHeader button {
            cursor: pointer;
            padding: 5px 12px;
        }

        #shopGoldBalance {
            font-size: 22px;
            margin: 15px 0;
        }

        #shopItems {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
        }

        .shop-item {
            background: #e6edf0;
            border: 2px solid #344b57;
            border-radius: 10px;
            padding: 15px;
            text-align: center;
        }

        .shop-item button {
            width: 100%;
            padding: 8px;
            margin-top: 10px;
            background: #b8d1dc;
            border: 2px solid #344b57;
            border-radius: 5px;
            cursor: pointer;
        }

        .shop-item button:hover {
            background: #ff9633;
        }
    `;

    document.head.appendChild(style);
}

// Open the Shop
function openShop() {
  closeAllMenus();

  const shopHost = document.getElementById("SidePartFrame2");

  if (!shopHost) return;

  if (!window.GameGold) {
    console.error("Gold system was not loaded. Check your script tags.");
    return;
  }

  addShopStyles();

  // Make sure the inventory is closed
  shopHost.classList.remove("open");

  // Don't create a second Shop if one is already open
  if (document.getElementById("shopPopout")) return;

  const shop = document.createElement("section");
  shop.id = "shopPopout";

  let shopHTML = `
        <div id="shopHeader">
            <h2>Shop</h2>
            <button onclick="closeShop()">X</button>
        </div>

        <p id="shopGoldBalance">Gold: ${window.GameGold.getBalance()}</p>

        <div id="shopItems">
    `;

  shopItems.forEach((item, index) => {
    shopHTML += `
            <div class="shop-item">
                <h3>${item.emoji} ${item.name}</h3>
                <p>${item.price} Gold</p>
                <button onclick="buyShopItem(${index})">Buy</button>
            </div>
        `;
  });

  shopHTML += `</div>`;

  shop.innerHTML = shopHTML;

  // Add Shop directly to the page instead of Inventory
  document.body.appendChild(shop);
}

// Close the Shop
function closeShop() {
  const shop = document.getElementById("shopPopout");

  if (shop) {
    shop.remove();
  }
}

//add the settings popup
function addSettingsStyles() {
  if (document.getElementById("settingsStyles")) return;

  const style = document.createElement("style");
  style.id = "settingsStyles";

  style.textContent = `
        #settingsPopout {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);

            width: 450px;
            max-width: 90vw;
            max-height: 80vh;

            z-index: 1000;
            background: white;
            padding: 20px;
            overflow-y: auto;
            border-radius: 12px;
            box-sizing: border-box;
            text-align: center;
        }

        #settingsHeader {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        #settingsButtons {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
            margin-top: 20px;
        }

        .settings-button {
            padding: 20px 10px;
            border: 2px solid #344b57;
            border-radius: 10px;
            cursor: pointer;
            font-size: 16px;
            background: #e6edf0;
        }

        .settings-button:hover {
            background: #cbdce3;
        }

        #statsDisplay {
            margin-top: 15px;
            text-align: left;
        }
    `;

  document.head.appendChild(style);
}
// Open the Settings popup.
function openSettings() {
  closeAllMenus();

  addSettingsStyles();

  const settings = document.createElement("section");
  settings.id = "settingsPopout";

  settings.innerHTML = `
        <div id="settingsHeader">
            <h2>Settings ⚙️</h2>
            <button onclick="closeSettings()">X</button>
        </div>

        <div id="settingsButtons">

            <button class="settings-button" onclick="manualSave()">
                💾<br>Manual Save
            </button>

            <button class="settings-button" onclick="deleteSave()">
                🗑️<br>Delete Save
            </button>

            <button class="settings-button" onclick="openAudioSettings()">
              🔊<br>Audio
            </button>

            <button class="settings-button" onclick="openStatsSettings()">
                📊<br>Stats
            </button>
        </div>

        <div id="statsDisplay"></div>
    `;

  document.body.appendChild(settings);
}

// Close Settings.
function closeSettings() {
  document.getElementById("settingsPopout")?.remove();
}

// Audio settings placeholder.

// OPEN AUDIO SETTINGS
function openAudioSettings() {
  
    const display = document.getElementById("statsDisplay");

    display.innerHTML = `
        <div class="player">

            <h3>Audio Settings 🔊</h3>

            <p id="songName"></p>

            <button onclick="togglePlay()" id="playButton">
                ▶ Play
            </button>

            <button onclick="nextSong()">
                ⏭ Next
            </button>

            <button onclick="toggleShuffle()" id="shuffleButton">
                🔀 Shuffle: OFF
            </button>

            <button onclick="toggleMute()" id="muteButton">
                🔊 Mute
            </button>

            <br>
            <a href="https://on.soundcloud.com/aOEsnTy2FN66Xqnwh6" target="_blank" rel="noopener noreferrer">
            Listen to GETA*JOB on SoundCloud
            </a>


        </div>
    `;

    setupMusicSettings();
}


// SETUP MUSIC SETTINGS
function setupMusicElement() {

    // Create the audio element if it doesn't exist
    if (!music) {
        music = document.createElement("audio");

        // Put it in the head so body.innerHTML won't delete it
        document.head.appendChild(music);

        music.volume = 0.1;

        // Automatically play the next song
        music.addEventListener("ended", function() {
            nextSong();
        });
    }
}


// LOAD SONG
function loadSong() {
    setupMusicElement();

    music.src = songs[currentSong];
    music.load();

    music.play()
        .then(() => {
            console.log("Music is playing!");
        })
        .catch((error) => {
            console.log("Music could not play:", error);
        });
}


// PLAY / PAUSE
function togglePlay() {

    setupMusicElement();

    if (music.paused) {

        if (!music.src) {
            loadSong();
        } else {
            music.play();
        }

    } else {
        music.pause();
    }

    const button = document.getElementById("playButton");

    if (button) {
        button.textContent = music.paused ? "▶ Play" : "⏸ Pause";
    }
}


// NEXT SONG
function nextSong() {

    if (shuffle && songs.length > 1) {

        let next;

        do {
            next = Math.floor(Math.random() * songs.length);
        } while (next === currentSong);

        currentSong = next;

    } else {
        currentSong = (currentSong + 1) % songs.length;
    }

    loadSong();
}


// SHUFFLE
function toggleShuffle() {

    shuffle = !shuffle;

    const button = document.getElementById("shuffleButton");

    if (button) {
        button.textContent =
            "🔀 Shuffle: " + (shuffle ? "ON" : "OFF");
    }
}


// MUTE
function toggleMute() {

    setupMusicElement();

    music.muted = !music.muted;

    const button = document.getElementById("muteButton");

    if (button) {
        button.textContent =
            music.muted ? "🔇 Unmute" : "🔊 Mute";
    }
}

function stopMusic() {
    if (music) {
        music.pause();
        music.currentTime = 0;
    }
}

// Stats settings placeholder.
function openStatsSettings() {

    const display = document.getElementById("statsDisplay");

    display.innerHTML = `
        <h3>Player Statistics 📊</h3>
        <p>Player statistics coming soon! (Update 6)</p>
        <!-- stats add here. -->
    `;
}


// Buy an item and add it to the inventory.
function buyShopItem(index) {
  const item = shopItems[index];

  if (!item || !window.GameGold) return;

  // Check and spend the player's gold.
  if (window.GameGold.spend(item.price)) {
    // Add the purchased item to the inventory.
    addInventoryItem(item.id);

    // Refresh the gold displays.
    updateShopGoldDisplay();
    updateGoldDisplay();

    showGameMessage("You bought " + item.name + "!", item.emoji);
  } else {
    showGameMessage("Not enough gold!", "💰");
  }
}
//test for game popup message
let gameMessageTimeout;

function showGameMessage(message, emoji = "✨") {
  let popup = document.getElementById("gameMessage");

  // Create the popup if it does not exist yet.
  if (!popup) {
    popup = document.createElement("div");
    popup.id = "gameMessage";

    const icon = document.createElement("span");
    icon.className = "game-message-emoji";

    const text = document.createElement("span");
    text.className = "game-message-text";

    popup.appendChild(icon);
    popup.appendChild(text);
    document.body.appendChild(popup);
  }

  // Update the popup message.
  popup.querySelector(".game-message-emoji").textContent = emoji;
  popup.querySelector(".game-message-text").textContent = message;

  // Restart the animation.
  popup.classList.remove("show");
  void popup.offsetWidth;
  popup.classList.add("show");

  // Hide the popup after a short delay.
  clearTimeout(gameMessageTimeout);

  gameMessageTimeout = setTimeout(() => {
    popup.classList.remove("show");
  }, 2200);
}

// Refresh the displayed Gold balance
function updateShopGoldDisplay() {
  const goldDisplay = document.getElementById("shopGoldBalance");

  if (goldDisplay && window.GameGold) {
    goldDisplay.textContent = "Gold: " + window.GameGold.getBalance();
  }
}

// Update the Shop whenever the Gold balance changes
window.addEventListener("goldChanged", updateShopGoldDisplay);
window.addEventListener("goldChanged", updateGoldDisplay);

/* start of job functions */
// Open jobs popup

function openJobs() {
  closeAllMenus();

  document.getElementById("JobsPopup").classList.remove("hidden");

  updateJobScreen();
}

// Close jobs popup

function closeJobs() {
  document.getElementById("JobsPopup");
  document.getElementById("JobsPopup").classList.add("hidden");
}

// Randomly select a job

function findJob() {
    if (currentJob !== null) {
        return;
    }

    // Only include jobs the player has unlocked
    const availableJobs = jobs.filter(job => level >= job.level);

    // Make sure there are available jobs
    if (availableJobs.length === 0) {
        showGameMessage("No jobs available!", "🔒");
        return;
    }

    // Randomly select an unlocked job
    const randomIndex = Math.floor(Math.random() * availableJobs.length);

    currentJob = { ...availableJobs[randomIndex] };

    // Random salary for Content Creator
    if (typeof currentJob.salary === "object") {
        const min = currentJob.salary.min;
        const max = currentJob.salary.max;

        currentJob.salary = Math.floor(Math.random() * (max - min + 1)) + min;
    }

    monthsWorked = 0;
    raisesReceived = 0;
    promotionsReceived = 0;
    extraHours = 0;
    askedForRaise = false;
    askedForPromotion = false;

    document.getElementById("job-message").textContent = "";

    updateJobScreen();
}

// Quit current job

function quitJob() {
  currentJob = null;

  monthsWorked = 0;
  raisesReceived = 0;
  promotionsReceived = 0;
  extraHours = 0;
  askedForRaise = false;
  askedForPromotion = false;

  document.getElementById("job-message").textContent = "";

  updateJobScreen();
}

// Calculate raise chance based on months worked /* start of raise functions */

function getRaiseBaseChance() {
  if (monthsWorked <= 2) {
    return 0;
  } else if (monthsWorked === 3) {
    return 5;
  } else if (monthsWorked === 4) {
    return 8;
  } else if (monthsWorked === 5) {
    return 12;
  } else if (monthsWorked === 6) {
    return 18;
  } else if (monthsWorked === 7) {
    return 20;
  } else if (monthsWorked === 8) {
    return 23;
  } else if (monthsWorked === 9) {
    return 27;
  } else if (monthsWorked === 10) {
    return 30;
  } else if (monthsWorked === 11) {
    return 33;
  } else if (monthsWorked === 12) {
    return 40;
  } else if (monthsWorked <= 18) {
    return 35 + (monthsWorked - 13) * (10 / 5);
  } else if (monthsWorked <= 24) {
    return 46 + (monthsWorked - 19) * (10 / 5);
  } else if (monthsWorked <= 36) {
    return 57 + (monthsWorked - 25) * (10 / 11);
  } else if (monthsWorked <= 48) {
    return 68 + (monthsWorked - 37) * (10 / 11);
  } else {
    return Math.min(90, 79 + (monthsWorked - 49));
  }
}

// Calculate multiplier based on previous raises

function getRaiseMultiplier() {
  const multipliers = [100, 90, 80, 70, 60, 50, 40, 35, 25];

  return multipliers[Math.min(raisesReceived, 8)] / 100;
}

// Calculate final raise chance

function getRaiseChance() {
  return getRaiseBaseChance() * getRaiseMultiplier();
}

function requestRaise() {
  const message = document.getElementById("job-message");

  if (currentJob === null) {
    message.textContent = "You do not have a job!";
    return;
  }

  if (askedForRaise) {
    message.textContent = "You already requested a raise this month!";
    return;
  }

  askedForRaise = true;

  let chance = getRaiseChance();
  let roll = Math.random() * 100;

  if (roll < chance) {
    // Random raise between 2% and 8%

    let raiseAmount = Math.floor(Math.random() * 7) + 2;

    currentJob.salary *= 1 + raiseAmount / 100;

    currentJob.salary = Number(currentJob.salary.toFixed(2));

    raisesReceived++;

    message.textContent = "Your raise was approved! +" + raiseAmount + "% pay!";
  } else {
    message.textContent = "Your raise was denied. Try again next month.";
  }

  updateJobScreen();
}

/* end of raise functions */
/* start of promotion functions */

// Calculate promotion chance based on months worked

function getPromotionBaseChance() {
  if (monthsWorked <= 5) {
    return 0;
  } else if (monthsWorked <= 11) {
    return monthsWorked - 5;
  } else if (monthsWorked <= 18) {
    return 8;
  } else if (monthsWorked <= 24) {
    return 10;
  } else if (monthsWorked <= 36) {
    return 12;
  } else if (monthsWorked <= 48) {
    return 15;
  } else if (monthsWorked <= 60) {
    return 18;
  } else if (monthsWorked <= 120) {
    return 22;
  } else {
    return 25;
  }
}

// Calculate multiplier based on previous promotions

function getPromotionMultiplier() {
  const multipliers = [100, 75, 60, 50, 40, 30, 20];

  return multipliers[Math.min(promotionsReceived, 6)] / 100;
}

// Calculate final promotion chance

function getPromotionChance() {
  return getPromotionBaseChance() * getPromotionMultiplier();
}

// Calculate promotion pay increase

function getPromotionAmount() {
  const amounts = [15, 18, 20, 22, 25];

  return amounts[Math.min(promotionsReceived, 4)];
}

function requestPromotion() {
  const message = document.getElementById("job-message");

  if (currentJob === null) {
    message.textContent = "You do not have a job!";
    return;
  }

  if (askedForPromotion) {
    message.textContent = "You already requested a promotion this month!";
    return;
  }

  askedForPromotion = true;

  let chance = getPromotionChance();
  let roll = Math.random() * 100;

  if (roll < chance) {
    let promotionAmount = getPromotionAmount();

    currentJob.salary *= 1 + promotionAmount / 100;

    currentJob.salary = Number(currentJob.salary.toFixed(2));

    promotionsReceived++;

    message.textContent = "You got promoted! +" + promotionAmount + "% pay!";
  } else {
    message.textContent = "Your promotion was denied. Try again next month.";
  }

  updateJobScreen();
}

/* end of promotion functions */

// extra hours function

function workExtraHours() {
  const message = document.getElementById("job-message");

  if (currentJob === null) {
    message.textContent = "You do not have a job!";
    return;
  }

  if (extraHours >= 10) {
    message.textContent = "You have reached your extra hours limit!";
    return;
  }

  extraHours += 5;

  message.textContent = "Added 5 extra working hours for this month!";

  updateJobScreen();
}

//calculate monthly income

function calculateMonthlyIncome() {
  if (currentJob === null) {
    return 0;
  }

  let normalPay = currentJob.salary;

  let hourlyPay = currentJob.salary / currentJob.hours;

  let overtimePay = hourlyPay * 1.5 * extraHours;

  return Number(((normalPay + overtimePay) * goldBonus).toFixed(2));
}

function updateJobMonth() {
  // Only pay the player if they have a job.
  if (currentJob !== null) {
    // Calculate paycheck and round it to a whole number.
    monthlyIncome = Math.round(calculateMonthlyIncome());

    // Award the gold.
    if (monthlyIncome > 0 && window.GameGold) {
      window.GameGold.add(monthlyIncome);
    }

    updateGoldDisplay();

    monthsWorked++;

    console.log("Monthly Paycheck: $" + monthlyIncome);
    console.log("Total Gold: " + window.GameGold?.getBalance());
    console.log("Months worked: " + monthsWorked);
  }

  // Reset monthly limits.
  askedForRaise = false;
  askedForPromotion = false;
  extraHours = 0;

  document.getElementById("job-message").textContent = "";

  updateJobScreen();
}

/* end of job functions */

// good event function

function goodEvent() {
  let event = Math.floor(Math.random() * 6);

  if (event === 0) {
    mood = Math.min(100, mood + 10);
    textlog(`your cat found a new toy!`, "gren");
  }
  if (event === 1) {
    hunger = Math.min(100, hunger + 15);
    textlog(`your cat found some food!`, "gren");
  }

  if (event === 2) {
    hygiene = Math.min(100, hygiene + 15);
    textlog(`your cat cleaned itself!`, "gren");
  }

  if (event === 3) {
    intelligence = Math.min(100, intelligence + 2);
    textlog(`your cat learned a new trick!`, "gren");
  }

  if (event === 4) {
    energy = Math.min(100, energy + 10);
    textlog(`your cat had a great nap!`, "gren");
  }

  if (event === 5) {
    thirst = Math.min(100, thirst + 10);
    textlog(`your cat found some water!`, "gren");
  }
}


// bad event function

function badEvent() {
  let event = Math.floor(Math.random() * 6);

  if (event === 0) {
    mood = Math.max(0, mood - 10);
    textlog(`your cat lost it's favorite toy!`, "ren");
  }
  if (event === 1) {
    thirst = Math.max(0, thirst - 10);
    textlog(`your cat spilt it's water!`, "ren");
  }
  if (event === 2) {
    hygiene = Math.max(0, hygiene - 20);
    textlog(`your cat rolled around in the dirt!`, "ren");
  }
  if (event === 3) {
    health = Math.max(0, health - 5);
    intelligence = Math.max(0, intelligence - 1);
    textlog(`your cat ate something bad!`, "ren");
  }
  if (event === 4) {
    energy = Math.max(0, energy - 15);
  textlog(`your cat had a bad nap!`, "ren");
  }
  if (event === 5) {
    hunger = Math.max(0, hunger - 10);
    textlog(`your cat knocked over its food!`, "ren");
  }
}


// random event function

function randomEvent() {
  if (intelligence === 100) {
    goodEventChance = 40;
    badEventChance = 1;
  } else if (intelligence >= 90) {
    goodEventChance = 35;
    badEventChance = 3;
  } else if (intelligence >= 80) {
    goodEventChance = 30;
    badEventChance = 5;
  } else if (intelligence >= 70) {
    goodEventChance = 25;
    badEventChance = 8;
  } else if (intelligence >= 60) {
    goodEventChance = 20;
    badEventChance = 10;
  } else if (intelligence >= 50) {
    goodEventChance = 15;
    badEventChance = 15;
  } else if (intelligence >= 40) {
    goodEventChance = 12;
    badEventChance = 20;
  } else if (intelligence >= 30) {
    goodEventChance = 9;
    badEventChance = 25;
  } else if (intelligence >= 20) {
    goodEventChance = 6;
    badEventChance = 30;
  } else if (intelligence >= 10) {
    goodEventChance = 3;
    badEventChance = 35;
  } else {
    goodEventChance = 1;
    badEventChance = 40;
  }

  let roll = Math.random() * 100;

  if (roll < goodEventChance) {
    goodEvent();
  } else if (roll < goodEventChance + badEventChance) {
    badEvent();
  } else {
    console.log("No event happened.");
  }
}

// Bar JS

function updateStats() {
  // Health
  document.getElementById("healthFill").style.width = health + "%";
  document.getElementById("healthText").textContent = health.toFixed(0);

  // Thirst
  document.getElementById("thirstFill").style.width = thirst + "%";
  document.getElementById("thirstText").textContent = thirst.toFixed(0);

  // Hunger
  document.getElementById("hungerFill").style.width = hunger + "%";
  document.getElementById("hungerText").textContent = hunger.toFixed(0);

  // Hygiene
  document.getElementById("hygieneFill").style.width = hygiene + "%";
  document.getElementById("hygieneText").textContent = hygiene.toFixed(0);

  // Mood
  document.getElementById("moodFill").style.width = mood + "%";
  document.getElementById("moodText").textContent = mood.toFixed(0);

  // Energy lightning bolt
  document.getElementById("energyFill").style.height = energy + "%";
  document.getElementById("energyText").textContent = energy.toFixed(0);

  // Intelligence
  document.getElementById("intelligenceFill").style.height = intelligence + "%";
  document.getElementById("intelligenceText").textContent =
    intelligence.toFixed(0);

  // Update the cat's mood and appearance.
  updateCatAppearance();
}

// Update job information

function updateJobScreen() {
  const jobSelection = document.getElementById("job-selection");
  const jobDetails = document.getElementById("job-details");

  if (currentJob === null) {
    document.getElementById("random-job-name").textContent = "No job selected";

    jobDetails.classList.add("hidden");
    jobSelection.classList.remove("hidden");
  } else {
    document.getElementById("random-job-name").textContent = currentJob.name;
    document.getElementById("selected-job-name").textContent = currentJob.name;
    document.getElementById("selected-job-hours").textContent =
      currentJob.hours + extraHours + " hours per month";
    document.getElementById("selected-job-pay").textContent =
      currentJob.salary.toFixed(2) + " Gold/month";
    document.getElementById("selected-job-monthly-pay").textContent =
      "Monthly Pay: " + calculateMonthlyIncome().toFixed(2) + " Gold";
    document.getElementById("months-worked").textContent =
      "Months Worked: " + monthsWorked;
    document.getElementById("raises-received").textContent =
      "Raises: " + raisesReceived;
    document.getElementById("promotions-received").textContent =
      "Promotions: " + promotionsReceived;
    document.getElementById("raise-chance").textContent =
      "Raise Chance: " + getRaiseChance().toFixed(1) + "%";
    document.getElementById("promotion-chance").textContent =
      "Promotion Chance: " + getPromotionChance().toFixed(1) + "%";
    document.getElementById("request-raise").disabled = askedForRaise;
    document.getElementById("request-promotion").disabled = askedForPromotion;
    document.getElementById("extra-hours").disabled = extraHours >= 10;

    jobSelection.classList.add("hidden");
    jobDetails.classList.remove("hidden");
  }
}

// Moves the game forward one month
function nextMonth() {
  intelligenceDec = 0;
  goldBonus = 1;
  expBonus = 1;
  healthDec = 1;
  thirstDec = 1;
  hungerDec = 1;
  hygieneDec = 1;
  moodDec = 1;
  energyDec = 1;
  //if statments for health, thirst, hunger, hygiene, mood, and energy

  //if statments for health

  if (health === 100) {
    goldBonus *= 1.2;
    expBonus *= 1.2;
  } else if (health >= 90) {
    goldBonus *= 1.1;
    expBonus *= 1.1;
  } else if (health >= 70) {
    goldBonus *= 1.05;
    expBonus *= 1.05;
  } else if (health >= 50) {
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (health >= 30) {
    energyDec *= 1.15;
    moodDec *= 1.1;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (health >= 20) {
    energyDec *= 1.3;
    moodDec *= 1.2;
    goldBonus *= 0.95;
    expBonus *= 0.95;
    intelligenceDec += 0.5;
  } else if (health >= 10) {
    energyDec *= 1.5;
    moodDec *= 1.35;
    goldBonus *= 0.85;
    expBonus *= 0.85;
    intelligenceDec += 1;
  } else if (health > 0) {
    energyDec *= 1.75;
    moodDec *= 1.5;
    goldBonus *= 0.7;
    expBonus *= 0.7;
    intelligenceDec += 2;
  }

  //if statments for thirst

  if (thirst === 100) {
    goldBonus *= 1.1;
    expBonus *= 1.1;
  } else if (thirst >= 90) {
    goldBonus *= 1.05;
    expBonus *= 1.05;
  } else if (thirst >= 70) {
    goldBonus *= 1.02;
    expBonus *= 1.02;
  } else if (thirst >= 50) {
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (thirst >= 30) {
    energyDec *= 1.15;
    moodDec *= 1.1;
    healthDec *= 1.1;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (thirst >= 20) {
    energyDec *= 1.3;
    moodDec *= 1.2;
    healthDec *= 1.25;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (thirst >= 10) {
    energyDec *= 1.5;
    moodDec *= 1.35;
    healthDec *= 1.5;
    goldBonus *= 0.9;
    expBonus *= 0.9;
    intelligenceDec += 0.5;
  } else if (thirst > 0) {
    energyDec *= 1.8;
    moodDec *= 1.5;
    healthDec *= 2.0;
    goldBonus *= 0.8;
    expBonus *= 0.8;
    intelligenceDec += 1;
  }

  //if statments for hunger

  if (hunger === 100) {
    goldBonus *= 1.1;
    expBonus *= 1.1;
  } else if (hunger >= 90) {
    goldBonus *= 1.05;
    expBonus *= 1.05;
  } else if (hunger >= 70) {
    goldBonus *= 1.02;
    expBonus *= 1.02;
  } else if (hunger >= 50) {
    energyDec *= 1.1;
    thirstDec *= 1.05;
    healthDec *= 1.0;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (hunger >= 30) {
    energyDec *= 1.2;
    thirstDec *= 1.1;
    healthDec *= 1.1;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (hunger >= 20) {
    energyDec *= 1.35;
    thirstDec *= 1.2;
    healthDec *= 1.25;
    goldBonus *= 1.0;
    expBonus *= 1.0;
    intelligenceDec += 0.5;
  } else if (hunger >= 10) {
    energyDec *= 1.5;
    thirstDec *= 1.3;
    healthDec *= 1.5;
    goldBonus *= 0.9;
    expBonus *= 0.9;
    intelligenceDec += 1;
  } else if (hunger > 0) {
    energyDec *= 2.0;
    thirstDec *= 1.5;
    healthDec *= 2.0;
    goldBonus *= 0.8;
    expBonus *= 0.8;
    intelligenceDec += 2;
  }

  //if statments for hygiene

  if (hygiene === 100) {
    goldBonus *= 1.05;
    expBonus *= 1.05;
  } else if (hygiene >= 90) {
    goldBonus *= 1.03;
    expBonus *= 1.03;
  } else if (hygiene >= 70) {
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (hygiene >= 50) {
    moodDec *= 1.1;
    healthDec *= 1.0;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (hygiene >= 30) {
    moodDec *= 1.25;
    healthDec *= 1.1;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (hygiene >= 20) {
    moodDec *= 1.4;
    healthDec *= 1.2;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (hygiene >= 10) {
    moodDec *= 1.6;
    healthDec *= 1.35;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (hygiene > 0) {
    moodDec *= 1.8;
    healthDec *= 1.5;
    goldBonus *= 0.9;
    expBonus *= 0.9;
  } else {
    moodDec *= 2;
    healthDec *= 1.65;
    goldBonus *= 0.8;
    expBonus *= 0.8;
  }

  //if statments for mood

  if (mood === 100) {
    goldBonus *= 1.05;
    expBonus *= 1.03;
  } else if (mood >= 90) {
    goldBonus *= 1.03;
    expBonus *= 1.01;
  } else if (mood >= 70) {
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (mood >= 50) {
    energyDec *= 1.1;
    healthDec *= 1.0;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (mood >= 30) {
    energyDec *= 1.2;
    healthDec *= 1.05;
    goldBonus *= 1.0;
    expBonus *= 1.0;
    intelligenceDec += 0.5;
  } else if (mood >= 20) {
    energyDec *= 1.3;
    healthDec *= 1.1;
    goldBonus *= 1.0;
    expBonus *= 1.0;
    intelligenceDec += 1;
  } else if (mood >= 10) {
    energyDec *= 1.4;
    healthDec *= 1.2;
    goldBonus *= 0.95;
    expBonus *= 0.95;
    intelligenceDec += 1.5;
  } else if (mood > 0) {
    energyDec *= 1.6;
    healthDec *= 1.3;
    goldBonus *= 0.85;
    expBonus *= 0.85;
    intelligenceDec += 2;
  } else {
    energyDec *= 1.8;
    healthDec *= 1.4;
    goldBonus *= 0.75;
    expBonus *= 0.75;
    intelligenceDec += 2.5;
  }

  //if statments for energy

  if (energy === 100) {
    goldBonus *= 1.1;
    expBonus *= 1.1;
  } else if (energy >= 90) {
    goldBonus *= 1.05;
    expBonus *= 1.05;
  } else if (energy >= 70) {
    goldBonus *= 1.02;
    expBonus *= 1.02;
  } else if (energy >= 50) {
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (energy >= 30) {
    moodDec *= 1.1;
    healthDec *= 1.05;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (energy >= 20) {
    moodDec *= 1.2;
    healthDec *= 1.1;
    goldBonus *= 1.0;
    expBonus *= 1.0;
  } else if (energy >= 10) {
    moodDec *= 1.35;
    healthDec *= 1.2;
    goldBonus *= 0.95;
    expBonus *= 0.95;
    intelligenceDec += 0.5;
  } else {
    moodDec *= 1.5;
    healthDec *= 1.4;
    goldBonus *= 0.85;
    expBonus *= 0.85;
    intelligenceDec += 1;
  }

  //if statments for intelligence

  if (intelligence === 100) {
    hungerDec *= 0.8;
    thirstDec *= 0.8;
    hygieneDec *= 0.6;
    moodDec *= 0.75;
    energyDec *= 0.7;
  } else if (intelligence >= 90) {
    hungerDec *= 0.85;
    thirstDec *= 0.85;
    hygieneDec *= 0.7;
    moodDec *= 0.8;
    energyDec *= 0.8;
  } else if (intelligence >= 80) {
    hungerDec *= 0.9;
    thirstDec *= 0.9;
    hygieneDec *= 0.8;
    moodDec *= 0.85;
    energyDec *= 0.85;
  } else if (intelligence >= 70) {
    hungerDec *= 0.95;
    thirstDec *= 0.95;
    hygieneDec *= 0.9;
    moodDec *= 0.9;
    energyDec *= 0.9;
  } else if (intelligence >= 60) {
    hungerDec *= 1.0;
    thirstDec *= 1.0;
    hygieneDec *= 0.95;
    moodDec *= 0.95;
    energyDec *= 0.95;
  } else if (intelligence >= 50) {
    hungerDec *= 1.0;
    thirstDec *= 1.0;
    hygieneDec *= 1.0;
    moodDec *= 1.0;
    energyDec *= 1.0;
  } else if (intelligence >= 40) {
    hungerDec *= 1.0;
    thirstDec *= 1.0;
    hygieneDec *= 1.05;
    moodDec *= 1.05;
    energyDec *= 1.05;
  } else if (intelligence >= 30) {
    hungerDec *= 1.05;
    thirstDec *= 1.05;
    hygieneDec *= 1.1;
    moodDec *= 1.1;
    energyDec *= 1.1;
  } else if (intelligence >= 20) {
    hungerDec *= 1.1;
    thirstDec *= 1.1;
    hygieneDec *= 1.2;
    moodDec *= 1.15;
    energyDec *= 1.15;
  } else if (intelligence >= 10) {
    hungerDec *= 1.15;
    thirstDec *= 1.15;
    hygieneDec *= 1.35;
    moodDec *= 1.25;
    energyDec *= 1.2;
  } else {
    hungerDec *= 1.2;
    thirstDec *= 1.2;
    hygieneDec *= 1.5;
    moodDec *= 1.35;
    energyDec *= 1.3;
  }

  /* updating level buffs */

  applyLevelBuffs();

  //if statments for energy
  health = Math.max(0, health - 1 * healthDec);
  thirst = Math.max(0, thirst - 12 * thirstDec);
  hunger = Math.max(0, hunger - 10 * hungerDec);
  hygiene = Math.max(0, hygiene - 6 * hygieneDec);
  mood = Math.max(0, mood - 4 * moodDec);
  energy = Math.max(0, energy - 6 * energyDec);
  intelligence = Math.max(0, intelligence - intelligenceDec);

  // Triggers a random event
  randomEvent();

  // Update job progress and receive paycheck
  updateJobMonth();

  //experience points for the month
  addXP(Math.round(baseXP * expBonus));

  // Move to next month
  month++;

  if (month >= 12) {
    month = 0;
    year++;
  }

  // Update date
  document.getElementById("date").textContent = months[month] + " " + year;

  // Game over
  // Game over
  if (thirst === 0) {
    health = Math.max(0, health - 15);
  }

  if (hunger === 0) {
    health = Math.max(0, health - 10);
  }

  if (health === 0) {
    console.log("gameover");
  }

  updateStats();

if (health > 0) {
    saveCurrentGame();
}

// game over
if (health === 0) {

    removeActiveSave();

    HomePageBool = false;

    document.body.innerHTML = `
        <div id="GameOverScreen">

            <img src="assets/images/scaryCat (1).png" id="GameOverImage">

            <div id="GameOverText">
                <h1>GAME OVER</h1>
                <p id="NextText">N̢̡̧̛͙̘̪̺̯̗̦̩̗̘͉͙͎̟ͮͧ́͂̏̀́͋͛̿ͨ͂̍̕͞͠ͅe̘̼͈̝̺̩͍͔̬͇̣̞͗͒̄̊̍͛͋̍̐ͮ̊̍͐̇͢͟͠v̱͓͚̮̟̟̊̓̏̈́̅͌͟e̯̐̐_̨̢̛̭̦̰̩͖͖͈̠͖͚̻̪̐̏ͦ̏̃͒͛ͯ͆͛̾̏͆̚͝͡r͓̳̖͇͓̰̹̟̗̒̅̆̽̒̍̓ͮͧ͛͗ͬͯ̓̓̓ͭ̔̓͢͝͡͞ ĺ͍̱̰̺̘̠̥̃̉̈͑ͫ͜ė̸̡̨̦͕̤͉̻̝̗̤̞ͭ̇̽̽ͦ͑ͮͮ̍ͦ͋ͥ̔̌͘͝t͈ͨ̊̕͠ y̬̗̹͕͔̾̀̽o̶̧̹̱̝̩̓̚̚ͅű̹̣͉ŗ̷ͫ͆ͮ_̧̛̦̭̙̙ͤ̋͗ͦͫͨͫͩͦͨͩ̑͠͞_ p̣͚̌͂̂ͮe̸̻̬͎͊̃ͮt̻̎̀̚ d̟̰̆ͭ̈_̸̢̩̥̹̬̯̤̼̟͉̤͍ͣͨ̇͌̒̀̋͌̏ͨ͗̿̑̇͌ͮ̕͘̕͟ì̸̤̼̖̥̙͑̓̈͌̎̔̊͟͠ę̡̛̛̩̬̳̞̞̖̲̮̪̖̖͇͇̜̺͍̖̯̝̬̐̌̽̋́̈́̇̔͊̂̓͂́̏́̅̽̄̕̕͜͟͠</p>
            </div>

            <button id="RestartButton" onclick="restartGame()">
              TRY AGAIN...
            </button>

        </div>
    `;
    stopMusic();

    setTimeout(() => {
      document.getElementById("NextText").classList.add("show");
    }, 4000);
  }
}

function restartGame() {

    removeActiveSave();

    stopMusic();

    resetGameState();

    HomePageBool = false;

    document.body.innerHTML = firsthtml;
}

window.addEventListener("DOMContentLoaded", HomePageSkip);

window.addEventListener("pagehide", function () {
    saveCurrentGame();
});

/* so you dont lose your progress when the page is hidden */

document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
        saveCurrentGame();
    }
});

/* dev tools */

// Developer commands

window.dev = {

    promotions(amount) {
    promotionsReceived = Math.max(0, Math.floor(amount));
    updateJobScreen();
    saveCurrentGame();
},

promote() {
    if (currentJob === null) {
        console.log("You need a job first!");
        return;
    }

    let increase = 15;

    if (promotionsReceived === 1) {
        increase = 18;
    } else if (promotionsReceived === 2) {
        increase = 20;
    } else if (promotionsReceived === 3) {
        increase = 22;
    } else if (promotionsReceived >= 4) {
        increase = 25;
    }

    currentJob.salary = Number(
        (currentJob.salary * (1 + increase / 100)).toFixed(2)
    );

    promotionsReceived++;

    updateJobScreen();
    saveCurrentGame();

    console.log("Promoted! Salary increased by " + increase + "%");
},

    health(amount) {
        health = Math.max(0, Math.min(100, amount));
        updateStats();
        saveCurrentGame();
    },

    thirst(amount) {
        thirst = Math.max(0, Math.min(100, amount));
        updateStats();
        saveCurrentGame();
    },

    hunger(amount) {
        hunger = Math.max(0, Math.min(100, amount));
        updateStats();
        saveCurrentGame();
    },

    hygiene(amount) {
        hygiene = Math.max(0, Math.min(100, amount));
        updateStats();
        saveCurrentGame();
    },

    mood(amount) {
        mood = Math.max(0, Math.min(100, amount));
        updateStats();
        saveCurrentGame();
    },

    energy(amount) {
        energy = Math.max(0, Math.min(100, amount));
        updateStats();
        saveCurrentGame();
    },

    intelligence(amount) {
        intelligence = Math.max(0, Math.min(100, amount));
        updateStats();
        saveCurrentGame();
    },

    gold(amount) {
        window.GameGold.setBalance(Math.max(0, amount));
        updateGoldDisplay();
        updateShopGoldDisplay();
        saveCurrentGame();
    },

    level(amount) {
        level = Math.max(1, Math.floor(amount));
        xp = 0;
        updateLevelDisplay();
        saveCurrentGame();
    },

    xp(amount) {
        addXP(Math.max(0, amount));
        saveCurrentGame();
    },

    item(id, amount = 1) {
        for (let i = 0; i < amount; i++) {
            addInventoryItem(id);
        }
    },

    heal() {
        health = 100;
        thirst = 100;
        hunger = 100;
        hygiene = 100;
        mood = 100;
        energy = 100;
        intelligence = 100;

        updateStats();
        saveCurrentGame();
    },

    stats() {
        console.table({
            health,
            thirst,
            hunger,
            hygiene,
            mood,
            energy,
            intelligence,
            level,
            xp,
            gold: window.GameGold.getBalance()
        });
    },

    help() {
        console.log(Object.keys(window.dev));
    }

    
};