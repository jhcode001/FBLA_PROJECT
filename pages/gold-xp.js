//starting player data
const player = {
    gold: 250,

    level: 1,
    xp: 0,

    cat: {
        level: 1,
        xp: 0
    }
};


//gold system
function addGold(amount) {
    if (amount <= 0) return;

    player.gold += amount;

    console.log("Gold earned:", amount);
    console.log("Current gold:", player.gold);
}


function spendGold(amount) {
    if (amount <= 0) return false;

    if (player.gold < amount) {
        console.log("Not enough gold!");
        return false;
    }

    player.gold -= amount;

    console.log("Gold spent:", amount);
    console.log("Current gold:", player.gold);

    return true;
}


// player xp

function getPlayerXPNeeded() {
    return 100 + ((player.level - 1) * 50);
}


function addPlayerXP(amount) {
    if (amount <= 0) return;

    player.xp += amount;

    while (player.xp >= getPlayerXPNeeded()) {
        player.xp -= getPlayerXPNeeded();
        player.level++;

        console.log("Player leveled up!");
        console.log("New level:", player.level);
    }
}


//cat xp
function getCatXPNeeded() {
    return 100 + ((player.cat.level - 1) * 50);
}


function addCatXP(amount) {
    if (amount <= 0) return;

    player.cat.xp += amount;

    while (player.cat.xp >= getCatXPNeeded()) {
        player.cat.xp -= getCatXPNeeded();
        player.cat.level++;

        console.log("Cat leveled up!");
        console.log("New cat level:", player.cat.level);
    }
}


addGold(100);

addPlayerXP(50);
addCatXP(50);

spendGold(25);

console.log("player data:", player);
