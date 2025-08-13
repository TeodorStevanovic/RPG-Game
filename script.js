let xp = 0;
let health = 100;
let gold = 350
let currentWeaponIndex = 0;
let fighting;
let monsterHealth;
let inventory = ["stick"];


//Uzimanje HTML elemenata pomocu 'document.querySelector()'//
const xpText = document.querySelector('#xpText');
const healthText = document.querySelector('#healthText');
const goldText = document.querySelector('#goldText');

const buttonOne = document.querySelector('#buttonOne');
const buttonTwo = document.querySelector('#buttonTwo');
const buttonThree = document.querySelector('#buttonThree');

const monsterStat = document.querySelector('#monsterStat');
const monsterName = document.querySelector('#monsterName');
const monsterHealthText = document.querySelector('#monsterHealth');

const text = document.querySelector('#text');
//**********************************************************//

const weapons = [
    {
        name: "stick",
        power: 5
    },
    {
        name: "dagger",
        power: 30
    },
    {
        name: "claw hummer",
        power: 50
    },
    {
        name: "sword",
        power: 100
    }
]

const monsters = [
    {
        name: "slime",
        level: 2,
        health: 15,
    },
    {
        name: "fanged beast",
        level: 8,
        health: 60,
    },
    {
        name: "dragon",
        level: 20,
        health: 300,
    }
]

const locations = [
    {
        name: "town square",
        "button text": ["Go to store", "Go to cave", "Fighnt dragon"],
        "button function": [goStore, goCave, fightDragon],
        text: "You are in the town square. You see a sign that says \"Store\"."
    },
    {
        name: "store",
        "button text": ["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go to town square"],
        "button function": [buyHealth, buyWeapon, goTown],
        text: "You enter the store."
    },
    {
        name: "cave",
        "button text": ["Fight slime", "Fight fanged beast", "Go to town square"],
        "button function": [fightSlime, fightBeast, goTown],
        text: "You enter the cave. You see some monsters."
    },
    {
        name: "fight",
        "button text": ["Attack", "Dodge", "Run"],
        "button function": [attack, dodge, goTown],
        text: "You are fighting a monster."
    },
    {
        name: "kill monster",
        "button text": ["Go to town square", "Go to town square", "Go to town square"],
        "button function": [goTown, goTown, goTown],
        text: 'The monster screams "Arg!" as it dies. You gain experience points and find gold.'
    },
    {
        name: "lose",
        "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
        "button function": [restart, restart, restart],
        text: "You are dead."
    },
    {
        name: "win",
        "button text": ["Return to town square", "Return to town square", "Return to town square"],
        "button function": [restart, restart, restart],
        text: "YOU WIN GAME!!!"
    }
]

buttonOne.onclick = goStore;
buttonTwo.onclick = goCave;
buttonThree.onclick = fightDragon;

function update(location){
    monsterStat.style.display = "none";
    buttonOne.innerText = location["button text"][0];
    buttonTwo.innerText = location["button text"][1];
    buttonThree.innerText = location["button text"][2];

    buttonOne.onclick = location["button function"][0];
    buttonTwo.onclick = location["button function"][1];
    buttonThree.onclick = location["button function"][2];

    text.innerText = location.text;
}

function goTown() {
    update(locations[0]);
}

function goStore() {
    update(locations[1]);
}

function goCave() {
   update(locations[2]);
}

function fightDragon() {
    
}

function buyHealth() {
    if (health < 100) {

        if (gold >= 10) {

            healthText.innerText = health += 10;
            goldText.innerText = gold -= 10;

        }
        else {

            text.innerText = "You do not have enough gold to buy health.";

        }
    }
    else {

        text.innerText = "Your helath is 100."

    }
}

function buyWeapon() {
    if (currentWeaponIndex < weapons.length - 1) {
        if (gold >= 30) {
            currentWeaponIndex++;
            let newWeapon = weapons[currentWeaponIndex].name;
            goldText.innerText = gold -= 30;
                text.innerText = `You have a ${newWeapon}.`;
                inventory.push(newWeapon);
                text.innerText += " In your inventory you have: " + inventory;
        }

        else {
            text.innerText = "You do not have enough gold to buy a weapon.";
        }
    }
    else {
        text.innerText = "You already have the most powerful weapon!";
        buttonTwo.innerText = "Sell weapon for 15 gold";
        buttonTwo.onclick = sellWeapon;
    }
}

function sellWeapon() {
    if (inventory.length > 1) {
        goldText.innerText = gold += 15;
        let currentWeapon = inventory.shift();
        text.innerText = `You sell a ${currentWeapon}. `;
        text.innerText += ` In you inventory, you have ${inventory}.`;
    }
    else {
        text.innerText = "Don't sell your only weapon!"
    }
}

function fightSlime() {
    fighting = 0;
    goFight();
}

function fightBeast() {
    fighting = 1;
    goFight();
}

function fightDragon() {
    fighting = 2;
    goFight();
}

function goFight() {
    update(locations[3]);
    monsterHealth = monsters[fighting].health;
    monsterStat.style.display = "block";
    monsterName.innerText = monsters[fighting].name;
    monsterHealthText.innerText = monsterHealth;
}

function attack() {
    text.innerText = `The ${monsters[fighting].name} attacks.`;
    text.innerText += ` You attack with ${weapons[currentWeaponIndex].name}. `;
    healthText.innerText = health -= getMonsterAttackValue(monsters[fighting].level);

    if (isMonsterHit()) {

    monsterHealthText.innerText = monsterHealth -= weapons[currentWeaponIndex].power + Math.floor(Math.random() * xp) + 1;
    
    }
    else {

        text.innerText = " You miss. ";

    }

    if (health <= 0) {
        lose();
    }
    else if (monsterHealth <= 0) {
        if (fighting === 2) {
            winGame();
        }
        else {
            defeatMonster();
        }
    }

    if (Math.random() <= 1 && inventory.length !== 1) {
        text.innerText += `Your ${inventory.pop()} breaks.`;
        currentWeaponIndex--;
    }
}

function getMonsterAttackValue(level) {
    const hit = (level * 5) - (Math.floor(Math.random() * xp));
    return hit > 0 ? hit : 0;
}

function isMonsterHit() {
    return Math.random() > .2 || health < 20;
}

function dodge() {
    text.innerText = `You dodge attack from ${monsters[fighting].name}.`;
}

function defeatMonster() {
    goldText.innerText = gold += Math.floor(monsters[fighting].level * 6.7);
    xpText.innerText = xp += monsters[fighting].level;
    update(locations[4]);
}

function lose() {
    update(locations[5])
}

function winGame() {
    update(locations[6]);
}

function restart() {
    xpText.innerText = xp = 0;
    healthText.innerText = health = 100;
    goldText.innerText = gold = 50;
    currentWeaponIndex = 0;
    inventory = ["stick"];
    goTown();
}

function easterEgg() {
    update(location[7]);
}