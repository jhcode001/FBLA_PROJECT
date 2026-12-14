<<<<<<< HEAD
let curpet = null;
=======


let curpet = JSON.parse(localStorage.getItem("CurrentPet")) ?? null;
>>>>>>> 33e909096cd8e4e407c1ed641e9b7c5e4ec06f97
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
        <button class="life-button" onclick="Homepagestart('Evil Cat')">SELECT</button>
    </div>
</div>`;

const HomePagehtml = ` 
    <div id="bgthing"></div>

    <section id="MainBoxxy">

        <div id="MainPartFrame" style="display: flex; justify-content: center; align-items: center; flex-direction: column;">
        <button id="HomePageButton" onclick="toggleSidePart()">☰</button>
         <div id="SidePartFrame" style="grid-column: 1;">
         <button id="HomePageXButton" onclick="toggleSidePart()" disabled>X</button>
         <button class="sidebar-menu" id="sidebar-inventory" onclick="toggleSidePart2()">Inventory</button>
         <button class="sidebar-menu" id="sidebar-job" onclick="toggleSidePart2()">Job</button>
         <button class="sidebar-menu" id="sidebar-shop" onclick="toggleSidePart2()">Shop</button>
         <button class="sidebar-menu" id="sidebar-settings" onclick="toggleSidePart2()">Settings</button>
         </div>

            <h1 style="color: black; font-size: 40px; margin-bottom: 10rem;">${curpet}</h1>
            <img src=${imagesetter(curpet)} alt="imagewhatver" style="height: 30%; width: 20%; margin-bottom: 10rem;">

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

function imagesetter(petname){
    if (petname){
        if (petname == "Nyan"){
            return "assets/icons/calicoCat.png";
        } else if (petname == "Mochi"){
            return "assets/icons/tuxedoCat.png";
        } else if (petname == "Evil Cat"){
            return "assets/icons/orangeCat.png";
        } else {
           return "assets/images/nick.jpeg";
        }
    }
}

async function Homepagestart(petname) {
  const buttons = document.body.querySelectorAll("button");

  buttons.forEach((button) => {
    button.disabled = true;
  });

    curpet = petname;
    await bg()
    document.body.innerHTML = HomePagehtml;
    await bg2()

  HomePageBool = true;

    localStorage.setItem("HomePageBool", JSON.stringify(HomePageBool));
    localStorage.setItem("CurrentPet", JSON.stringify(curpet));

    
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

    };

    
};

let sidepartdisable = false;

function toggleSidePart2() {
  let sidepart = document.getElementById("SidePartFrame2");

  if (sidepartdisable == true){return; };

  if (sidepart.style.opacity == 0) {
    sidepartdisable = true
    sidepart.style.opacity = 1;

    sidepart.animate([{ transform: "translateX(-34.9rem)" }], {
      duration: 500,
      easing: "ease-out",
      fill: "forwards",
    });

    setTimeout(() => {
      sidepartdisable = false;
    }, 500);
    
  } else {
    sidepartdisable = true;

    sidepart.animate([{ transform: "translateX(34.9rem)" }], {
      duration: 500,
      easing: "ease-out",
      fill: "forwards",
    });

    setTimeout(() => {
      sidepartdisable = false
        sidepart.style.opacity = 0;
    }, 500);

    };

    
};



window.addEventListener("DOMContentLoaded", HomePageSkip);
