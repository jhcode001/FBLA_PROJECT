let curpet = null;
let HomePageBool = JSON.parse(localStorage.getItem("HomePageBool")) ?? false;

let health = 100;
let water = 100;
let hunger = 100;
let hygiene = 100;
let mood = 100;
let energy = 100;

// Starting date
let month = 0;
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
    <button id="LoadSaves" class="Load-gamesaves-btn">Load Saves</button>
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
        <button class="life-button" onclick="Homepagestart('Evil-Cat')">SELECT</button>
    </div>
</div>`;

const HomePagehtml = ` 
    <div id="bgthing"></div>

    <section id="MainBoxxy">

        <div id="MainPartFrame" style="display: flex; justify-content: center; align-items: center; flex-direction: column;">

            <button id="HomePageButton" onclick="toggleSidePart()">☰</button>

            <div id="SidePartFrame" style="grid-column: 1;">
                <button id="HomePageXButton" onclick="toggleSidePart()" disabled>X</button>
            </div>

            <h1 style="color: black; font-size: 40px; margin-bottom: 2rem;">Pet</h1>

            <img src="assets/images/nick.jpeg"
                 alt="Pet"
                 style="height: 30%; width: 20%; margin-bottom: 1rem;">

            <div id="StatsContainer">

            <div class="dateButton">
                <p id="date">December 2026</p>
                <button id="NextMonthButton" onclick="nextMonth()">Next Month</button>
            </div>

                <div class="stats-layout">


                    <div class="stats-left">

                        <div class="stat">
                            <p>Health: <span id="healthText">100</span>%</p>
                            <div class="bar">
                                <div class="fill" id="healthFill"></div>
                            </div>
                        </div>

                        <div class="stat">
                            <p>Water: <span id="waterText">100</span>%</p>
                            <div class="bar">
                                <div class="fill" id="waterFill"></div>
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

                    <!-- RIGHT SIDE: ENERGY LIGHTNING BOLT -->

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

            <div id="SidePartFrame2" style="grid-column: 3;"></div>

        </div>

    </section>
`;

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

async function HomePageSkip() {
  if (HomePageBool == true) {
    setTimeout(() => {
      document.body.innerHTML = HomePagehtml;
    }, 1000);
  } else {
    document.body.innerHTML = firsthtml;
  }
}

async function Homepagestart(petname) {
  const buttons = document.body.querySelectorAll("button");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  curpet = petname;
  await bg();
  document.body.innerHTML = HomePagehtml;
  await bg2();

  HomePageBool = true;

  localStorage.setItem("HomePageBool", JSON.stringify(HomePageBool));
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
    }, 500);
  } else {
    button.disabled = true;
    sidepart.style.opacity = 1;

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

//Bar Js

// Bar JS

function updateStats() {
  // Health
  document.getElementById("healthFill").style.width = health + "%";
  document.getElementById("healthText").textContent = health;

  // Water
  document.getElementById("waterFill").style.width = water + "%";
  document.getElementById("waterText").textContent = water;

  // Hunger
  document.getElementById("hungerFill").style.width = hunger + "%";
  document.getElementById("hungerText").textContent = hunger;

  // Hygiene
  document.getElementById("hygieneFill").style.width = hygiene + "%";
  document.getElementById("hygieneText").textContent = hygiene;

  // Mood
  document.getElementById("moodFill").style.width = mood + "%";
  document.getElementById("moodText").textContent = mood;

  // Energy lightning bolt
  document.getElementById("energyFill").style.height = energy + "%";
  document.getElementById("energyText").textContent = energy;
}

// Moves the game forward one month
function nextMonth() {
  health = Math.max(0, health - 2);
  water = Math.max(0, water - 12);
  hunger = Math.max(0, hunger - 10);
  hygiene = Math.max(0, hygiene - 8);
  mood = Math.max(0, mood - 5);
  energy = Math.max(0, energy - 10);

  // Move to next month
  month++;

  if (month >= 12) {
    month = 0;
    year++;
  }

  // Update date
  document.getElementById("date").textContent = months[month] + " " + year;

  // Update bars
  updateStats();

  // Game over
  if (health === 0 || water === 0 || hunger === 0) {
    console.log("gameover");
  }
}

window.addEventListener("DOMContentLoaded", HomePageSkip);
