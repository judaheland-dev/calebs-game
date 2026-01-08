    // --- Stub for renderPetIdeas to prevent ReferenceError ---
    // --- Frisbee Converter Logic for Zeke Frisbee Catcher ---
    window.addEventListener('DOMContentLoaded', function() {
        var convertSilverBtn = document.getElementById('convertSilverBtn');
        var convertGoldBtn = document.getElementById('convertGoldBtn');
        var convertRainbowBtn = document.getElementById('convertRainbowBtn');
        if (convertSilverBtn) {
            convertSilverBtn.onclick = function() {
                if ((playerData.resources && playerData.resources.silver || 0) < 1) {
                    alert('You need at least 1 Silver Frisbee!');
                    return;
                }
                playerData.resources.silver -= 1;
                playerData.resources.bronze = (playerData.resources.bronze || 0) + 5;
                savePlayerData && savePlayerData();
                updateStatsDisplay && updateStatsDisplay();
                alert('Converted 1 Silver to 5 Bronze Frisbees!');
            };
        }
        if (convertGoldBtn) {
            convertGoldBtn.onclick = function() {
                if ((playerData.resources && playerData.resources.gold || 0) < 1) {
                    alert('You need at least 1 Gold Frisbee!');
                    return;
                }
                playerData.resources.gold -= 1;
                playerData.resources.silver = (playerData.resources.silver || 0) + 5;
                savePlayerData && savePlayerData();
                updateStatsDisplay && updateStatsDisplay();
                alert('Converted 1 Gold to 5 Silver Frisbees!');
            };
        }
        if (convertRainbowBtn) {
            convertRainbowBtn.onclick = function() {
                if ((playerData.resources && playerData.resources.rainbow || 0) < 1) {
                    alert('You need at least 1 Rainbow Frisbee!');
                    return;
                }
                playerData.resources.rainbow -= 1;
                playerData.resources.gold = (playerData.resources.gold || 0) + 5;
                savePlayerData && savePlayerData();
                updateStatsDisplay && updateStatsDisplay();
                alert('Converted 1 Rainbow to 5 Gold Frisbees!');
            };
        }
    });
    function renderPetIdeas() {
        // TODO: Implement pet ideas rendering if needed
    }
    // --- Dummy Drawing ---
    function drawDummy() {
        const canvas = document.getElementById('dummyCanvas');
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Body
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(150, 100, 40, 0, 2 * Math.PI); // Head
        ctx.moveTo(150, 140); ctx.lineTo(150, 260); // Body
        ctx.moveTo(150, 170); ctx.lineTo(110, 210); // Left arm
        ctx.moveTo(150, 170); ctx.lineTo(190, 210); // Right arm
        ctx.moveTo(150, 260); ctx.lineTo(120, 340); // Left leg
        ctx.moveTo(150, 260); ctx.lineTo(180, 340); // Right leg
        ctx.stroke();
        // Face (even dumber look)
        ctx.save();
        ctx.lineWidth = 2;
        // Eyes (bigger, more spaced)
        ctx.beginPath();
        ctx.arc(130, 95, 10, 0, 2 * Math.PI); // Left eye
        ctx.arc(170, 95, 10, 0, 2 * Math.PI); // Right eye
        ctx.fillStyle = '#fff'; ctx.fill();
        ctx.strokeStyle = '#222'; ctx.stroke();
        // Pupils (super cross-eyed, bigger)
        ctx.beginPath();
        ctx.arc(127, 99, 4, 0, 2 * Math.PI); // Left pupil
        ctx.arc(173, 91, 4, 0, 2 * Math.PI); // Right pupil
        ctx.fillStyle = '#222'; ctx.fill();
        // Mouth (goofy, lopsided smile)
        ctx.beginPath();
        ctx.arc(150, 120, 18, 0.2 * Math.PI, 0.8 * Math.PI, false);
        ctx.stroke();
        // Tooth (block, sticking out, bigger)
        ctx.fillStyle = '#fff';
        ctx.fillRect(145, 130, 12, 14);
        ctx.strokeStyle = '#222';
        ctx.strokeRect(145, 130, 12, 14);
        ctx.beginPath();
        ctx.moveTo(151, 130); ctx.lineTo(151, 144);
        ctx.stroke();
        ctx.restore();
    }

    // Patch: call drawDummy on load and after each attack
    function attack(type) {
        if (!dk_equipped) return alert('Equip a weapon!');
        const weapon = dk_inventory.find(w => w.id === dk_equipped && w.type === type);
        if (!weapon) return alert('No equipped ' + type + ' weapon!');
        if (dk_dummyHp <= 0) return alert('Dummy is already dead!');
        dk_dummyHp -= weapon.damage;
        if (dk_dummyHp < 0) dk_dummyHp = 0;
        dk_money += weapon.damage;
        updateMoney();
        updateDummyHp();
        drawDummy();
        drawDummyBlood();
    }

    // Patch: call drawDummy on load
    function initDummyKiller() {
        dk_money = 50;
        dk_dummyHp = 100;
        dk_weapons = generateWeapons();
        dk_inventory = [];
        dk_equipped = null;
        renderShop();
        renderInventory();
        updateMoney();
        updateDummyHp();
        drawDummy();
    }
// === DUMMY KILLER GAME LOGIC ===
if (document.getElementById('dummyCanvas')) {
            // --- Money to Bronze Frisbee Converter ---
            const convertMoneyBtn = document.getElementById('convertMoneyBtn');
            if (convertMoneyBtn) {
                convertMoneyBtn.onclick = function() {
                    if (dk_money < 100) {
                        alert('You need at least $100 to convert!');
                        return;
                    }
                    dk_money -= 100;
                    // Add 1 bronze frisbee to playerData.bronze
                    if (typeof playerData === 'object' && playerData.bronze !== undefined) {
                        playerData.bronze += 1;
                    } else if (typeof playerData === 'object' && playerData.resources && playerData.resources.bronze !== undefined) {
                        playerData.resources.bronze += 1;
                    } else {
                        // fallback: create if missing
                        if (typeof playerData === 'object') {
                            if (!playerData.resources) playerData.resources = {};
                            if (!playerData.resources.bronze) playerData.resources.bronze = 0;
                            playerData.resources.bronze += 1;
                        }
                    }
                    updateMoney();
                    saveDummyKillerState && saveDummyKillerState();
                    alert('Converted $100 to 1 Bronze Frisbee!');
                };
            }

            // --- Silver to Bronze Converter ---
            const convertSilverBtn = document.getElementById('convertSilverBtn');
            if (convertSilverBtn) {
                convertSilverBtn.onclick = function() {
                    let silver = 0;
                    if (playerData.resources && typeof playerData.resources.silver === 'number') silver = playerData.resources.silver;
                    if (silver < 1) {
                        alert('You need at least 1 Silver Frisbee!');
                        return;
                    }
                    playerData.resources.silver -= 1;
                    playerData.resources.bronze = (playerData.resources.bronze || 0) + 5;
                    saveDummyKillerState && saveDummyKillerState();
                    alert('Converted 1 Silver to 5 Bronze Frisbees!');
                };
            }

            // --- Gold to Silver Converter ---
            const convertGoldBtn = document.getElementById('convertGoldBtn');
            if (convertGoldBtn) {
                convertGoldBtn.onclick = function() {
                    let gold = 0;
                    if (playerData.resources && typeof playerData.resources.gold === 'number') gold = playerData.resources.gold;
                    if (gold < 1) {
                        alert('You need at least 1 Gold Frisbee!');
                        return;
                    }
                    playerData.resources.gold -= 1;
                    playerData.resources.silver = (playerData.resources.silver || 0) + 5;
                    saveDummyKillerState && saveDummyKillerState();
                    alert('Converted 1 Gold to 5 Silver Frisbees!');
                };
            }

            // --- Rainbow to Gold Converter ---
            const convertRainbowBtn = document.getElementById('convertRainbowBtn');
            if (convertRainbowBtn) {
                convertRainbowBtn.onclick = function() {
                    let rainbow = 0;
                    if (playerData.resources && typeof playerData.resources.rainbow === 'number') rainbow = playerData.resources.rainbow;
                    if (rainbow < 1) {
                        alert('You need at least 1 Rainbow Frisbee!');
                        return;
                    }
                    playerData.resources.rainbow -= 1;
                    playerData.resources.gold = (playerData.resources.gold || 0) + 5;
                    saveDummyKillerState && saveDummyKillerState();
                    alert('Converted 1 Rainbow to 5 Gold Frisbees!');
                };
            }
        // --- Persistence helpers ---
        function saveDummyKillerState() {
            const state = {
                money: dk_money,
                weapons: dk_weapons,
                inventory: dk_inventory,
                equipped: dk_equipped
            };
            localStorage.setItem('dummyKillerState', JSON.stringify(state));
        }
        function loadDummyKillerState() {
            const raw = localStorage.getItem('dummyKillerState');
            if (!raw) return false;
            try {
                const state = JSON.parse(raw);
                if (typeof state.money === 'number') dk_money = state.money;
                if (Array.isArray(state.weapons)) dk_weapons = state.weapons;
                if (Array.isArray(state.inventory)) dk_inventory = state.inventory;
                if (state.equipped !== undefined) dk_equipped = state.equipped;
                return true;
            } catch (e) { return false; }
        }
    // --- State ---
    let dk_money = 0;
    let dk_dummyHp = 100;
    let dk_weapons = [];
    let dk_inventory = [];
    let dk_equipped = null;
    const dk_shopList = document.getElementById('shopList');
    const dk_inventoryList = document.getElementById('inventoryList');
    const dk_moneyEl = document.getElementById('money');
    const dk_dummyHpEl = document.getElementById('dummyHp');
    const dk_stabBtn = document.getElementById('stabBtn');
    const dk_shootBtn = document.getElementById('shootBtn');

    // --- Weapon Generation ---
    function randomWeaponName(type) {
        const melee = ['Stick', 'Knife', 'Bat', 'Sword', 'Axe', 'Hammer', 'Pipe', 'Shovel', 'Katana', 'Chainsaw', 'Mace', 'Club', 'Dagger', 'Spoon', 'Frying Pan', 'Crowbar', 'Wrench', 'Scythe', 'Pitchfork', 'Golf Club', 'Plunger', 'Ruler', 'Toothbrush', 'Umbrella', 'Banana', 'Chicken Leg', 'Sock', 'Brick', 'Bone', 'Plank', 'Cane', 'Antler', 'Trophy', 'Cactus', 'Drumstick', 'Tennis Racket', 'Ladle', 'Rolling Pin', 'Chopstick', 'Spatula', 'Broom', 'Sledge', 'Cleaver', 'Taser', 'Poker', 'Sickle', 'Saber', 'Rapier', 'Halberd', 'Spear'];
        const ranged = ['Slingshot', 'Pistol', 'Bow', 'Crossbow', 'Rifle', 'Shotgun', 'Laser Gun', 'Water Gun', 'Paintball Gun', 'Nerf Gun', 'Dart Gun', 'BB Gun', 'Ray Gun', 'Cannon', 'Bazooka', 'Boomerang', 'Throwing Knife', 'Shuriken', 'Boomstick', 'Pebble Gun', 'Rubber Band Gun', 'Snowball', 'Tomato', 'Egg', 'Paper Airplane', 'Bottle Rocket', 'Firework', 'Sling', 'Blowgun', 'Spitball Straw', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang', 'Boomerang'];
        return type === 'melee' ? melee[Math.floor(Math.random() * melee.length)] : ranged[Math.floor(Math.random() * ranged.length)];
    }
    function generateWeapons() {
        let weapons = [];
        for (let i = 0; i < 50; i++) {
            // Melee
            let dmg = Math.floor(2 + Math.pow(i + 1, 1.15));
            let price = Math.floor(10 + Math.pow(i + 1, 2.1));
            weapons.push({
                id: 'melee' + i,
                name: randomWeaponName('melee'),
                type: 'melee',
                damage: dmg,
                price: price,
            });
        }
        for (let i = 0; i < 50; i++) {
            // Ranged
            let dmg = Math.floor(3 + Math.pow(i + 1, 1.18));
            let price = Math.floor(20 + Math.pow(i + 1, 2.18));
            weapons.push({
                id: 'ranged' + i,
                name: randomWeaponName('ranged'),
                type: 'ranged',
                damage: dmg,
                price: price,
            });
        }
        // Shuffle and sort by damage
        weapons = weapons.sort(() => Math.random() - 0.5).sort((a, b) => a.damage - b.damage);
        return weapons;
    }

    // --- Shop Rendering ---
    function renderShop() {
        dk_shopList.innerHTML = '';
        dk_weapons.forEach(w => {
            if (dk_inventory.find(i => i.id === w.id)) return; // skip owned
            const li = document.createElement('li');
            li.innerHTML = `<b>${w.name}</b> (${w.type}) - Dmg: ${w.damage} - $${w.price} <button>Buy</button>`;
            li.querySelector('button').onclick = () => buyWeapon(w);
            dk_shopList.appendChild(li);
        });
    }

    // --- Inventory Rendering ---
    function renderInventory() {
        dk_inventoryList.innerHTML = '';
        dk_inventory.forEach((w, idx) => {
            const li = document.createElement('li');
            li.innerHTML = `<b>${w.name}</b> (${w.type}) - Dmg: ${w.damage} <button${dk_equipped === w.id ? ' disabled' : ''}>Equip</button>`;
            li.querySelector('button').onclick = () => equipWeapon(w.id);
            if (dk_equipped === w.id) li.style.fontWeight = 'bold';
            dk_inventoryList.appendChild(li);
        });
    }

    // --- Buy/Equip Logic ---
    function buyWeapon(w) {
        if (dk_money < w.price) return alert('Not enough money!');
        dk_money -= w.price;
        dk_inventory.push(w);
        equipWeapon(w.id);
        renderShop();
        renderInventory();
        updateMoney();
        saveDummyKillerState();
    }
    function equipWeapon(id) {
        dk_equipped = id;
        renderInventory();
        saveDummyKillerState();
    }

    // --- Attack Logic ---
    function attack(type) {
        if (!dk_equipped) return alert('Equip a weapon!');
        const weapon = dk_inventory.find(w => w.id === dk_equipped && w.type === type);
        if (!weapon) return alert('No equipped ' + type + ' weapon!');
        // Dummy never dies, always allow attack
        dk_money += weapon.damage;
        updateMoney();
        updateDummyHp();
        drawDummyBlood();
        saveDummyKillerState();
    }

    // --- UI Updates ---
    function updateMoney() {
        dk_moneyEl.textContent = dk_money;
    }
    function updateDummyHp() {
        dk_dummyHpEl.textContent = '∞';
    }

    // --- Blood Effect ---
    function drawDummyBlood() {
        const canvas = document.getElementById('dummyCanvas');
        const ctx = canvas.getContext('2d');
        ctx.save();
        ctx.fillStyle = 'red';
        for (let i = 0; i < 8; i++) {
            const x = 150 + Math.random() * 60 - 30;
            const y = 200 + Math.random() * 40 - 20;
            ctx.beginPath();
            ctx.arc(x, y, 6 + Math.random() * 8, 0, 2 * Math.PI);
            ctx.globalAlpha = 0.5 + Math.random() * 0.5;
            ctx.fill();
        }
        ctx.restore();
    }

    // --- Button Events ---
    dk_stabBtn.onclick = () => attack('melee');
    dk_shootBtn.onclick = () => attack('ranged');

    // --- Init ---
    function initDummyKiller() {
        if (!loadDummyKillerState()) {
            dk_money = 50;
            dk_dummyHp = 1000000000;
            dk_weapons = generateWeapons();
            dk_inventory = [];
            dk_equipped = null;
            saveDummyKillerState();
        }
        renderShop();
        renderInventory();
        updateMoney();
        updateDummyHp();
    }
    initDummyKiller();
}
// Game state
let stats = {
    rainbow: 0,
    gold: 0,
    silver: 0,
    bronze: 0
};

let playerData = {
    level: 1,
    currentXP: 0,
    xpForNextLevel: 50,
    inventory: { small: 0, medium: 0, huge: 0, mega: 0, ultra: 0 },
    resources: { wobJuice: 0, pureWobJuice: 0, wobCore: 0, bronzeOre: 0, silverOre: 0, goldOre: 0, meat: 0 },
    unlocked: { d100: false, adorableWobs: false },
    dog: { level: 1 },
    rollsPerDayUpgrade: 0,
    missions: {
        date: '',
        easy: { completed: false, progress: 0 },
        medium: { completed: false, progress: 0 },
        hard: { completed: false, progress: 0 }
    },
    achievements: {
        date: '',
        streaks: { ultima: 0, gold: 0 },
        list: []
    },
    pets: { owned: {}, active: null },
    storage: { ultima: 0 },
    logs: [],
    space: {
        inSpace: false,
        missiles: 15,
        bullets: 100,
        bombs: 3,
        ships: [],
        asteroids: [],
        mission: null,
        missionCompleted: false,
        timerEndsAt: null,
        nextAsteroidAt: null,
        nextRailAt: null,
        currentCluster: null,
        landedPlanet: null,
        exploring: false
    }
};

const MAX_ROLLS_PER_DAY = 20;
const XP_REWARDS = {
    rainbow: 30,
    gold: 20,
    silver: 5,
    bronze: 1,
    scrambledown: 0,
    death: -100
};
const SHOP_UNLOCK_LEVEL = 3;
const SHOP_ITEMS = {
    small: { id: 'small', type: 'xpWob', name: 'Small XP Wob', cost: { gold: 5 }, xp: 100, buttonId: 'buySmall' },
    smallBronze: { id: 'smallBronze', type: 'xpWob', name: 'Small XP Wob', cost: { bronze: 100 }, xp: 100, buttonId: 'buySmallBronze' },
    smallSilver: { id: 'smallSilver', type: 'xpWob', name: 'Small XP Wob', cost: { silver: 50 }, xp: 100, buttonId: 'buySmallSilver' },
    medium: { id: 'medium', type: 'xpWob', name: 'Medium XP Wob', cost: { gold: 20 }, xp: 250, buttonId: 'buyMedium' },
    huge: { id: 'huge', type: 'xpWob', name: 'Huge XP Wob', cost: { rainbow: 5 }, xp: 500, buttonId: 'buyHuge' },
    mega: { id: 'mega', type: 'xpWob', name: 'Mega XP Wob', cost: { ultima: 3 }, xp: 750, buttonId: 'buyMega' },
    ultra: { id: 'ultra', type: 'xpWob', name: 'Ultra XP Wob', cost: { wobCore: 5 }, xp: 1000, buttonId: 'buyUltra' },
    d100: { id: 'd100', type: 'unlock', name: 'D100 Die', cost: { rainbow: 15, wobJuice: 20 }, buttonId: 'buyD100' },
    rocketCat: { id: 'rocketCat', type: 'pet', petId: 'rocketCat', name: 'Rocket Cat', cost: { gold: 10, wobJuice: 2 }, buttonId: 'buyRocketCat' },
    forgeMole: { id: 'forgeMole', type: 'pet', petId: 'forgeMole', name: 'Forge Mole', cost: { silver: 25, wobCore: 1 }, buttonId: 'buyForgeMole' },
    courierOwl: { id: 'courierOwl', type: 'pet', petId: 'courierOwl', name: 'Courier Owl', cost: { silver: 40, gold: 5 }, buttonId: 'buyCourierOwl' },
    bubbleAxolotl: { id: 'bubbleAxolotl', type: 'pet', petId: 'bubbleAxolotl', name: 'Bubble Axolotl', cost: { wobJuice: 6, bronze: 200 }, buttonId: 'buyBubbleAxolotl' },
    meteorGecko: { id: 'meteorGecko', type: 'pet', petId: 'meteorGecko', name: 'Meteor Gecko', cost: { rainbow: 6, wobJuice: 4 }, buttonId: 'buyMeteorGecko' },
    archivistRaccoon: { id: 'archivistRaccoon', type: 'pet', petId: 'archivistRaccoon', name: 'Archivist Raccoon', cost: { gold: 12, silver: 30 }, buttonId: 'buyArchivistRaccoon' },
    thunderRabbit: { id: 'thunderRabbit', type: 'pet', petId: 'thunderRabbit', name: 'Thunder Rabbit', cost: { bronze: 150, gold: 8 }, buttonId: 'buyThunderRabbit' },
    holoCrow: { id: 'holoCrow', type: 'pet', petId: 'holoCrow', name: 'Holo Crow', cost: { rainbow: 2, gold: 15 }, buttonId: 'buyHoloCrow' },
    petCoop: { id: 'petCoop', type: 'petUpgrade', name: 'Pet Coop', cost: { gold: 20, wobJuice: 5 }, buttonId: 'buyPetCoop' }
};
const WOB_LAB_UNLOCK_LEVEL = 20;
const SMELTER_UNLOCK_LEVEL = 20;
const MISSIONS_UNLOCK_LEVEL = 30;

const MISSIONS = {
    easy: { id: 'easy', name: 'Easy Mission', description: 'Catch 5 Bronze in a row', target: 5, type: 'bronze', reward: 50 },
    medium: { id: 'medium', name: 'Medium Mission', description: 'Catch 8 Silvers in a row', target: 8, type: 'silver', reward: 100 },
    hard: { id: 'hard', name: 'Hard Mission', description: 'Catch 2 Golds in a row OR 1 Rainbow', target: 2, type: 'gold_or_rainbow', reward: 200 }
};

// Space system
const SPACE_UNLOCK_LEVEL = SHOP_UNLOCK_LEVEL;
const SPACE_MISSION_REWARD = 100;
const SPACE_TIMER_MS = 3 * 60 * 1000;
const SPACE_ENEMY_COUNT = 3;
const SPACE_SHIP_HEALTH = 3;
const SPACE_MISSILE_DAMAGE = 1;
const SPACE_BULLET_DAMAGE = SPACE_SHIP_HEALTH / 10; // 10 bullet hits to kill
const SPACE_RAIL_DAMAGE_PRIMARY = 2;
const SPACE_RAIL_DAMAGE_SECONDARY = 1;
const SPACE_RAIL_COOLDOWN_MS = 8000;
const HYPERDRIVE_COST = 10; // gold frisbees per jump
const SPACE_ENEMY_FIRE_MS = 10 * 1000;
const SPACE_ASTEROID_INTERVAL_MS = 60 * 1000;
const SPACE_ASTEROID_COUNT = 5;
const SPACE_MISSION_TEMPLATES = [
    'Destroy the incoming fleet of 3 enemy ships.',
    'Protect Zeke from the next wave of raiders.',
    'Clear the sector by eliminating hostile scouts.'
];

const ACHIEVEMENT_REWARD = 50;
const ACHIEVEMENT_POOL = [
    { id: 'doubleUltima', name: 'Back-to-Back Ultimas', description: 'Get two Ultima frisbees in a row', type: 'ultimaStreak', target: 2, reward: 500 },
    { id: 'rainbowCollector', name: 'Rainbow Collector', description: 'Catch 3 rainbows in a day', type: 'rainbow', target: 3, reward: 200 },
    { id: 'goldRush', name: 'Gold Rush', description: 'Catch 4 golds in a row', type: 'goldStreak', target: 4, reward: 220 },
    { id: 'tipteTopper', name: 'Tipte Topper', description: 'Trigger Tipte Top 3 times', type: 'tipteTop', target: 3, reward: 180 },
    { id: 'dogTrainer', name: 'Dog Trainer', description: 'Level up your dog 3 times in a day', type: 'dogLevel', target: 3, reward: 180 },
    { id: 'smeltMaster', name: 'Smelt Master', description: 'Perform 5 smelts in a day', type: 'smelt', target: 5, reward: 160 },
    { id: 'silverSurge', name: 'Silver Surge', description: 'Catch 12 silvers', type: 'silverCount', target: 12, reward: 140 },
    { id: 'bronzeMountain', name: 'Bronze Mountain', description: 'Catch 25 bronze', type: 'bronzeCount', target: 25, reward: 120 },
    { id: 'bigSpender', name: 'Big Spender', description: 'Buy 5 shop items', type: 'purchaseCount', target: 5, reward: 150 },
    { id: 'coreSmith', name: 'Core Smith', description: 'Smelt 3 wob cores', type: 'coreCraft', target: 3, reward: 220 },
    { id: 'juiceBrewer', name: 'Juice Brewer', description: 'Make 20 wob juice', type: 'wobJuiceMake', target: 20, reward: 130 },
    { id: 'petPal', name: 'Pet Pal', description: 'Pet the dog 5 times', type: 'petDog', target: 5, reward: 150 },
    { id: 'adorableFan', name: 'Adorable Fan', description: 'Pet the Adorable Wob 3 times', type: 'petAdorable', target: 3, reward: 200 }
];

const DOG_BREEDS = [
    // 1-2
    { level: 1, name: 'Golden Retriever Puppy', emoji: '🐶' },
    { level: 2, name: 'Golden Retriever', emoji: '🐕' },
    // 3-4
    { level: 3, name: 'Dalmatian Puppy', emoji: '🐕' },
    { level: 4, name: 'Dalmatian', emoji: '🐕' },
    // 5-6
    { level: 5, name: 'Husky Puppy', emoji: '🐶' },
    { level: 6, name: 'Husky', emoji: '🐕' },
    // 7-8
    { level: 7, name: 'Bulldog Puppy', emoji: '🐶' },
    { level: 8, name: 'Bulldog', emoji: '🐕' },
    // 9-10
    { level: 9, name: 'Labrador Puppy', emoji: '🐶' },
    { level: 10, name: 'Labrador', emoji: '🐕' },
    // 11-12
    { level: 11, name: 'German Shepherd Puppy', emoji: '🐶' },
    { level: 12, name: 'German Shepherd', emoji: '🐕' },
    // 13-14
    { level: 13, name: 'Poodle Puppy', emoji: '🐶' },
    { level: 14, name: 'Poodle', emoji: '🐩' },
    // 15-16
    { level: 15, name: 'Beagle Puppy', emoji: '🐶' },
    { level: 16, name: 'Beagle', emoji: '🐕' },
    // 17-18
    { level: 17, name: 'Dachshund Puppy', emoji: '🐶' },
    { level: 18, name: 'Dachshund', emoji: '🐕' },
    // 19-20
    { level: 19, name: 'Corgi Puppy', emoji: '🐶' },
    { level: 20, name: 'Corgi', emoji: '🐕' },
    // 21-22
    { level: 21, name: 'Shiba Inu Puppy', emoji: '🐶' },
    { level: 22, name: 'Shiba Inu', emoji: '🐕' },
    // 23-24
    { level: 23, name: 'Pug Puppy', emoji: '🐶' },
    { level: 24, name: 'Pug', emoji: '🐕' },
    // 25-26
    { level: 25, name: 'Bernese Mountain Dog Puppy', emoji: '🐶' },
    { level: 26, name: 'Bernese Mountain Dog', emoji: '🐕' },
    // 27-28
    { level: 27, name: 'Boxer Puppy', emoji: '🐶' },
    { level: 28, name: 'Boxer', emoji: '🐕' },
    // 29-30
    { level: 29, name: 'Chihuahua Puppy', emoji: '🐶' },
    { level: 30, name: 'Chihuahua', emoji: '🐕' },
    // 31-32
    { level: 31, name: 'Great Dane Puppy', emoji: '🐶' },
    { level: 32, name: 'Great Dane', emoji: '🐕' },
    // 33-34
    { level: 33, name: 'Pomeranian Puppy', emoji: '🐶' },
    { level: 34, name: 'Pomeranian', emoji: '🐕' },
    // 35-36
    { level: 35, name: 'Saint Bernard Puppy', emoji: '🐶' },
    { level: 36, name: 'Saint Bernard', emoji: '🐕' },
    // 37-38
    { level: 37, name: 'Collie Puppy', emoji: '🐶' },
    { level: 38, name: 'Collie', emoji: '🐕' },
    // 39-40
    { level: 39, name: 'Pekingese Puppy', emoji: '🐶' },
    { level: 40, name: 'Pekingese', emoji: '🐕' },
    // 41-42
    { level: 41, name: 'Maltese Puppy', emoji: '🐶' },
    { level: 42, name: 'Maltese', emoji: '🐕' },
    // 43-44
    { level: 43, name: 'Yorkshire Terrier Puppy', emoji: '🐶' },
    { level: 44, name: 'Yorkshire Terrier', emoji: '🐕' },
    // 45-46
    { level: 45, name: 'Cavalier King Charles Puppy', emoji: '🐶' },
    { level: 46, name: 'Cavalier King Charles', emoji: '🐕' },
    // 47-48
    { level: 47, name: 'Rottweiler Puppy', emoji: '🐶' },
    { level: 48, name: 'Rottweiler', emoji: '🐕' },
    // 49-50
    { level: 49, name: 'Akita Puppy', emoji: '🐶' },
    { level: 50, name: 'Akita', emoji: '🐕' },
    // 51-52
    { level: 51, name: 'Samoyed Puppy', emoji: '🐶' },
    { level: 52, name: 'Samoyed', emoji: '🐕' },
    // 53-54
    { level: 53, name: 'Greyhound Puppy', emoji: '🐶' },
    { level: 54, name: 'Greyhound', emoji: '🐕' },
    // 55-56
    { level: 55, name: 'Doberman Pinscher Puppy', emoji: '🐶' },
    { level: 56, name: 'Doberman Pinscher', emoji: '🐕' },
    // 57-58
    { level: 57, name: 'Springer Spaniel Puppy', emoji: '🐶' },
    { level: 58, name: 'Springer Spaniel', emoji: '🐕' },
    // 59-60
    { level: 59, name: 'Cocker Spaniel Puppy', emoji: '🐶' },
    { level: 60, name: 'Cocker Spaniel', emoji: '🐕' },
    // 61-62
    { level: 61, name: 'Australian Shepherd Puppy', emoji: '🐶' },
    { level: 62, name: 'Australian Shepherd', emoji: '🐕' },
    // 63-64
    { level: 63, name: 'Siberian Husky Puppy', emoji: '🐶' },
    { level: 64, name: 'Siberian Husky', emoji: '🐕' },
    // 65-66
    { level: 65, name: 'Afghan Hound Puppy', emoji: '🐶' },
    { level: 66, name: 'Afghan Hound', emoji: '🐕' },
    // 67-68
    { level: 67, name: 'Bloodhound Puppy', emoji: '🐶' },
    { level: 68, name: 'Bloodhound', emoji: '🐕' },
    // 69-70
    { level: 69, name: 'Boxer Mix Puppy', emoji: '🐶' },
    { level: 70, name: 'Boxer Mix', emoji: '🐕' },
    // 71-72
    { level: 71, name: 'Pitbull Puppy', emoji: '🐶' },
    { level: 72, name: 'Pitbull', emoji: '🐕' },
    // 73-74
    { level: 73, name: 'Pinscher Puppy', emoji: '🐶' },
    { level: 74, name: 'Pinscher', emoji: '🐕' },
    // 75-76
    { level: 75, name: 'Papillon Puppy', emoji: '🐶' },
    { level: 76, name: 'Papillon', emoji: '🐕' },
    // 77-78
    { level: 77, name: 'Schnauzer Puppy', emoji: '🐶' },
    { level: 78, name: 'Schnauzer', emoji: '🐕' },
    // 79-80
    { level: 79, name: 'Sharpei Puppy', emoji: '🐶' },
    { level: 80, name: 'Sharpei', emoji: '🐕' },
    // 81-82
    { level: 81, name: 'Newfoundland Puppy', emoji: '🐶' },
    { level: 82, name: 'Newfoundland', emoji: '🐕' },
    // 83-84
    { level: 83, name: 'Tibetan Mastiff Puppy', emoji: '🐶' },
    { level: 84, name: 'Tibetan Mastiff', emoji: '🐕' },
    // 85-86
    { level: 85, name: 'Basset Hound Puppy', emoji: '🐶' },
    { level: 86, name: 'Basset Hound', emoji: '🐕' },
    // 87-88
    { level: 87, name: 'Rhodesian Ridgeback Puppy', emoji: '🐶' },
    { level: 88, name: 'Rhodesian Ridgeback', emoji: '🐕' },
    // 89-90
    { level: 89, name: 'Belgian Shepherd Puppy', emoji: '🐶' },
    { level: 90, name: 'Belgian Shepherd', emoji: '🐕' },
    // 91-92
    { level: 91, name: 'border collie Puppy', emoji: '🐶' },
    { level: 92, name: 'Weimaraner', emoji: '🐕' },
    // 93-94
    { level: 93, name: 'Rhodesian Lion Dog Puppy', emoji: '🐶' },
    { level: 94, name: 'Rhodesian Lion Dog', emoji: '🐕' },
    // 95-96
    { level: 95, name: 'Phoenix Dog Puppy', emoji: '🐉' },
    { level: 96, name: 'Phoenix Dog', emoji: '🔥' },
    // 97-98
    { level: 97, name: 'Celestial Dog Puppy', emoji: '✨' },
    { level: 98, name: 'Celestial Dog', emoji: '⭐' },
    // 99-100
    { level: 99, name: 'Galaxy Dog Puppy', emoji: '🌌' },
    { level: 100, name: 'Ultra Dog', emoji: '👑' }
    ,
    // 101-120
    { level: 101, name: 'Aurora Pup', emoji: '✨' },
    { level: 102, name: 'Aurora Hound', emoji: '✨' },
    { level: 103, name: 'Nebula Pup', emoji: '🌠' },
    { level: 104, name: 'Nebula Hound', emoji: '🌠' },
    { level: 105, name: 'Comet Pup', emoji: '☄️' },
    { level: 106, name: 'Comet Hound', emoji: '☄️' },
    { level: 107, name: 'Quasar Pup', emoji: '💫' },
    { level: 108, name: 'Quasar Hound', emoji: '💫' },
    { level: 109, name: 'Nova Pup', emoji: '🟣' },
    { level: 110, name: 'Nova Hound', emoji: '🟣' },
    { level: 111, name: 'Dawn Pup', emoji: '🌅' },
    { level: 112, name: 'Dawn Hound', emoji: '🌅' },
    { level: 113, name: 'Dusk Pup', emoji: '🌇' },
    { level: 114, name: 'Dusk Hound', emoji: '🌇' },
    { level: 115, name: 'Auric Pup', emoji: '🥇' },
    { level: 116, name: 'Auric Hound', emoji: '🥇' },
    { level: 117, name: 'Silverline Pup', emoji: '🥈' },
    { level: 118, name: 'Silverline Hound', emoji: '🥈' },
    { level: 119, name: 'Bronzeleaf Pup', emoji: '🥉' },
    { level: 120, name: 'Bronzeleaf Hound', emoji: '🥉' },
    // 121-140
    { level: 121, name: 'Starlit Pup', emoji: '⭐' },
    { level: 122, name: 'Starlit Hound', emoji: '⭐' },
    { level: 123, name: 'Moondrop Pup', emoji: '🌙' },
    { level: 124, name: 'Moondrop Hound', emoji: '🌙' },
    { level: 125, name: 'Solar Pup', emoji: '🌞' },
    { level: 126, name: 'Solar Hound', emoji: '🌞' },
    { level: 127, name: 'Gale Pup', emoji: '💨' },
    { level: 128, name: 'Gale Hound', emoji: '💨' },
    { level: 129, name: 'Ember Pup', emoji: '🔥' },
    { level: 130, name: 'Ember Hound', emoji: '🔥' },
    { level: 131, name: 'Frost Pup', emoji: '❄️' },
    { level: 132, name: 'Frost Hound', emoji: '❄️' },
    { level: 133, name: 'Tide Pup', emoji: '🌊' },
    { level: 134, name: 'Tide Hound', emoji: '🌊' },
    { level: 135, name: 'Stone Pup', emoji: '🪨' },
    { level: 136, name: 'Stone Hound', emoji: '🪨' },
    { level: 137, name: 'Bloom Pup', emoji: '🌸' },
    { level: 138, name: 'Bloom Hound', emoji: '🌸' },
    { level: 139, name: 'Thorn Pup', emoji: '🌵' },
    { level: 140, name: 'Thorn Hound', emoji: '🌵' },
    // 141-160
    { level: 141, name: 'Quartz Pup', emoji: '💎' },
    { level: 142, name: 'Quartz Hound', emoji: '💎' },
    { level: 143, name: 'Obsidian Pup', emoji: '⚫' },
    { level: 144, name: 'Obsidian Hound', emoji: '⚫' },
    { level: 145, name: 'Nimbus Pup', emoji: '☁️' },
    { level: 146, name: 'Nimbus Hound', emoji: '☁️' },
    { level: 147, name: 'Aurora Corgi Pup', emoji: '🐶' },
    { level: 148, name: 'Aurora Corgi', emoji: '🐕' },
    { level: 149, name: 'Zen Pup', emoji: '🧘' },
    { level: 150, name: 'Zen Hound', emoji: '🧘' },
    { level: 151, name: 'Cipher Pup', emoji: '🔢' },
    { level: 152, name: 'Cipher Hound', emoji: '🔢' },
    { level: 153, name: 'Circuit Pup', emoji: '🔌' },
    { level: 154, name: 'Circuit Hound', emoji: '🔌' },
    { level: 155, name: 'Echo Pup', emoji: '🔊' },
    { level: 156, name: 'Echo Hound', emoji: '🔊' },
    { level: 157, name: 'Pulse Pup', emoji: '❤️' },
    { level: 158, name: 'Pulse Hound', emoji: '❤️' },
    { level: 159, name: 'Glitch Pup', emoji: '🖥️' },
    { level: 160, name: 'Glitch Hound', emoji: '🖥️' },
    // 161-180
    { level: 161, name: 'Prism Pup', emoji: '🔮' },
    { level: 162, name: 'Prism Hound', emoji: '🔮' },
    { level: 163, name: 'Rune Pup', emoji: '📜' },
    { level: 164, name: 'Rune Hound', emoji: '📜' },
    { level: 165, name: 'Forge Pup', emoji: '⚒️' },
    { level: 166, name: 'Forge Hound', emoji: '⚒️' },
    { level: 167, name: 'Harbor Pup', emoji: '⚓' },
    { level: 168, name: 'Harbor Hound', emoji: '⚓' },
    { level: 169, name: 'Ridge Pup', emoji: '⛰️' },
    { level: 170, name: 'Ridge Hound', emoji: '⛰️' },
    { level: 171, name: 'Lantern Pup', emoji: '🏮' },
    { level: 172, name: 'Lantern Hound', emoji: '🏮' },
    { level: 173, name: 'Grove Pup', emoji: '🌳' },
    { level: 174, name: 'Grove Hound', emoji: '🌳' },
    { level: 175, name: 'Mistral Pup', emoji: '🍃' },
    { level: 176, name: 'Mistral Hound', emoji: '🍃' },
    { level: 177, name: 'Vivid Pup', emoji: '🎨' },
    { level: 178, name: 'Vivid Hound', emoji: '🎨' },
    { level: 179, name: 'Harlequin Pup', emoji: '🎭' },
    { level: 180, name: 'Harlequin Hound', emoji: '🎭' },
    // 181-200
    { level: 181, name: 'Mythic Pup', emoji: '🦄' },
    { level: 182, name: 'Mythic Hound', emoji: '🦄' },
    { level: 183, name: 'Titan Pup', emoji: '🛡️' },
    { level: 184, name: 'Titan Hound', emoji: '🛡️' },
    { level: 185, name: 'Phoenix Pup', emoji: '🔥' },
    { level: 186, name: 'Phoenix Hound', emoji: '🔥' },
    { level: 187, name: 'Celestial Pup', emoji: '⭐' },
    { level: 188, name: 'Celestial Hound', emoji: '⭐' },
    { level: 189, name: 'Cosmic Pup', emoji: '🌌' },
    { level: 190, name: 'Cosmic Hound', emoji: '🌌' },
    { level: 191, name: 'Eclipse Pup', emoji: '🌑' },
    { level: 192, name: 'Eclipse Hound', emoji: '🌑' },
    { level: 193, name: 'Auric Titan Pup', emoji: '🏅' },
    { level: 194, name: 'Auric Titan Hound', emoji: '🏅' },
    { level: 195, name: 'Singularity Pup', emoji: '🌀' },
    { level: 196, name: 'Singularity Hound', emoji: '🌀' },
    { level: 197, name: 'Quantum Pup', emoji: '⚛️' },
    { level: 198, name: 'Quantum Hound', emoji: '⚛️' },
    { level: 199, name: 'Transcendent Pup', emoji: '👑' },
    { level: 200, name: 'Transcendent Hound', emoji: '👑' }
];

const PET_IDEAS = [
    {
        id: 'rocketCat',
        name: 'Rocket Cat',
        icon: '🐱🚀',
        role: 'Lucky scout',
        perk: 'Idea: 5% chance to upgrade bronze catches into silver when adopted.',
        unlock: 'Suggested unlock: Level 5 + 3 🧪',
        cost: { gold: 10, wobJuice: 2 }
    },
    {
        id: 'forgeMole',
        name: 'Forge Mole',
        icon: '🦡✨',
        role: 'Smelter buddy',
        perk: 'Idea: Smelting 5 silver could refund 1 extra silver once per day.',
        unlock: 'Suggested unlock: Level 12 + 1 wob core',
        cost: { silver: 25, wobCore: 1 }
    },
    {
        id: 'courierOwl',
        name: 'Courier Owl',
        icon: '🦉📜',
        role: 'Daily messenger',
        perk: 'Idea: First roll of the day grants +1 bonus roll and +25 XP.',
        unlock: 'Suggested unlock: Level 18 + 10 🥈',
        cost: { silver: 40, gold: 5 }
    },
    {
        id: 'bubbleAxolotl',
        name: 'Bubble Axolotl',
        icon: '🫧🦎',
        role: 'XP bubbler',
        perk: 'Idea: 10% chance your next XP Wob use is doubled.',
        unlock: 'Suggested unlock: Level 22 + 8 wob juice',
        cost: { wobJuice: 6, bronze: 200 }
    },
    {
        id: 'meteorGecko',
        name: 'Meteor Gecko',
        icon: '🪐🦎',
        role: 'Space spotter',
        perk: 'Idea: Entering space missions grants +1 missile and +10 bullets.',
        unlock: 'Suggested unlock: Level 30 + 3 🌈',
        cost: { rainbow: 6, wobJuice: 4 }
    },
    {
        id: 'archivistRaccoon',
        name: 'Archivist Raccoon',
        icon: '🦝📚',
        role: 'Log keeper',
        perk: 'Idea: First event logged each day pays +40 XP.',
        unlock: 'Suggested unlock: Level 8 + 5 🥇',
        cost: { gold: 12, silver: 30 }
    },
    {
        id: 'thunderRabbit',
        name: 'Thunder Rabbit',
        icon: '⚡️🐇',
        role: 'Crit sprinter',
        perk: 'Idea: First 3 rolls each day have a tiny rainbow chance boost.',
        unlock: 'Suggested unlock: Level 10 + 150 🥉',
        cost: { bronze: 150, gold: 8 }
    },
    {
        id: 'holoCrow',
        name: 'Holo Crow',
        icon: '🪶✨',
        role: 'Copycat',
        perk: 'Idea: Once per day, duplicate your highest catch.',
        unlock: 'Suggested unlock: Level 18 + 2 🌈',
        cost: { rainbow: 2, gold: 15 }
    }
];

function getDogBreed(level) {
    const breed = DOG_BREEDS.find(b => b.level === level);
    return breed || DOG_BREEDS[0];
}

// DOM elements
const dice = document.getElementById('dice');
const rollButton = document.getElementById('rollButton');
const result = document.getElementById('result');
const rainbowCount = document.getElementById('rainbowCount');
const goldCount = document.getElementById('goldCount');
const silverCount = document.getElementById('silverCount');
const bronzeCount = document.getElementById('bronzeCount');
const rollsRemaining = document.getElementById('rollsRemaining');
const rollsCount = document.getElementById('rollsCount');
const currentLevel = document.getElementById('currentLevel');
const xpBar = document.getElementById('xpBar');
const xpText = document.getElementById('xpText');
const shopEl = document.getElementById('shop');
const shopSubtitle = document.getElementById('shopSubtitle');
const buySmallBtn = document.getElementById('buySmall');
const buySmallBronzeBtn = document.getElementById('buySmallBronze');
const buySmallSilverBtn = document.getElementById('buySmallSilver');
const buyMediumBtn = document.getElementById('buyMedium');
const buyHugeBtn = document.getElementById('buyHuge');
const buyMegaBtn = document.getElementById('buyMega');
const buyUltraBtn = document.getElementById('buyUltra');
const buyD100Btn = document.getElementById('buyD100');
const buyRocketCatBtn = document.getElementById('buyRocketCat');
const buyForgeMoleBtn = document.getElementById('buyForgeMole');
const buyCourierOwlBtn = document.getElementById('buyCourierOwl');
const buyBubbleAxolotlBtn = document.getElementById('buyBubbleAxolotl');
const buyMeteorGeckoBtn = document.getElementById('buyMeteorGecko');
const buyArchivistRaccoonBtn = document.getElementById('buyArchivistRaccoon');
const buyThunderRabbitBtn = document.getElementById('buyThunderRabbit');
const buyHoloCrowBtn = document.getElementById('buyHoloCrow');
const buyPetCoopBtn = document.getElementById('buyPetCoop');
const invSmall = document.getElementById('invSmall');
const invMedium = document.getElementById('invMedium');
const invHuge = document.getElementById('invHuge');
const invMega = document.getElementById('invMega');
const invUltra = document.getElementById('invUltra');
const useSmallBtn = document.getElementById('useSmall');
const useMediumBtn = document.getElementById('useMedium');
const useHugeBtn = document.getElementById('useHuge');
const useMegaBtn = document.getElementById('useMega');
const useUltraBtn = document.getElementById('useUltra');
const useAllWobsBtn = document.getElementById('useAllWobs');
const rollD100Button = document.getElementById('rollD100Button');
const dogPanel = document.getElementById('dogPanel');
const dogDisplay = document.getElementById('dogDisplay');
const dogLevel = document.getElementById('dogLevel');
const dogBreed = document.getElementById('dogBreed');
const dogCost = document.getElementById('dogCost');
const levelUpDogBtn = document.getElementById('levelUpDogBtn');
const petDogBtn = document.getElementById('petDogBtn');
const petAdorableBtn = document.getElementById('petAdorableBtn');
// Secondary dog panel DOM
const dogPanel2 = document.getElementById('dogPanel2');
const dogDisplay2 = document.getElementById('dogDisplay2');
const dogLevel2 = document.getElementById('dogLevel2');
const dogBreed2 = document.getElementById('dogBreed2');
const dogCost2 = document.getElementById('dogCost2');
const levelUpDogBtn2 = document.getElementById('levelUpDogBtn2');
const petDogBtn2 = document.getElementById('petDogBtn2');
const feedDogMeatBtn2 = document.getElementById('feedDogMeatBtn2');
const prestigeButton = document.getElementById('prestigeButton');
// Wob Lab DOM
const wobLabEl = document.getElementById('wobLab');
const labSubtitle = document.getElementById('labSubtitle');
const wobJuiceCount = document.getElementById('wobJuiceCount');
const pureWobJuiceCount = document.getElementById('pureWobJuiceCount');
const bronzeOreCount = document.getElementById('bronzeOreCount');
const silverOreCount = document.getElementById('silverOreCount');
const goldOreCount = document.getElementById('goldOreCount');
const makeWobJuiceBtn = document.getElementById('makeWobJuice');
const refineWobJuiceBtn = document.getElementById('refineWobJuice');
const exchangePureForMediumBtn = document.getElementById('exchangePureForMedium');
// Smelter DOM
// Dog control state
let dogControl = null;
let dogControlTickId = null;
const keyState = { ArrowLeft: false, ArrowRight: false, ArrowUp: false, ArrowDown: false };
let lastAttackAt = 0;
const DOG_ATTACK_COOLDOWN_MS = 500;
let planetSurfaceIntervals = [];
let pendingFeedTarget = null; // nearest hostile creature when in range
let currentSurfaceRegion = 0; // increments as you move upward across regions

function initDogControl(dogEl) {
    dogControl = {
        el: dogEl,
        x: 50,
        y: 14,
        speedPercentPerSec: 28,
        health: 3,
        dead: false
    };
    // Add block tooth canvas overlay if not present
    if (!dogEl.querySelector('.dummy-face-canvas')) {
        const canvas = document.createElement('canvas');
        canvas.width = 60;
        canvas.height = 60;
        canvas.className = 'dummy-face-canvas';
        canvas.style.position = 'absolute';
        canvas.style.left = '50%';
        canvas.style.top = '0';
        canvas.style.transform = 'translateX(-50%)';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '2';
        dogEl.style.position = 'relative';
        dogEl.appendChild(canvas);
        drawDummyFaceTooth(canvas);
    }
    // Draws a block tooth sticking out of the dummy's mouth
    function drawDummyFaceTooth(canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Mouth (arc)
        ctx.beginPath();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#222';
        ctx.arc(30, 36, 10, Math.PI * 0.15, Math.PI * 0.85, false);
        ctx.stroke();
        // Block tooth (rectangle)
        ctx.save();
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 2;
        // Draw a rectangle below the mouth, sticking out
        ctx.beginPath();
        ctx.rect(25, 41, 10, 10);
        ctx.fill();
        ctx.stroke();
        // Vertical line in the middle of the tooth
        ctx.beginPath();
        ctx.moveTo(30, 41);
        ctx.lineTo(30, 51);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#222';
        ctx.stroke();
        ctx.restore();
    }
    const onKeyDown = (e) => {
        if (e.code in keyState) {
            keyState[e.code] = true;
            e.preventDefault();
        } else if (e.code === 'Space') {
            e.preventDefault();
            // Press Space to board the spaceship if close enough; otherwise attack
            if (!tryBoardSpaceship()) {
                dogAttack();
            }
        } else if (e.code === 'KeyF') {
            e.preventDefault();
            feedNearestHostile();
        }
    };
    const onKeyUp = (e) => {
        if (e.code in keyState) {
            keyState[e.code] = false;
            e.preventDefault();
        }
    };
    dogControl.onKeyDown = onKeyDown;
    dogControl.onKeyUp = onKeyUp;
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    dogControlTickId = setInterval(tickDogControl, 16);
}

function deactivateDogControl() {
    if (!dogControl) return;
    document.removeEventListener('keydown', dogControl.onKeyDown);
    document.removeEventListener('keyup', dogControl.onKeyUp);
    if (dogControlTickId) clearInterval(dogControlTickId);
    dogControlTickId = null;
    dogControl = null;
    // Reset camera
    if (spaceBattlefield) {
        spaceBattlefield.style.transition = '';
        spaceBattlefield.style.transform = '';
    }
}

function tickDogControl() {
    if (!dogControl || !dogControl.el) return;
    const dt = 0.016; // ~16ms
    let dx = 0;
    if (keyState.ArrowLeft) dx -= 1;
    if (keyState.ArrowRight) dx += 1;
    let dy = 0;
    if (keyState.ArrowUp) dy += 1;
    if (keyState.ArrowDown) dy -= 1;
    const newX = Math.max(2, Math.min(98, dogControl.x + dx * dogControl.speedPercentPerSec * dt));
    // Expand vertical range so the dog can reach near the top
    let newY = Math.max(4, Math.min(96, dogControl.y + dy * (dogControl.speedPercentPerSec * 0.7) * dt));
    dogControl.x = newX;
    dogControl.y = newY;
    dogControl.el.style.left = `${dogControl.x}%`;
    dogControl.el.style.bottom = `${dogControl.y}%`;
    // Region scroll: if reaching top, advance region and wrap near bottom
    if (dogControl.y >= 96) {
        advanceSurfaceRegion(1);
        dogControl.y = 6;
        dogControl.el.style.bottom = `${dogControl.y}%`;
    }
    // Face direction
    if (dx < 0) dogControl.el.style.transform = 'scaleX(-1)';
    else if (dx > 0) dogControl.el.style.transform = 'scaleX(1)';
    // Walking animation toggle
    const isMoving = dx !== 0 || dy !== 0;
    dogControl.el.classList.toggle('walking', isMoving);
    // Update camera to dog POV
    updateDogCamera();
}

function advanceSurfaceRegion(dir = 1) {
    const layer = document.querySelector('.planet-life-layer');
    if (!layer) return;
    currentSurfaceRegion += dir;
    regenerateLifeRegion(layer);
    addLogEntry(`Exploring region ${currentSurfaceRegion}...`);
}

function regenerateLifeRegion(layer) {
    // Clear existing intervals
    if (planetSurfaceIntervals && planetSurfaceIntervals.length) {
        planetSurfaceIntervals.forEach(id => clearInterval(id));
        planetSurfaceIntervals = [];
    }
    // Remove creatures/flora/prompts but keep spaceship and dog
    Array.from(layer.querySelectorAll('.planet-walker, .planet-flora, .feed-prompt')).forEach(el => el.remove());
    // Spawn new flora
    const floraCount = 6 + Math.floor(Math.random() * 6);
    for (let i = 0; i < floraCount; i++) {
        const flora = document.createElement('div');
        flora.className = 'planet-flora';
        const emoji = FLORA_EMOJIS[Math.floor(Math.random() * FLORA_EMOJIS.length)];
        const floraName = ALIEN_FLORA[Math.floor(Math.random() * ALIEN_FLORA.length)];
        flora.textContent = emoji;
        flora.title = floraName;
        flora.style.left = `${2 + Math.random() * 96}%`;
        flora.style.bottom = `${Math.random() * 92}%`;
        flora.style.animationDelay = `${Math.random() * 3}s`;
        layer.appendChild(flora);
    }
    // Spawn creatures
    const walkerCount = 14 + Math.floor(Math.random() * 10);
    for (let i = 0; i < walkerCount; i++) {
        createAlienCreature(layer);
    }
    // Recreate hostile, spawn, chase intervals (copied from renderPlanetLife)
    const hostileInterval = setInterval(() => {
        if (!playerData.space.landedPlanet) return;
        const creatures = Array.from(layer.querySelectorAll('.alien-creature'));
        if (!creatures.length) return;
        const currentHostiles = layer.querySelectorAll('.alien-creature.hostile').length;
        if (currentHostiles >= 3) return;
        const target = creatures[Math.floor(Math.random() * creatures.length)];
        target.classList.add('hostile');
        target.classList.remove('neutral');
        addLogEntry('⚠️ Alien creature turns hostile!');
    }, 3000 + Math.random() * 3000);
    planetSurfaceIntervals.push(hostileInterval);

    const maxCreatures = 80;
    const spawnInterval = setInterval(() => {
        if (!playerData.space.landedPlanet) return;
        const current = layer.querySelectorAll('.alien-creature').length;
        const addCount = Math.min(3 + Math.floor(Math.random() * 3), Math.max(0, maxCreatures - current));
        for (let i = 0; i < addCount; i++) {
            createAlienCreature(layer);
        }
    }, 1200);
    planetSurfaceIntervals.push(spawnInterval);

    const chaseInterval = setInterval(() => {
        if (!playerData.space.landedPlanet) return;
        if (!dogControl || !dogControl.el) return;
        const dogX = dogControl.x;
        const dogY = dogControl.y;
        const hostiles = Array.from(layer.querySelectorAll('.alien-creature.hostile'));
        if (!hostiles.length) return;
        const layerRect = layer.getBoundingClientRect();
        hostiles.forEach(creature => {
            creature.style.animation = 'none';
            if (!creature.dataset.leftPercent) {
                const r = creature.getBoundingClientRect();
                const leftPercent = ((r.left - layerRect.left) / layerRect.width) * 100;
                creature.dataset.leftPercent = String(Math.max(2, Math.min(98, leftPercent)));
            }
            if (!creature.dataset.bottomPercent) {
                const bottomStyle = parseFloat(creature.style.bottom || '0');
                if (bottomStyle) creature.dataset.bottomPercent = String(bottomStyle);
                else {
                    const r = creature.getBoundingClientRect();
                    const bottomPercent = ((layerRect.bottom - r.bottom) / layerRect.height) * 100;
                    creature.dataset.bottomPercent = String(Math.max(4, Math.min(96, bottomPercent)));
                }
            }
            let cx = parseFloat(creature.dataset.leftPercent || '50');
            let cy = parseFloat(creature.dataset.bottomPercent || '12');
            const baseSpeed = 2;
            const sizeSpeedFactor = (creature.dataset.size === 'big') ? 0.7 : 1;
            const speed = baseSpeed * sizeSpeedFactor;
            const dt = 0.06;
            const dx = Math.sign(dogX - cx);
            const dy = Math.sign(dogY - cy);
            cx = Math.max(2, Math.min(98, cx + dx * speed * dt));
            cy = Math.max(4, Math.min(96, cy + dy * speed * dt));
            creature.dataset.leftPercent = String(cx);
            creature.dataset.bottomPercent = String(cy);
            creature.style.left = `${cx}%`;
            creature.style.bottom = `${cy}%`;
            const scale = creature.dataset.size === 'big' ? 1.6 : 1.0;
            creature.style.transform = `${dogX < cx ? 'scaleX(-1)' : 'scaleX(1)'} scale(${scale})`;
            const dr = dogControl.el.getBoundingClientRect();
            const cr = creature.getBoundingClientRect();
            const distPx = Math.hypot((cr.left + cr.width / 2) - (dr.left + dr.width / 2), (cr.top + cr.height / 2) - (dr.top + dr.height / 2));
            if (distPx < 40) handleDogHitByCreature(creature);
            // Prompt handling
            const promptRadius = 80;
            let prompt = creature.querySelector('.feed-prompt');
            if (distPx <= promptRadius) {
                if (!prompt) {
                    prompt = document.createElement('div');
                    prompt.className = 'feed-prompt';
                    prompt.textContent = 'Feed meat (F)';
                    prompt.style.position = 'absolute';
                    prompt.style.left = '50%';
                    prompt.style.transform = 'translateX(-50%)';
                    prompt.style.bottom = '110%';
                    prompt.style.padding = '2px 6px';
                    prompt.style.fontSize = '12px';
                    prompt.style.color = '#fff';
                    prompt.style.background = 'rgba(0,0,0,0.6)';
                    prompt.style.borderRadius = '6px';
                    creature.appendChild(prompt);
                }
            } else if (prompt) {
                prompt.remove();
            }
        });
    }, 60);
    planetSurfaceIntervals.push(chaseInterval);
}

function updateDogCamera() {
    const battlefield = spaceBattlefield;
    if (!battlefield || !dogControl || !dogControl.el) return;
    const dogRect = dogControl.el.getBoundingClientRect();
    const fieldRect = battlefield.getBoundingClientRect();
    const dogCenterX = dogRect.left + dogRect.width / 2;
    const dogCenterY = dogRect.top + dogRect.height / 2;
    const targetX = fieldRect.left + fieldRect.width / 2;
    const targetY = fieldRect.top + fieldRect.height * 0.35; // slight headroom
    const dx = targetX - dogCenterX;
    const dy = targetY - dogCenterY;
    battlefield.style.transition = 'transform 120ms ease-out';
    battlefield.style.transformOrigin = '0 0';
    battlefield.style.transform = `translate(${dx}px, ${dy}px) scale(1.35)`;
}

function dogAttack() {
    const now = Date.now();
    if (now - lastAttackAt < DOG_ATTACK_COOLDOWN_MS) return;
    if (!dogControl || dogControl.dead) return;
    lastAttackAt = now;
    const walkers = Array.from(document.querySelectorAll('.planet-walker.neutral'));
    if (!walkers.length) return;
    const target = walkers[Math.floor(Math.random() * walkers.length)];
    const alienName = target.querySelector('.walker-label')?.textContent || 'alien creature';
    spawnDogSlashEffect(target);
    target.style.transition = 'opacity 0.3s, transform 0.3s';
    target.style.opacity = '0';
    target.style.transform = 'scale(0.5) translateY(-20px)';
    setTimeout(() => target.remove(), 300);
    const meatGain = target.dataset.size === 'big' ? 2 : 1;
    playerData.resources.meat = (playerData.resources.meat || 0) + meatGain;
    addLogEntry(`🦴 Dog attack! Took down ${alienName} → +${meatGain} 🥩`);
    savePlayerData();
    updateDogPanel();
}

// Try to board the landed spaceship when pressing Space.
// Returns true if boarding occurred; false otherwise.
function tryBoardSpaceship() {
    if (!playerData.space.landedPlanet) return false;
    const ship = document.querySelector('.landed-spaceship');
    if (!ship || !dogControl || !dogControl.el) return false;
    const shipRect = ship.getBoundingClientRect();
    const dogRect = dogControl.el.getBoundingClientRect();
    const shipCenterX = shipRect.left + shipRect.width / 2;
    const shipCenterY = shipRect.top + shipRect.height / 2;
    const dogCenterX = dogRect.left + dogRect.width / 2;
    const dogCenterY = dogRect.top + dogRect.height / 2;
    const dist = Math.hypot(shipCenterX - dogCenterX, shipCenterY - dogCenterY);
    // Allow boarding if within ~100px
    if (dist <= 100) {
        addLogEntry('🚀 Boarded the spaceship. Launching!');
        launchFromPlanet();
        return true;
    }
    return false;
}

// Handle damage to the dog from a hostile creature hit.
function handleDogHitByCreature(creatureEl) {
    if (!dogControl || dogControl.dead) return;
    const now = Date.now();
    const lastHit = Number(creatureEl.dataset.lastHitAt || 0);
    if (now - lastHit < 600) return; // cooldown per creature
    creatureEl.dataset.lastHitAt = String(now);
    const dmg = creatureEl.dataset.size === 'big' ? 2 : 1;
    dogControl.health = Math.max(0, (dogControl.health || 0) - dmg);
    addLogEntry(`❗ Dog was hit by a ${creatureEl.dataset.size === 'big' ? 'BIG ' : ''}hostile creature (HP ${dogControl.health}/3).`);
    // Flash dog briefly
    if (dogControl.el) {
        dogControl.el.style.transition = 'filter 150ms';
        dogControl.el.style.filter = 'brightness(0.7)';
        setTimeout(() => {
            if (dogControl && dogControl.el) dogControl.el.style.filter = '';
        }, 180);
    }
    if (dogControl.health <= 0) {
        dogControl.dead = true;
        addLogEntry('💀 The dog is down after 3 hits.');
        // Remove dog and deactivate controls
        if (dogControl.el) {
            dogControl.el.style.transition = 'opacity 200ms';
            dogControl.el.style.opacity = '0';
            setTimeout(() => {
                if (dogControl && dogControl.el) dogControl.el.remove();
                deactivateDogControl();
            }, 220);
        } else {
            deactivateDogControl();
        }
    }
}

function spawnDogSlashEffect(targetEl) {
    const layer = document.querySelector('.planet-life-layer');
    if (!layer) return;
    const r = targetEl.getBoundingClientRect();
    const base = layer.getBoundingClientRect();
    const slash = document.createElement('div');
    slash.className = 'dog-slash';
    const left = r.left - base.left + r.width * 0.1;
    const top = r.top - base.top - r.height * 0.2;
    slash.style.left = `${left}px`;
    slash.style.top = `${top}px`;
    layer.appendChild(slash);
    setTimeout(() => slash.remove(), 360);
}

function findNearestHostile(radiusPx = 70) {
    if (!dogControl || !dogControl.el) return null;
    const hostiles = Array.from(document.querySelectorAll('.planet-walker.alien-creature.hostile'));
    if (!hostiles.length) return null;
    const dr = dogControl.el.getBoundingClientRect();
    let best = null;
    let bestDist = Infinity;
    hostiles.forEach(h => {
        const hr = h.getBoundingClientRect();
        const dist = Math.hypot((hr.left + hr.width / 2) - (dr.left + dr.width / 2), (hr.top + hr.height / 2) - (dr.top + dr.height / 2));
        if (dist < bestDist) { bestDist = dist; best = h; }
    });
    if (best && bestDist <= radiusPx) return { el: best, dist: bestDist };
    return null;
}

function feedNearestHostile() {
    const nearest = findNearestHostile(80);
    if (!nearest) return;
    if ((playerData.resources.meat || 0) < 1) {
        addLogEntry('Not enough meat to feed the creature.');
        return;
    }
    // Consume one meat and convert hostile to neutral
    playerData.resources.meat -= 1;
    nearest.el.classList.remove('hostile');
    nearest.el.classList.add('neutral');
    // Remove any feed prompt
    const prompt = nearest.el.querySelector('.feed-prompt');
    if (prompt) prompt.remove();
    addLogEntry('🫱 Fed meat to hostile creature → it calmed down.');
    savePlayerData();
    updateDogPanel();
}
const smelterEl = document.getElementById('smelter');
const smelterSubtitle = document.getElementById('smelterSubtitle');
const smeltBronzeToSilverBtn = document.getElementById('smeltBronzeToSilver');
const smeltSilverToGoldBtn = document.getElementById('smeltSilverToGold');
const smeltGoldToRainbowBtn = document.getElementById('smeltGoldToRainbow');
const smeltRainbowToUltimaBtn = document.getElementById('smeltRainbowToUltima');
const smeltPureToCoreBtn = document.getElementById('smeltPureToCore');
const smeltBronzeOreBtn = document.getElementById('smeltBronzeOre');
const smeltSilverOreBtn = document.getElementById('smeltSilverOre');
const smeltGoldOreBtn = document.getElementById('smeltGoldOre');
const wobCoreCount = document.getElementById('wobCoreCount');
// Dice Rolls Upgrade DOM
const rollsUpgradeLevel = document.getElementById('rollsUpgradeLevel');
const upgradeRollsBtn = document.getElementById('upgradeRollsBtn');
// Missions DOM
const missionsEl = document.getElementById('missions');
const missionsSubtitle = document.getElementById('missionsSubtitle');
const easyMissionProgress = document.getElementById('easyMissionProgress');
const mediumMissionProgress = document.getElementById('mediumMissionProgress');
const hardMissionProgress = document.getElementById('hardMissionProgress');
const easyMissionClaim = document.getElementById('easyMissionClaim');
const mediumMissionClaim = document.getElementById('mediumMissionClaim');
const hardMissionClaim = document.getElementById('hardMissionClaim');
// Storage DOM
const storageEl = document.getElementById('storage');
const ultimaCount = document.getElementById('ultimaCount');
const useUltimaBtn = document.getElementById('useUltima');
const storageRainbow = document.getElementById('storageRainbow');
const storageGold = document.getElementById('storageGold');
const storageSilver = document.getElementById('storageSilver');
const storageBronze = document.getElementById('storageBronze');
const petGrid = document.getElementById('petGrid');
const petZoneOverlay = document.getElementById('petZoneOverlay');
const petZoneField = document.getElementById('petZoneField');
const petZoneMeat = document.getElementById('petZoneMeat');
const enterPetZoneBtn = document.getElementById('enterPetZoneBtn');
const exitPetZoneBtn = document.getElementById('exitPetZoneBtn');
const feedPetZoneBtn = document.getElementById('feedPetZoneBtn');
// Event log DOM
const eventLog = document.getElementById('eventLog');
// Achievements DOM
const achievementsEl = document.getElementById('achievements');
const achievementsSubtitle = document.getElementById('achievementsSubtitle');
const achievementCards = [
    {
        titleEl: document.getElementById('ach1Title'),
        descEl: document.getElementById('ach1Desc'),
        progressEl: document.getElementById('ach1Progress'),
        claimEl: document.getElementById('ach1Claim'),
        rewardEl: document.getElementById('ach1Reward')
    },
    {
        titleEl: document.getElementById('ach2Title'),
        descEl: document.getElementById('ach2Desc'),
        progressEl: document.getElementById('ach2Progress'),
        claimEl: document.getElementById('ach2Claim'),
        rewardEl: document.getElementById('ach2Reward')
    },
    {
        titleEl: document.getElementById('ach3Title'),
        descEl: document.getElementById('ach3Desc'),
        progressEl: document.getElementById('ach3Progress'),
        claimEl: document.getElementById('ach3Claim'),
        rewardEl: document.getElementById('ach3Reward')
    },
    {
        titleEl: document.getElementById('ach4Title'),
        descEl: document.getElementById('ach4Desc'),
        progressEl: document.getElementById('ach4Progress'),
        claimEl: document.getElementById('ach4Claim'),
        rewardEl: document.getElementById('ach4Reward')
    }
];

// Space DOM
const spaceOverlay = document.getElementById('spaceOverlay');
const enterSpaceBtn = document.getElementById('enterSpaceBtn');
const exitSpaceBtn = document.getElementById('exitSpaceBtn');
const spaceTimerEl = document.getElementById('spaceTimer');
const spaceAsteroidTimerEl = document.getElementById('spaceAsteroidTimer');
const spaceMissilesEl = document.getElementById('spaceMissiles');
const spaceBulletsEl = document.getElementById('spaceBullets');
const spaceBombsEl = document.getElementById('spaceBombs');
const fireMissileBtn = document.getElementById('fireMissileBtn');
const fireBulletBtn = document.getElementById('fireBulletBtn');
const fireRailshotBtn = document.getElementById('fireRailshotBtn');
const fireBombBtn = document.getElementById('fireBombBtn');
const spaceShipsStatus = document.getElementById('spaceShipsStatus');
const spaceBattlefield = document.getElementById('spaceBattlefield');
const spaceMissionText = document.getElementById('spaceMissionText');
const spaceMissionRewardEl = document.getElementById('spaceMissionReward');
const buySpaceBulletsTop = document.getElementById('buySpaceBullets');
const buySpaceMissilesTop = document.getElementById('buySpaceMissiles');
const buySpaceBulletsBottom = document.getElementById('buySpaceBulletsBottom');
const buySpaceMissilesBottom = document.getElementById('buySpaceMissilesBottom');
const spaceRainbowCountEl = document.getElementById('spaceRainbowCount');

// Check for salmon jump (10% chance)
function checkSalmonJump() {
    return Math.random() < 0.1;
}

// Check for spable (10% chance)
function checkSpable() {
    return Math.random() < 0.1;
}

// Check for confused (5% chance)
function checkConfused() {
    return Math.random() < 0.05;
}

// Adorable Wobs helpers
function canUnlockAdorableWobs() {
    return playerData.level >= 50 && playerData.dog.level >= 1 && playerData.dog.level < 10 && !playerData.unlocked.adorableWobs;
}

function canPetAdorableWob() {
    return playerData.unlocked.adorableWobs && playerData.resources.wobJuice >= 2;
}

function canPetDog() {
    return playerData.resources.wobJuice >= 1;
}

function canPrestige() {
    return playerData.level >= 50;
}

function checkAdorableWobsUnlock() {
    if (canUnlockAdorableWobs()) {
        playerData.unlocked.adorableWobs = true;
        savePlayerData();
        showAdorableWobsNotification();
    }
    updatePetAdorableButton();
}

function showAdorableWobsNotification() {
    const notification = document.createElement('div');
    notification.className = 'level-up-notification';
    notification.textContent = '✨ Adorable Wobs Unlocked! ✨';
    notification.style.background = 'linear-gradient(135deg, #ff6b9d 0%, #c06c84 100%)';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function checkAdorableWobsBonus() {
    return playerData.unlocked.adorableWobs && Math.random() < 0.5;
}

// Missions helpers
function isMissionsUnlocked() {
    return playerData.level >= MISSIONS_UNLOCK_LEVEL;
}

function checkMissionReset() {
    const today = getTodayString();
    if (playerData.missions.date !== today) {
        playerData.missions.date = today;
        playerData.missions.easy = { completed: false, progress: 0 };
        playerData.missions.medium = { completed: false, progress: 0 };
        playerData.missions.hard = { completed: false, progress: 0 };
        savePlayerData();
    }
}

function updateMissionsVisibility() {
    if (!missionsEl) return;
    const unlocked = isMissionsUnlocked();
    missionsEl.setAttribute('aria-hidden', unlocked ? 'false' : 'true');
    missionsEl.classList.toggle('locked', !unlocked);
    if (missionsSubtitle) missionsSubtitle.textContent = unlocked ? 'Complete daily missions for XP' : 'Unlocks at Level 30';
    updateMissionsDisplay();
}

function updateMissionsDisplay() {
    if (!missionsEl) return;
    const unlocked = isMissionsUnlocked();
    
    // Easy mission
    if (easyMissionProgress) {
        const easy = playerData.missions.easy;
        easyMissionProgress.textContent = easy.completed ? 'Completed! ✓' : `${easy.progress}/${MISSIONS.easy.target}`;
    }
    if (easyMissionClaim) {
        easyMissionClaim.disabled = !playerData.missions.easy.completed || !unlocked;
        easyMissionClaim.textContent = playerData.missions.easy.completed ? 'Claim 50 XP' : 'In Progress';
    }
    
    // Medium mission
    if (mediumMissionProgress) {
        const medium = playerData.missions.medium;
        mediumMissionProgress.textContent = medium.completed ? 'Completed! ✓' : `${medium.progress}/${MISSIONS.medium.target}`;
    }
    if (mediumMissionClaim) {
        mediumMissionClaim.disabled = !playerData.missions.medium.completed || !unlocked;
        mediumMissionClaim.textContent = playerData.missions.medium.completed ? 'Claim 100 XP' : 'In Progress';
    }
    
    // Hard mission
    if (hardMissionProgress) {
        const hard = playerData.missions.hard;
        hardMissionProgress.textContent = hard.completed ? 'Completed! ✓' : `${hard.progress}/${MISSIONS.hard.target}`;
    }
    if (hardMissionClaim) {
        hardMissionClaim.disabled = !playerData.missions.hard.completed || !unlocked;
        hardMissionClaim.textContent = playerData.missions.hard.completed ? 'Claim 200 XP' : 'In Progress';
    }
}

function trackMissionProgress(prizeClass) {
    if (!isMissionsUnlocked()) return;
    if (prizeClass === 'scrambledown') return;
    
    // Easy mission: 5 bronze in a row
    if (prizeClass === 'bronze') {
        if (!playerData.missions.easy.completed) {
            playerData.missions.easy.progress++;
            if (playerData.missions.easy.progress >= MISSIONS.easy.target) {
                playerData.missions.easy.completed = true;
            }
        }
    } else {
        playerData.missions.easy.progress = 0;
    }
    
    // Medium mission: 8 silvers in a row
    if (prizeClass === 'silver') {
        if (!playerData.missions.medium.completed) {
            playerData.missions.medium.progress++;
            if (playerData.missions.medium.progress >= MISSIONS.medium.target) {
                playerData.missions.medium.completed = true;
            }
        }
    } else {
        playerData.missions.medium.progress = 0;
    }
    
    // Hard mission: 2 golds in a row OR 1 rainbow
    if (prizeClass === 'rainbow') {
        if (!playerData.missions.hard.completed) {
            playerData.missions.hard.completed = true;
            playerData.missions.hard.progress = MISSIONS.hard.target;
        }
    } else if (prizeClass === 'gold') {
        if (!playerData.missions.hard.completed) {
            playerData.missions.hard.progress++;
            if (playerData.missions.hard.progress >= MISSIONS.hard.target) {
                playerData.missions.hard.completed = true;
            }
        }
    } else {
        playerData.missions.hard.progress = 0;
    }
    
    savePlayerData();
    updateMissionsDisplay();
}

function claimMission(missionId) {
    if (!isMissionsUnlocked()) return;
    const mission = playerData.missions[missionId];
    if (!mission || !mission.completed) return;
    
    const reward = MISSIONS[missionId].reward;
    addXP(reward);
    
    // Mark as claimed by resetting
    mission.completed = false;
    mission.progress = 0;
    savePlayerData();
    updateMissionsDisplay();
}

// Achievement helpers
function ensureAchievementsStructure() {
    if (!playerData.achievements) {
        playerData.achievements = { date: getTodayString(), streaks: { ultima: 0, gold: 0 }, list: [] };
    }
    if (!playerData.achievements.streaks) {
        playerData.achievements.streaks = { ultima: 0, gold: 0 };
    }
    if (!Array.isArray(playerData.achievements.list)) {
        playerData.achievements.list = [];
    }
}

function pickDailyAchievements() {
    const forced = ACHIEVEMENT_POOL.find(a => a.id === 'doubleUltima');
    const others = ACHIEVEMENT_POOL.filter(a => a.id !== 'doubleUltima');
    for (let i = others.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [others[i], others[j]] = [others[j], others[i]];
    }
    const selection = [forced, ...others.slice(0, 3)];
    return selection.map(a => ({ ...a, progress: 0, completed: false, claimed: false }));
}

function generateDailyAchievements() {
    ensureAchievementsStructure();
    playerData.achievements.date = getTodayString();
    playerData.achievements.streaks = { ultima: 0, gold: 0 };
    playerData.achievements.list = pickDailyAchievements();
    savePlayerData();
}

function checkAchievementsReset() {
    ensureAchievementsStructure();
    const today = getTodayString();
    if (playerData.achievements.date !== today || !playerData.achievements.list.length) {
        generateDailyAchievements();
    }
}

function updateAchievementsVisibility() {
    if (!achievementsEl) return;
    achievementsEl.setAttribute('aria-hidden', 'false');
    achievementsEl.classList.remove('locked');
    if (achievementsSubtitle) achievementsSubtitle.textContent = 'Complete randomized achievements for scaled XP rewards';
    updateAchievementsDisplay();
}

function updateAchievementsDisplay() {
    if (!achievementsEl) return;
    const list = (playerData.achievements && playerData.achievements.list) || [];
    achievementCards.forEach((card, idx) => {
        const ach = list[idx];
        if (!ach) {
            if (card.titleEl) card.titleEl.textContent = 'Locked';
            if (card.descEl) card.descEl.textContent = 'New achievements arrive daily.';
            if (card.progressEl) card.progressEl.textContent = '-';
            if (card.rewardEl) card.rewardEl.textContent = '—';
            if (card.claimEl) {
                card.claimEl.textContent = 'Claim';
                card.claimEl.disabled = true;
            }
            return;
        }
        if (card.titleEl) card.titleEl.textContent = ach.name;
        if (card.descEl) card.descEl.textContent = ach.description;
        if (card.progressEl) {
            const current = Math.min(ach.progress, ach.target);
            card.progressEl.textContent = ach.completed ? 'Completed! ✓' : `${current}/${ach.target}`;
        }
        if (card.claimEl) {
            const reward = ach.reward || ACHIEVEMENT_REWARD;
            if (card.rewardEl) card.rewardEl.textContent = `${reward} XP`;
            if (ach.claimed) {
                card.claimEl.textContent = 'Claimed';
                card.claimEl.disabled = true;
            } else {
                card.claimEl.textContent = ach.completed ? `Claim ${reward} XP` : 'In Progress';
                card.claimEl.disabled = !ach.completed;
            }
        }
    });
}

function claimAchievement(index) {
    ensureAchievementsStructure();
    const ach = playerData.achievements.list[index];
    if (!ach || ach.claimed || !ach.completed) return;
    ach.claimed = true;
    savePlayerData();
    addXP(ach.reward || ACHIEVEMENT_REWARD);
    updateAchievementsDisplay();
}

function trackAchievements(event = {}) {
    ensureAchievementsStructure();
    const {
        prizeClass,
        tipteTop = false,
        dogLevelUp = false,
        smeltAction = false,
        coreCraft = false,
        purchaseAction = false,
        wobJuiceMade = 0,
        petDogAction = false,
        petAdorableAction = false
    } = event;
    const streaks = playerData.achievements.streaks;
    let changed = false;

    if (prizeClass !== undefined) {
        streaks.ultima = prizeClass === 'ultima' ? (streaks.ultima + 1) : 0;
        streaks.gold = prizeClass === 'gold' ? (streaks.gold + 1) : 0;
        changed = true;
    }

    playerData.achievements.list.forEach(ach => {
        if (ach.claimed || ach.completed) return;
        switch (ach.type) {
            case 'ultimaStreak':
                ach.progress = Math.max(ach.progress, streaks.ultima);
                break;
            case 'goldStreak':
                ach.progress = Math.max(ach.progress, streaks.gold);
                break;
            case 'rainbow':
                if (prizeClass === 'rainbow') ach.progress++;
                break;
            case 'silverCount':
                if (prizeClass === 'silver') ach.progress++;
                break;
            case 'bronzeCount':
                if (prizeClass === 'bronze') ach.progress++;
                break;
            case 'tipteTop':
                if (tipteTop) ach.progress++;
                break;
            case 'dogLevel':
                if (dogLevelUp) ach.progress++;
                break;
            case 'smelt':
                if (smeltAction) ach.progress++;
                break;
            case 'coreCraft':
                if (coreCraft) ach.progress++;
                break;
            case 'purchaseCount':
                if (purchaseAction) ach.progress++;
                break;
            case 'wobJuiceMake':
                if (wobJuiceMade > 0) ach.progress += wobJuiceMade;
                break;
            case 'petDog':
                if (petDogAction) ach.progress++;
                break;
            case 'petAdorable':
                if (petAdorableAction) ach.progress++;
                break;
            default:
                break;
        }
        if (ach.progress >= ach.target) {
            ach.completed = true;
            changed = true;
        } else if (ach.progress > 0) {
            changed = true;
        }
    });

    if (changed) {
        savePlayerData();
        updateAchievementsDisplay();
    }
}

// Storage helpers
function updateStorageDisplay() {
    if (!storageEl) return;
    if (ultimaCount) ultimaCount.textContent = playerData.storage.ultima || 0;
    if (useUltimaBtn) useUltimaBtn.disabled = (playerData.storage.ultima || 0) <= 0;
    if (storageRainbow) storageRainbow.textContent = stats.rainbow || 0;
    if (storageGold) storageGold.textContent = stats.gold || 0;
    if (storageSilver) storageSilver.textContent = stats.silver || 0;
    if (storageBronze) storageBronze.textContent = stats.bronze || 0;
}

function useUltima() {
    if (!playerData.storage.ultima || playerData.storage.ultima <= 0) return;
    playerData.storage.ultima -= 1;
    addXP(150);
    savePlayerData();
    updateStorageDisplay();
}

function renderPetZone() {
    if (!petZoneField) return;
    ensurePetData();
    petZoneInfoCard = null;
    petZoneField.innerHTML = '';
    // --- Planet surface layers ---
    const ground = document.createElement('div');
    ground.className = 'planet-ground-parallax';
    const detail = document.createElement('div');
    detail.className = 'planet-detail-layer type-rocky';
    const atmo = document.createElement('div');
    atmo.className = 'planet-atmo-layer';
    const clouds = document.createElement('div');
    clouds.className = 'planet-cloud-layer';
    petZoneField.appendChild(ground);
    petZoneField.appendChild(detail);
    petZoneField.appendChild(atmo);
    petZoneField.appendChild(clouds);

    // --- Pet zone life layer ---
    const lifeLayer = document.createElement('div');
    lifeLayer.className = 'planet-life-layer';

    // Place pets spread out
    if (!Array.isArray(playerData.pets.ownedList)) {
        playerData.pets.ownedList = [];
        const owned = playerData.pets.owned || {};
        Object.keys(owned).forEach(pid => {
            const count = owned[pid];
            for (let i = 0; i < count; ++i) {
                playerData.pets.ownedList.push({ id: pid, level: (playerData.pets.levels && playerData.pets.levels[pid]) || 1 });
            }
        });
    }
    const ownedList = playerData.pets.ownedList || [];
    ownedList.forEach((petInstance, idx) => {
        const idea = PET_IDEAS.find(p => p.id === petInstance.id);
        const walker = document.createElement('div');
        walker.className = 'pet-walker';
        // Spread out in a circle/oval
        const angle = (2 * Math.PI * idx) / Math.max(1, ownedList.length);
        const r = 38 + 12 * Math.sin(angle * 2); // oval radius
        const cx = 50 + r * Math.cos(angle);
        const cy = 18 + r * Math.sin(angle);
        walker.style.left = `${cx}%`;
        walker.style.bottom = `${cy}%`;
        walker.dataset.pid = petInstance.id;
        walker.dataset.index = idx;
        const icon = document.createElement('div');
        icon.className = 'pet-icon';
        icon.textContent = idea ? idea.icon : '🐾';
        const name = document.createElement('div');
        name.className = 'pet-name';
        name.textContent = idea ? idea.name : petInstance.id;
        const lvl = document.createElement('div');
        lvl.className = 'pet-level';
        lvl.textContent = `Lv ${petInstance.level || 1}`;
        // Show ability value if present
        const ab = document.createElement('div');
        ab.className = 'pet-ability';
        ab.textContent = `Ability: +${petInstance.ability || 0}`;
        walker.append(icon, name, lvl, ab);
        walker.addEventListener('click', (ev) => {
            ev.stopPropagation();
            showPetZoneInfo(petInstance.id, idea, { left: cx, bottom: cy }, idx);
        });
        lifeLayer.appendChild(walker);
    });

    // --- Dog emoji walker (movable, placeholder for now) ---

    // --- Movable dog walker ---
    if (!window.petZoneDogControl) {
        window.petZoneDogControl = {
            x: 50, // percent
            y: 14, // percent
            el: null
        };
    }
    const dogWalker = document.createElement('div');
    dogWalker.className = 'planet-dog';
    dogWalker.textContent = '🐕';
    // Set position from control
    dogWalker.style.left = `${window.petZoneDogControl.x}%`;
    dogWalker.style.bottom = `${window.petZoneDogControl.y}%`;
    window.petZoneDogControl.el = dogWalker;
    lifeLayer.appendChild(dogWalker);

    // Attach keydown handler for movement and feeding (only once)
    if (!window.petZoneDogKeyHandler) {
        window.petZoneDogKeyHandler = function(e) {
            if (!petZoneOverlay || petZoneOverlay.classList.contains('hidden')) return;
            const ctrl = window.petZoneDogControl;
            let moved = false;
            if (e.code === 'ArrowLeft') { ctrl.x = Math.max(2, ctrl.x - 3); moved = true; }
            if (e.code === 'ArrowRight') { ctrl.x = Math.min(98, ctrl.x + 3); moved = true; }
            if (e.code === 'ArrowUp') { ctrl.y = Math.min(80, ctrl.y + 3); moved = true; }
            if (e.code === 'ArrowDown') { ctrl.y = Math.max(8, ctrl.y - 3); moved = true; }
            if (moved) {
                renderPetZone();
                e.preventDefault();
                return;
            }
            // Proximity feeding with F
            if (e.code === 'KeyF') {
                // Find nearest pet walker
                const dogX = ctrl.x, dogY = ctrl.y;
                let minDist = 9999, minIdx = -1;
                const ownedList = playerData.pets.ownedList || [];
                ownedList.forEach((petInstance, idx) => {
                    // Use same oval/circle math as above
                    const angle = (2 * Math.PI * idx) / Math.max(1, ownedList.length);
                    const r = 38 + 12 * Math.sin(angle * 2);
                    const cx = 50 + r * Math.cos(angle);
                    const cy = 18 + r * Math.sin(angle);
                    const dist = Math.hypot(cx - dogX, cy - dogY);
                    if (dist < minDist) { minDist = dist; minIdx = idx; }
                });
                if (minDist <= 10 && minIdx !== -1) {
                    // Feed this pet
                    feedSpecificPetByIndex(minIdx);
                } else {
                    addLogEntry('Move closer to a pet to feed it!');
                }
                e.preventDefault();
            }
        };
        window.addEventListener('keydown', window.petZoneDogKeyHandler);
    }

// Helper: feed a specific pet by index in ownedList
function feedSpecificPetByIndex(idx) {
    ensurePetData();
    const ownedList = playerData.pets.ownedList || [];
    if (!ownedList[idx]) return;
    const petInstance = ownedList[idx];
    const pid = petInstance.id;
    const currentLevel = petInstance.level || 1;
    const meatCost = 1 + currentLevel;
    if ((playerData.resources.meat || 0) < meatCost) {
        addLogEntry(`You need ${meatCost} meat to feed this pet (Lv ${currentLevel}).`);
        return;
    }
    playerData.resources.meat -= meatCost;
    // Level up
    petInstance.level = currentLevel + 1;
    playerData.pets.levels[pid] = petInstance.level;
    // Upgrade ability
    petInstance.ability = (petInstance.ability || 0) + 3;
    // Save back to ownedList
    ownedList[idx] = petInstance;
    const idea = PET_IDEAS.find(p => p.id === pid);
    const petName = idea ? idea.name : pid;
    savePlayerData();
    updateStorageDisplay && updateStorageDisplay();
    renderPetZone();
    renderPetIdeas && renderPetIdeas();
    updateDogPanel && updateDogPanel();
    updateWobLabDisplay && updateWobLabDisplay();
    addLogEntry(`Fed meat to ${petName}, now Lv ${petInstance.level} (Ability +${petInstance.ability || 0})`);
}


    petZoneField.appendChild(lifeLayer);
    if (petZoneMeat) petZoneMeat.textContent = playerData.resources.meat || 0;
}

function enterPetZone() {
    if (!petZoneOverlay) return;
    ensurePetData();
    petZoneOverlay.classList.remove('hidden');
    renderPetZone();
}

function exitPetZone() {
    if (!petZoneOverlay) return;
    petZoneOverlay.classList.add('hidden');
}

function feedPetInZone() {
    ensurePetData();
    const ownedIds = Object.keys(playerData.pets.owned || {});
    if (!ownedIds.length) {
        addLogEntry('You have no adopted pets to feed.');
        return;
    }
    if ((playerData.resources.meat || 0) <= 0) {
        addLogEntry('You are out of meat.');
        return;
    }
    playerData.resources.meat -= 1;
    const idx = Math.floor(Date.now() / 1000) % ownedIds.length;
    const pid = ownedIds[idx];
    playerData.pets.levels[pid] = (playerData.pets.levels[pid] || 1) + 1;
    const idea = PET_IDEAS.find(p => p.id === pid);
    const petName = idea ? idea.name : pid;
    savePlayerData();
    updateStorageDisplay();
    renderPetZone();
    renderPetIdeas();
    updateDogPanel();
    updateWobLabDisplay();
    addLogEntry(`Fed meat to ${petName}, now Lv ${playerData.pets.levels[pid]}`);
}

function addLogEntry(message) {
    if (!playerData.logs) playerData.logs = [];
    const timestamp = new Date();
    const timeStr = `${timestamp.getHours().toString().padStart(2, '0')}:${timestamp.getMinutes().toString().padStart(2, '0')}`;
    playerData.logs.push({ t: timeStr, m: message });
    if (playerData.logs.length > 50) {
        playerData.logs = playerData.logs.slice(-50);
    }
    savePlayerData();
    updateLogDisplay();
}

function updateLogDisplay() {
    if (!eventLog) return;
    const logs = playerData.logs || [];
    eventLog.innerHTML = logs.map(entry => `<div class="log-entry">[${entry.t}] ${entry.m}</div>`).join('');
}

function handlePetZoneKeydown(e) {
    if (!petZoneOverlay || petZoneOverlay.classList.contains('hidden')) return;
    if (e.code === 'KeyF') {
        e.preventDefault();
        feedPetInZone();
    }
}

function createFreshPlayerData(wobCoreBonus = 0, unlockedOverrides = {}, preservedDogLevel = 1, preservedRollsUpgrade = 0) {
    return {
        level: 1,
        currentXP: 0,
        xpForNextLevel: 50,
        inventory: { small: 0, medium: 0, huge: 0, mega: 0, ultra: 0 },
        resources: { wobJuice: 0, pureWobJuice: 0, wobCore: wobCoreBonus, bronzeOre: 0, silverOre: 0, goldOre: 0, meat: 0 },
        unlocked: { d100: false, adorableWobs: false, ...unlockedOverrides },
        dog: { level: preservedDogLevel },
        rollsPerDayUpgrade: preservedRollsUpgrade,
        missions: {
            date: getTodayString(),
            easy: { completed: false, progress: 0 },
            medium: { completed: false, progress: 0 },
            hard: { completed: false, progress: 0 }
        },
        achievements: { date: getTodayString(), streaks: { ultima: 0, gold: 0 }, list: [] },
        pets: { owned: {}, active: null },
        storage: { ultima: 0 },
        logs: [],
        space: {
            inSpace: false,
            missiles: 15,
            bullets: 100,
            bombs: 3,
            ships: [],
            asteroids: [],
            mission: null,
            missionCompleted: false,
            timerEndsAt: null,
            nextAsteroidAt: null,
            nextRailAt: null,
            currentCluster: null,
            landedPlanet: null,
            exploring: false
        }
    };
}

// Random name generators
const STAR_PREFIXES = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Theta', 'Omega', 'Nova', 'Stellar', 'Cosmic', 'Nebula', 'Vortex', 'Hyper', 'Quantum'];
const STAR_SUFFIXES = ['Prime', 'Secundus', 'Major', 'Minor', 'Centauri', 'Proxima', 'Ultima', 'Maxima', 'Core', 'Nexus', 'Cluster', 'System', 'Sector', 'Zone'];
const PLANET_PREFIXES = ['Aero', 'Aqua', 'Terra', 'Ignis', 'Cryo', 'Hydro', 'Geo', 'Pyro', 'Electro', 'Xeno', 'Neo', 'Proto', 'Mega', 'Ultra', 'Hyper'];
const PLANET_SUFFIXES = ['on', 'is', 'us', 'ia', 'os', 'ix', 'ar', 'or', 'ax', 'ex', 'um', 'ium', 'prime', 'nova', 'terra'];
const PLANET_TYPES = ['Rocky', 'Gas Giant', 'Ice World', 'Desert', 'Ocean', 'Lava', 'Jungle', 'Crystal', 'Storm', 'Fungal'];
const PLANET_PALETTES = {
    default: { sky: '#76b7ff', haze: '#a6d4ff', water: '#1d6b92', landLow: '#375241', landHigh: '#9fbf7a', cloudA: '#f7fbff', cloudB: '#d9e9ff', sun: '#ffd9a0' },
    'Rocky': { sky: '#7ba3c0', haze: '#9fc6e2', water: '#285f7a', landLow: '#3e2a1a', landHigh: '#9f8a6f', cloudA: '#f3f7ff', cloudB: '#d9e1f0', sun: '#ffcf9a' },
    'Gas Giant': { sky: '#d9c2ff', haze: '#f1ddff', water: '#b48cff', landLow: '#7a5cc8', landHigh: '#f0d8ff', cloudA: '#f6ecff', cloudB: '#e0d6ff', sun: '#ffd6c2' },
    'Ice World': { sky: '#c7e7ff', haze: '#e4f4ff', water: '#9cd6ff', landLow: '#9bb7d6', landHigh: '#e6f3ff', cloudA: '#f8fdff', cloudB: '#e8f5ff', sun: '#ffe8c7' },
    'Ocean': { sky: '#63d1ff', haze: '#a9e8ff', water: '#0a6fa0', landLow: '#1a4f66', landHigh: '#7bd6ff', cloudA: '#f5fbff', cloudB: '#d6f0ff', sun: '#ffe2a8' },
    'Lava': { sky: '#ffb17a', haze: '#ffd1a6', water: '#7a1a0d', landLow: '#5a1408', landHigh: '#ffb36e', cloudA: '#ffe5d5', cloudB: '#ffd4b8', sun: '#ffd083' },
    'Jungle': { sky: '#7cc78f', haze: '#a6e0b4', water: '#1b7a5a', landLow: '#1d3c1f', landHigh: '#8bd493', cloudA: '#f1fff4', cloudB: '#d9f5df', sun: '#ffdba0' },
    'Crystal': { sky: '#8fb6ff', haze: '#bed5ff', water: '#2a5a9f', landLow: '#1a2d66', landHigh: '#b3c6ff', cloudA: '#eef4ff', cloudB: '#dce6ff', sun: '#ffd6b3' },
    'Storm': { sky: '#6f8aa8', haze: '#9cb3c9', water: '#204e6e', landLow: '#1b2738', landHigh: '#9cb3c9', cloudA: '#eef2f6', cloudB: '#d8e2ee', sun: '#ffd6b0' },
    'Fungal': { sky: '#9e8fd9', haze: '#c2b6f0', water: '#2f5f64', landLow: '#1e1634', landHigh: '#c7b0ef', cloudA: '#f4ebff', cloudB: '#e4d8ff', sun: '#ffd2c7' },
    'Space Station': { sky: '#6f7b95', haze: '#92a2c0', water: '#22324a', landLow: '#0f1524', landHigh: '#6c849e', cloudA: '#e0e6f0', cloudB: '#c8d2e3', sun: '#ffd9a0' }
};
const ALIEN_NAME_PREFIXES = ['Zor', 'Qin', 'Vel', 'Xar', 'Lum', 'Or', 'Tal', 'Ryn', 'Shi', 'Vor', 'Kry', 'Neb', 'Sol', 'Fer', 'Gly'];
const ALIEN_NAME_SUFFIXES = ['ak', 'en', 'ar', 'oth', 'ial', 'uun', 'ora', 'eth', 'een', 'ix', 'ara', 'ess', 'uun', 'ex', 'aal'];
const ALIEN_FLORA = ['biolume fern', 'crystal reed', 'spore bloom', 'sky vine', 'mica moss', 'drift cactus', 'prism orchid', 'ember shrub', 'shiver pine', 'void lotus'];
const ALIEN_FAUNA = ['float whale', 'tri-limbed runner', 'plasma crab', 'glider manta', 'chroma fox', 'shellback tortus', 'spore stag', 'ember gecko', 'sky jelly', 'orb pup'];
const ALIEN_EMOJIS = ['👾', '🦎', '🦂', '🦀', '🦋', '🦕', '🪼', '🪲', '🪻', '🦊', '🧬'];
const FLORA_EMOJIS = ['🌿', '🍄', '🌺', '🌵', '🪴', '🌾', '🍃', '🪷', '🌼', '🌲'];
const STATION_PREFIXES = ['Atlas', 'Horizon', 'Sentinel', 'Beacon', 'Drifter', 'Aurora', 'Relay', 'Harbor', 'Waypoint', 'Haven'];
const STATION_SUFFIXES = ['I', 'II', 'III', 'IV', 'V', 'Alpha', 'Beta', 'Gamma', 'Prime', 'Sigma'];

function generateStarClusterName() {
    const prefix = STAR_PREFIXES[Math.floor(Math.random() * STAR_PREFIXES.length)];
    const suffix = STAR_SUFFIXES[Math.floor(Math.random() * STAR_SUFFIXES.length)];
    const number = Math.floor(Math.random() * 999) + 1;
    return `${prefix}-${suffix} ${number}`;
}

function generatePlanetName() {
    const prefix = PLANET_PREFIXES[Math.floor(Math.random() * PLANET_PREFIXES.length)];
    const suffix = PLANET_SUFFIXES[Math.floor(Math.random() * PLANET_SUFFIXES.length)];
    const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26)); // A-Z
    return `${prefix}${suffix}-${letter}`;
}

function generateSpaceStationName() {
    const prefix = STATION_PREFIXES[Math.floor(Math.random() * STATION_PREFIXES.length)];
    const suffix = STATION_SUFFIXES[Math.floor(Math.random() * STATION_SUFFIXES.length)];
    return `${prefix} Station ${suffix}`;
}

function generateAlienName() {
    const prefix = ALIEN_NAME_PREFIXES[Math.floor(Math.random() * ALIEN_NAME_PREFIXES.length)];
    const suffix = ALIEN_NAME_SUFFIXES[Math.floor(Math.random() * ALIEN_NAME_SUFFIXES.length)];
    return `${prefix}${suffix}`;
}

function applyPlanetPalette(planet) {
    if (!spaceBattlefield) return;
    const palette = PLANET_PALETTES[planet?.type] || PLANET_PALETTES.default;
    Object.entries(palette).forEach(([key, value]) => {
        spaceBattlefield.style.setProperty(`--planet-${key}`, value);
    });
}

function generateStarCluster() {
    const planets = [];
    const planetCount = 6 + Math.floor(Math.random() * 3); // 6-8 planets
    for (let i = 0; i < planetCount; i++) {
        planets.push({
            id: `planet-${Date.now()}-${i}`,
            name: generatePlanetName(),
            type: PLANET_TYPES[Math.floor(Math.random() * PLANET_TYPES.length)],
            explored: false
        });
    }

    // Chance to add a roaming station
    if (Math.random() < 0.7) {
        planets.push({
            id: `station-${Date.now()}`,
            name: generateSpaceStationName(),
            type: 'Space Station',
            explored: false,
            hostile: Math.random() < 0.35
        });
    }
    return {
        id: `cluster-${Date.now()}`,
        name: generateStarClusterName(),
        planets
    };
}

let spaceTickInterval = null;
let spaceLastEnemyFire = 0;

function isSpaceUnlocked() {
    return playerData.level >= SPACE_UNLOCK_LEVEL;
}

function updateSpaceEntryCard() {
    if (!enterSpaceBtn) return;
    const unlocked = isSpaceUnlocked();
    enterSpaceBtn.disabled = !unlocked;
    enterSpaceBtn.textContent = unlocked ? 'Enter Space' : 'Unlocks at Level 3';
}

function toggleSpaceOverlay(show) {
    if (!spaceOverlay) return;
    spaceOverlay.classList.toggle('hidden', !show);
}

function formatSpaceTime(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
}

function ensureSpaceMission() {
    // Initialize star cluster if not present
    if (!playerData.space.currentCluster) {
        playerData.space.currentCluster = generateStarCluster();
    }
    if (!playerData.space.mission || playerData.space.missionCompleted) {
        const desc = SPACE_MISSION_TEMPLATES[Math.floor(Math.random() * SPACE_MISSION_TEMPLATES.length)];
        const isBoss = Math.random() < 0.2;
        const modRoll = Math.random();
        let modifier = null;
        if (modRoll < 0.25) modifier = 'nebula';
        else if (modRoll < 0.5) modifier = 'debris';
        else if (modRoll < 0.65) modifier = 'wind';
        playerData.space.mission = { id: `mission-${Date.now()}`, description: desc, type: isBoss ? 'boss' : 'normal', modifier };
        playerData.space.missionCompleted = false;
        playerData.space.timerEndsAt = Date.now() + SPACE_TIMER_MS;
        playerData.space.ships = [];
        playerData.space.asteroids = [];
        playerData.space.nextAsteroidAt = Date.now() + SPACE_ASTEROID_INTERVAL_MS;
        playerData.space.missiles = 15;
        playerData.space.bullets = 100;
        playerData.space.nextRailAt = null;
        addLogEntry('New space mission started. Ships inbound.');
        savePlayerData();
    }
    if (!playerData.space.timerEndsAt) {
        playerData.space.timerEndsAt = Date.now() + SPACE_TIMER_MS;
    }
    if (!playerData.space.nextAsteroidAt) {
        playerData.space.nextAsteroidAt = Date.now() + SPACE_ASTEROID_INTERVAL_MS;
    }
}

function enterSpace() {
    if (!isSpaceUnlocked()) return;
    ensureSpaceMission();
    playerData.space.inSpace = true;
    savePlayerData();
    toggleSpaceOverlay(true);
    updateSpaceUI();
    startSpaceTick();
}

function exitSpace() {
    playerData.space.inSpace = false;
    savePlayerData();
    toggleSpaceOverlay(false);
}

function spawnSpaceShips() {
    if (playerData.space.ships && playerData.space.ships.length) return;
    if (playerData.space.mission && playerData.space.mission.type === 'boss') {
        playerData.space.ships = [{ id: 'boss-ship', integrity: 10, alive: true, boss: true }];
    } else {
        playerData.space.ships = Array.from({ length: SPACE_ENEMY_COUNT }).map((_, idx) => ({ id: `ship-${idx + 1}`, integrity: SPACE_SHIP_HEALTH, alive: true }));
    }
    spaceLastEnemyFire = Date.now();
    addLogEntry(playerData.space.mission && playerData.space.mission.type === 'boss' ? 'Boss ship has arrived!' : 'Enemy ships have arrived!');
    savePlayerData();
    updateSpaceUI();
}

function spawnAsteroids() {
    playerData.space.asteroids = Array.from({ length: SPACE_ASTEROID_COUNT }).map((_, idx) => ({ id: `asteroid-${Date.now()}-${idx + 1}` }));
    playerData.space.nextAsteroidAt = Date.now() + SPACE_ASTEROID_INTERVAL_MS;
    addLogEntry(`Asteroid cluster detected: ${SPACE_ASTEROID_COUNT} incoming.`);
    savePlayerData();
    renderAsteroidsOverlay();
    updateSpaceUI();
}

function getAliveShips() {
    return (playerData.space.ships || []).filter(s => s.alive);
}

function updateSpaceShipStatus() {
    if (!spaceShipsStatus || !spaceBattlefield) return;
    const alive = getAliveShips().length;
    const asteroidCount = (playerData.space.asteroids || []).length;
    spaceBattlefield.classList.remove('space-status-starry', 'space-status-asteroids', 'space-status-ships', 'paused');
    spaceBattlefield.classList.remove(
        'space-status-planet-rocky',
        'space-status-planet-ice',
        'space-status-planet-gas',
        'space-status-planet-desert',
        'space-status-planet-ocean',
        'space-status-planet-lava',
        'space-status-planet-jungle',
        'space-status-planet-crystal',
        'space-status-planet-storm',
        'space-status-planet-fungal',
        'space-status-planet-space-station'
    );
    spaceBattlefield.classList.remove('space-wind');

    if (!playerData.space.landedPlanet) {
        clearPlanetSurfaceDecorations();
    }
    
    // Render player ship if not present
    if (!spaceBattlefield.querySelector('.space-player-ship')) {
        const playerShip = document.createElement('div');
        playerShip.className = 'space-player-ship';
        playerShip.textContent = '🚀';
        spaceBattlefield.appendChild(playerShip);
    }
    
    // Show planet surface if landed
    if (playerData.space.landedPlanet) {
        const planet = playerData.space.currentCluster?.planets.find(p => p.id === playerData.space.landedPlanet);
        spaceShipsStatus.textContent = planet ? `Exploring ${planet.name} surface` : 'Landed on planet';
        // Apply terrain class based on planet type
        if (planet) {
            applyPlanetPalette(planet);
            const terrainClass = `space-status-planet-${planet.type.toLowerCase().replace(' ', '-')}`;
            spaceBattlefield.classList.add(terrainClass);
        }
    } else if (playerData.space.missionCompleted) {
        spaceShipsStatus.textContent = 'Mission complete. Sector clear.';
        spaceBattlefield.classList.add('space-status-starry');
    } else if (asteroidCount > 0) {
        spaceShipsStatus.textContent = `Asteroids inbound: ${asteroidCount} rocks`; 
        spaceBattlefield.classList.add('space-status-starry', 'paused');
        spaceBattlefield.classList.add('space-status-asteroids');
    } else if (!playerData.space.ships || !playerData.space.ships.length) {
        spaceShipsStatus.textContent = '✨ Stars drift by';
        spaceBattlefield.classList.add('space-status-starry');
    } else {
        const isBoss = playerData.space.mission && playerData.space.mission.type === 'boss';
        spaceShipsStatus.textContent = isBoss ? `Boss integrity: ${alive ? playerData.space.ships[0].integrity : 0}/10` : `Enemy ships: ${alive}/${playerData.space.ships.length} remaining`;
        spaceBattlefield.classList.add('space-status-starry');
        spaceBattlefield.classList.add('space-status-ships');
    }
    // Apply wind modifier visual
    if (playerData.space.mission && playerData.space.mission.modifier === 'wind') {
        spaceBattlefield.classList.add('space-wind');
    }
}

function renderAsteroidsOverlay() {
    if (!spaceAsteroidOverlay) return;
    spaceAsteroidOverlay.innerHTML = '';
    const asteroids = playerData.space.asteroids || [];
    const count = asteroids.length;
    for (let i = 0; i < count; i++) {
        const a = asteroids[i];
        const span = document.createElement('span');
        span.className = 'rock';
        span.textContent = '🪨';
        span.dataset.asteroidId = a.id;
        const y = Math.round(((i + 0.5) / Math.max(1, count)) * 90);
        const dur = 8 + (i % 3);
        const delay = (i * 1.2) % 4;
        span.style.top = `${y}%`;
        span.style.animationDuration = `${dur}s`;
        span.style.animationDelay = `${delay}s`;
        spaceAsteroidOverlay.appendChild(span);
    }
}

function clearPlanetSurfaceDecorations() {
    if (!spaceBattlefield) return;
    // Clear planet intervals
    if (planetSurfaceIntervals && planetSurfaceIntervals.length) {
        planetSurfaceIntervals.forEach(id => clearInterval(id));
        planetSurfaceIntervals = [];
    }
    spaceBattlefield.querySelectorAll('.planet-life-layer, .station-dock-layer, .planet-atmo-layer, .planet-cloud-layer, .planet-ground-parallax, .planet-detail-layer, .landed-spaceship, .planet-dog').forEach(el => el.remove());
}

function renderPlanetAtmosphere(planet) {
    if (!spaceBattlefield) return;
    const palette = PLANET_PALETTES[planet?.type] || PLANET_PALETTES.default;
    const slug = planet?.type ? planet.type.toLowerCase().replace(' ', '-') : 'rocky';
    const ground = document.createElement('div');
    ground.className = 'planet-ground-parallax';
    ground.style.setProperty('--planet-sky', palette.sky);
    ground.style.setProperty('--planet-haze', palette.haze);
    ground.style.setProperty('--planet-water', palette.water);
    ground.style.setProperty('--planet-land-low', palette.landLow);
    ground.style.setProperty('--planet-land-high', palette.landHigh);
    ground.style.setProperty('--planet-sun', palette.sun);

    const detail = document.createElement('div');
    detail.className = `planet-detail-layer type-${slug}`;

    const atmo = document.createElement('div');
    atmo.className = 'planet-atmo-layer';
    atmo.style.setProperty('--planet-sky', palette.sky);
    atmo.style.setProperty('--planet-haze', palette.haze);
    atmo.style.setProperty('--planet-sun', palette.sun);

    const clouds = document.createElement('div');
    clouds.className = 'planet-cloud-layer';
    clouds.style.setProperty('--planet-cloud-a', palette.cloudA);
    clouds.style.setProperty('--planet-cloud-b', palette.cloudB);
    clouds.style.setProperty('--planet-sky', palette.sky);

    spaceBattlefield.appendChild(ground);
    spaceBattlefield.appendChild(detail);
    spaceBattlefield.appendChild(atmo);
    spaceBattlefield.appendChild(clouds);
}

function renderPlanetLife(planet) {
    if (!spaceBattlefield) return;
    const layer = document.createElement('div');
    layer.className = 'planet-life-layer';
    
    // Add spaceship landing
    const spaceship = document.createElement('div');
    spaceship.className = 'landed-spaceship';
    spaceship.textContent = '🚀';
    layer.appendChild(spaceship);
    
    // Add controllable dog (arrow keys move, Space attack)
    setTimeout(() => {
        const dog = document.createElement('div');
        dog.className = 'planet-dog';
        dog.style.left = '50%';
        dog.style.bottom = '14%';
        dog.textContent = '🐕';
        layer.appendChild(dog);
        initDogControl(dog);
    }, 1000);
    
    const floraCount = 8 + Math.floor(Math.random() * 6);
    for (let i = 0; i < floraCount; i++) {
        const flora = document.createElement('div');
        flora.className = 'planet-flora';
        const emoji = FLORA_EMOJIS[Math.floor(Math.random() * FLORA_EMOJIS.length)];
        const floraName = ALIEN_FLORA[Math.floor(Math.random() * ALIEN_FLORA.length)];
        flora.textContent = emoji;
        flora.title = floraName;
        flora.style.left = `${8 + Math.random() * 84}%`;
        flora.style.bottom = `${Math.random() * 20}%`;
        flora.style.animationDelay = `${Math.random() * 3}s`;
        layer.appendChild(flora);
    }
    const walkerCount = 18 + Math.floor(Math.random() * 12);
    for (let i = 0; i < walkerCount; i++) {
        createAlienCreature(layer);
    }
    // Toggle creatures to hostile state randomly and keep them hostile
    const hostileInterval = setInterval(() => {
        if (!playerData.space.landedPlanet) return;
        const creatures = Array.from(layer.querySelectorAll('.alien-creature'));
        if (!creatures.length) return;
        const currentHostiles = layer.querySelectorAll('.alien-creature.hostile').length;
        if (currentHostiles >= 3) return; // stricter cap: max 3 hostiles
        const target = creatures[Math.floor(Math.random() * creatures.length)];
        target.classList.add('hostile');
        target.classList.remove('neutral');
        addLogEntry('⚠️ Alien creature turns hostile!');
    }, 3000 + Math.random() * 3000);
    planetSurfaceIntervals.push(hostileInterval);

    // Continuous creature spawning to make creatures keep appearing
    const maxCreatures = 80;
    const spawnInterval = setInterval(() => {
        if (!playerData.space.landedPlanet) return;
        const current = layer.querySelectorAll('.alien-creature').length;
        const addCount = Math.min(3 + Math.floor(Math.random() * 3), Math.max(0, maxCreatures - current));
        for (let i = 0; i < addCount; i++) {
            createAlienCreature(layer);
        }
    }, 1200);
    planetSurfaceIntervals.push(spawnInterval);

    // Hostile creatures chase the dog and attack on contact
    const chaseInterval = setInterval(() => {
        if (!playerData.space.landedPlanet) return;
        if (!dogControl || !dogControl.el) return;
        const dogX = dogControl.x;
        const dogY = dogControl.y;
        const hostiles = Array.from(layer.querySelectorAll('.alien-creature.hostile'));
        if (!hostiles.length) return;
        const layerRect = layer.getBoundingClientRect();
        hostiles.forEach(creature => {
            // Stop default walking animation and switch to position-based chase
            creature.style.animation = 'none';
            // Initialize left% if absent by converting current position
            if (!creature.dataset.leftPercent) {
                const r = creature.getBoundingClientRect();
                const leftPercent = ((r.left - layerRect.left) / layerRect.width) * 100;
                creature.dataset.leftPercent = String(Math.max(2, Math.min(98, leftPercent)));
            }
            if (!creature.dataset.bottomPercent) {
                // Use existing style.bottom if available, else compute
                const bottomStyle = parseFloat(creature.style.bottom || '0');
                if (bottomStyle) creature.dataset.bottomPercent = String(bottomStyle);
                else {
                    const r = creature.getBoundingClientRect();
                    const bottomPercent = ((layerRect.bottom - r.bottom) / layerRect.height) * 100;
                    creature.dataset.bottomPercent = String(Math.max(4, Math.min(96, bottomPercent)));
                }
            }
            let cx = parseFloat(creature.dataset.leftPercent || '50');
            let cy = parseFloat(creature.dataset.bottomPercent || '12');
            const baseSpeed = 2; // very slow base
            const sizeSpeedFactor = (creature.dataset.size === 'big') ? 0.7 : 1;
            const speed = baseSpeed * sizeSpeedFactor;
            const dt = 0.06; // ~60ms per tick
            const dx = Math.sign(dogX - cx);
            const dy = Math.sign(dogY - cy);
            cx = Math.max(2, Math.min(98, cx + dx * speed * dt));
            cy = Math.max(4, Math.min(96, cy + dy * speed * dt));
            creature.dataset.leftPercent = String(cx);
            creature.dataset.bottomPercent = String(cy);
            creature.style.left = `${cx}%`;
            creature.style.bottom = `${cy}%`;
            // Face the dog direction and preserve scale for big creatures
            const scale = creature.dataset.size === 'big' ? 1.6 : 1.0;
            creature.style.transform = `${dogX < cx ? 'scaleX(-1)' : 'scaleX(1)'} scale(${scale})`;
            // Check contact for attack
            const dr = dogControl.el.getBoundingClientRect();
            const cr = creature.getBoundingClientRect();
            const distPx = Math.hypot((cr.left + cr.width / 2) - (dr.left + dr.width / 2), (cr.top + cr.height / 2) - (dr.top + dr.height / 2));
            if (distPx < 40) {
                handleDogHitByCreature(creature);
            }
            // Show feed prompt if within ~80px
            const promptRadius = 80;
            let prompt = creature.querySelector('.feed-prompt');
            if (distPx <= promptRadius) {
                if (!prompt) {
                    prompt = document.createElement('div');
                    prompt.className = 'feed-prompt';
                    prompt.textContent = 'Feed meat (F)';
                    prompt.style.position = 'absolute';
                    prompt.style.left = '50%';
                    prompt.style.transform = 'translateX(-50%)';
                    prompt.style.bottom = '110%';
                    prompt.style.padding = '2px 6px';
                    prompt.style.fontSize = '12px';
                    prompt.style.color = '#fff';
                    prompt.style.background = 'rgba(0,0,0,0.6)';
                    prompt.style.borderRadius = '6px';
                    creature.appendChild(prompt);
                }
            } else if (prompt) {
                prompt.remove();
            }
        });
    }, 60);
    planetSurfaceIntervals.push(chaseInterval);
    spaceBattlefield.appendChild(layer);
}

// Helper: create a single alien creature, spread widely across the layer
function createAlienCreature(layer) {
    const walker = document.createElement('div');
    // Randomly choose neutral or hostile; hostile stays red
    const facing = Math.random() > 0.5 ? 'rtl' : 'ltr';
    let isHostile = Math.random() < 0.2;
    // Enforce cap of 3 hostile creatures at a time
    const currentHostiles = layer.querySelectorAll('.alien-creature.hostile').length;
    if (currentHostiles >= 3) isHostile = false;
    walker.className = `planet-walker alien-creature ${facing} ${isHostile ? 'hostile' : 'neutral'}`;
    // Size variant
    const isBig = Math.random() < 0.25;
    walker.dataset.size = isBig ? 'big' : 'small';
    const faunaName = ALIEN_FAUNA[Math.floor(Math.random() * ALIEN_FAUNA.length)];
    const alienName = generateAlienName();
    // Spread out across the whole layer
    walker.style.left = `${2 + Math.random() * 96}%`;
    walker.style.bottom = `${4 + Math.random() * 92}%`;
    walker.style.animationDuration = `${10 + Math.random() * 10}s`;
    walker.style.animationDelay = `${Math.random() * 2}s`;
    if (isBig) {
        walker.style.transform = 'scale(1.6)';
    }
    const body = document.createElement('div');
    body.className = 'creature-body';
    const eye = document.createElement('div');
    eye.className = 'creature-eye';
    body.appendChild(eye);
    walker.appendChild(body);
    const label = document.createElement('span');
    label.className = 'walker-label';
    label.textContent = `${alienName} the ${faunaName}`;
    walker.appendChild(label);
    layer.appendChild(walker);
}

function renderStationDock(station) {
    if (!spaceBattlefield) return;
    clearPlanetSurfaceDecorations();
    const layer = document.createElement('div');
    layer.className = 'station-dock-layer';
    const beacon = document.createElement('div');
    beacon.className = 'station-beacon';
    beacon.textContent = '🛰️';
    const name = document.createElement('div');
    name.className = 'station-name';
    name.textContent = `${station.name}${station.hostile ? ' (guarded)' : ''}`;
    const note = document.createElement('div');
    note.className = 'station-note';
    note.textContent = station.hostile ? 'Maintain distance.' : 'Docking corridor aligned.';
    layer.appendChild(beacon);
    layer.appendChild(name);
    layer.appendChild(note);
    spaceBattlefield.appendChild(layer);
}

function updateSpaceAmmoDisplay() {
    if (spaceMissilesEl) spaceMissilesEl.textContent = playerData.space.missiles;
    if (spaceBulletsEl) spaceBulletsEl.textContent = playerData.space.bullets;
    if (spaceBombsEl) spaceBombsEl.textContent = playerData.space.bombs;
}

function updateSpaceCurrencyDisplay() {
    if (spaceRainbowCountEl) spaceRainbowCountEl.textContent = stats.rainbow || 0;
}

function updateSpaceButtons() {
    const hasTargets = getAliveShips().length > 0 || (playerData.space.asteroids && playerData.space.asteroids.length > 0);
    if (fireMissileBtn) fireMissileBtn.disabled = !(playerData.space.inSpace && playerData.space.missiles > 0);
    if (fireBulletBtn) fireBulletBtn.disabled = !(playerData.space.inSpace && playerData.space.bullets > 0);
    if (fireRailshotBtn) fireRailshotBtn.disabled = !(playerData.space.inSpace && (!playerData.space.nextRailAt || Date.now() >= playerData.space.nextRailAt));
    if (fireBombBtn) fireBombBtn.disabled = !(playerData.space.inSpace && playerData.space.bombs > 0);
    const unlocked = isSpaceUnlocked();
    [buySpaceBulletsTop, buySpaceBulletsBottom, buySpaceMissilesTop, buySpaceMissilesBottom].forEach(btn => {
        if (!btn) return;
        btn.disabled = !unlocked || stats.rainbow < 1;
    });
    const buyBombsBtn = document.getElementById('buySpaceBombsBottom');
    if (buyBombsBtn) buyBombsBtn.disabled = !unlocked || stats.rainbow < 5;
    // Nebula modifier jams missiles
    if (playerData.space.mission && playerData.space.mission.modifier === 'nebula' && fireMissileBtn) {
        fireMissileBtn.disabled = true;
        fireMissileBtn.title = 'Nebula interference: missiles jammed';
    } else if (fireMissileBtn) {
        fireMissileBtn.title = '';
    }
}

function updateSpaceMissionDisplay() {
    if (spaceMissionText && playerData.space.mission) {
        const mod = playerData.space.mission.modifier ? ` • Modifier: ${playerData.space.mission.modifier}` : '';
        const type = playerData.space.mission.type === 'boss' ? ' (Boss)' : '';
        const status = playerData.space.missionCompleted ? 'Complete! Claiming reward granted.' : `${playerData.space.mission.description}${type}${mod}`;
        spaceMissionText.textContent = status;
    }
    if (spaceMissionRewardEl) {
        spaceMissionRewardEl.textContent = 'Reward: 100 XP + 1 🌈 (complete mission)';
    }
}

function updateSpaceTimerDisplay() {
    if (!spaceTimerEl) return;
    if (playerData.space.missionCompleted) {
        spaceTimerEl.textContent = 'Mission complete';
        return;
    }
    const now = Date.now();
    const remaining = (playerData.space.timerEndsAt || now) - now;
    if (remaining > 0) {
        spaceTimerEl.textContent = `Ships arrive in ${formatSpaceTime(remaining)}`;
    } else if (getAliveShips().length > 0) {
        spaceTimerEl.textContent = 'Enemy ships in range';
    } else {
        spaceTimerEl.textContent = 'Waiting for ships';
    }
}

function updateAsteroidTimerDisplay() {
    if (!spaceAsteroidTimerEl) return;
    if (playerData.space.missionCompleted) {
        spaceAsteroidTimerEl.textContent = 'Asteroids clear';
        return;
    }
    const now = Date.now();
    const target = playerData.space.nextAsteroidAt || (now + SPACE_ASTEROID_INTERVAL_MS);
    const remaining = target - now;
    if (remaining > 0) {
        spaceAsteroidTimerEl.textContent = `Asteroids in ${formatSpaceTime(remaining)}`;
    } else {
        spaceAsteroidTimerEl.textContent = 'Asteroids passing now';
    }
}

function updateNavigationPanel() {
    const navPanel = document.getElementById('spaceNavPanel');
    const clusterNameEl = document.getElementById('currentClusterName');
    const planetsListEl = document.getElementById('planetsList');
    const hyperdriveBtn = document.getElementById('hyperdriveBtn');
    const launchBtn = document.getElementById('launchBtn');
    
    if (!navPanel || !playerData.space.inSpace) {
        if (navPanel) navPanel.style.display = 'none';
        return;
    }
    
    navPanel.style.display = 'block';
    
    // Display current cluster
    if (clusterNameEl && playerData.space.currentCluster) {
        clusterNameEl.textContent = playerData.space.currentCluster.name;
    }
    
    // Display planets
    if (planetsListEl && playerData.space.currentCluster) {
        planetsListEl.innerHTML = '';
        playerData.space.currentCluster.planets.forEach(planet => {
            const btn = document.createElement('button');
            btn.className = 'planet-btn';
            if (planet.explored) btn.classList.add('explored');
            if (playerData.space.landedPlanet === planet.id) btn.classList.add('landed');
            const isStation = planet.type === 'Space Station';
            if (isStation) btn.classList.add('station');
            if (isStation && planet.hostile) {
                btn.classList.add('hostile');
                btn.disabled = true;
            }
            const hostLabel = isStation && planet.hostile ? ' 🚫' : '';
            const friendlyLabel = isStation && !planet.hostile ? ' 🛰️' : '';
            btn.textContent = `${planet.name} (${planet.type})${friendlyLabel}${hostLabel}${planet.explored ? ' ✓' : ''}`;
            btn.onclick = () => landOnPlanet(planet.id);
            planetsListEl.appendChild(btn);
        });
    }
    
    // Hyperdrive button
    if (hyperdriveBtn) {
        const canJump = stats.gold >= HYPERDRIVE_COST && !playerData.space.landedPlanet;
        hyperdriveBtn.disabled = !canJump;
        hyperdriveBtn.textContent = `Hyperdrive Jump (${HYPERDRIVE_COST} 🥇)`;
    }
    
    // Launch button (only show if landed)
    if (launchBtn) {
        launchBtn.style.display = playerData.space.landedPlanet ? 'block' : 'none';
    }
}

function hyperdriveJump() {
    if (stats.gold < HYPERDRIVE_COST) {
        addLogEntry(`Need ${HYPERDRIVE_COST} gold frisbees for hyperdrive.`);
        return;
    }
    if (playerData.space.landedPlanet) {
        addLogEntry('Launch from planet before jumping.');
        return;
    }
    
    stats.gold -= HYPERDRIVE_COST;
    playerData.space.currentCluster = generateStarCluster();
    
    // Reset mission for new cluster
    playerData.space.mission = null;
    playerData.space.missionCompleted = false;
    playerData.space.ships = [];
    playerData.space.asteroids = [];
    ensureSpaceMission();
    
    addLogEntry(`Jumped to ${playerData.space.currentCluster.name}!`);
    savePlayerData();
    saveStats();
    updateSpaceUI();
    updateStats();
}

function landOnPlanet(planetId) {
    if (playerData.space.landedPlanet) {
        addLogEntry('Already landed on a planet.');
        return;
    }
    
    const planet = playerData.space.currentCluster.planets.find(p => p.id === planetId);
    if (!planet) return;

    if (planet.type === 'Space Station' && planet.hostile) {
        addLogEntry(`${planet.name} is hostile. Docking denied.`);
        return;
    }
    
    playerData.space.landedPlanet = planetId;
    playerData.space.exploring = true;
    currentSurfaceRegion = 0;
    clearPlanetSurfaceDecorations();
    applyPlanetPalette(planet);
    
    // Mark as explored
    if (!planet.explored) {
        planet.explored = true;
        
        // Give exploration rewards
        const xpReward = Math.floor(Math.random() * 50) + 50; // 50-100 XP
        playerData.xp += xpReward;
        addLogEntry(`Landed on ${planet.name}. Discovered new terrain!`);
        addLogEntry(`Exploration granted ${xpReward} XP.`);
        
        // Give frisbees on landing
        const rainbowReward = Math.floor(Math.random() * 2) + 1; // 1-2
        const goldReward = Math.floor(Math.random() * 3) + 1; // 1-3
        const silverReward = Math.floor(Math.random() * 4) + 2; // 2-5
        const bronzeReward = Math.floor(Math.random() * 5) + 3; // 3-7
        
        stats.rainbow += rainbowReward;
        stats.gold += goldReward;
        stats.silver += silverReward;
        stats.bronze += bronzeReward;
        
        addLogEntry(`Found ${rainbowReward} 🌈, ${goldReward} 🥇, ${silverReward} 🥈, ${bronzeReward} 🥉 frisbees!`);
        
        // Random resource reward based on planet type
        if (planet.type === 'Rocky') {
            const ore = Math.floor(Math.random() * 3) + 1;
            playerData.resources.bronzeOre = (playerData.resources.bronzeOre || 0) + ore;
            addLogEntry(`Found ${ore} Bronze Ore.`);
        } else if (planet.type === 'Gas Giant') {
            const gold = Math.floor(Math.random() * 3) + 2;
            stats.gold += gold;
            addLogEntry(`Harvested ${gold} Gold Frisbees from gas clouds.`);
        } else if (planet.type === 'Ice World') {
            const silver = Math.floor(Math.random() * 3) + 2;
            playerData.resources.silverOre = (playerData.resources.silverOre || 0) + silver;
            addLogEntry(`Extracted ${silver} Silver Ore from ice canyons.`);
        } else if (planet.type === 'Desert') {
            const rainbow = 1;
            stats.rainbow += rainbow;
            addLogEntry(`Found ancient artifact: ${rainbow} Rainbow Frisbee.`);
        } else if (planet.type === 'Ocean') {
            const xpWob = Math.floor(Math.random() * 2) + 1;
            playerData.inventory.xpWobsSmall = (playerData.inventory.xpWobsSmall || 0) + xpWob;
            addLogEntry(`Ocean life yielded ${xpWob} Small XP Wobs.`);
        } else if (planet.type === 'Lava') {
            const goldOre = Math.floor(Math.random() * 2) + 1;
            playerData.resources.goldOre = (playerData.resources.goldOre || 0) + goldOre;
            addLogEntry(`Scooped ${goldOre} Gold Ore from lava rivers.`);
        } else if (planet.type === 'Jungle') {
            const wob = Math.floor(Math.random() * 2) + 1;
            playerData.resources.wobJuice = (playerData.resources.wobJuice || 0) + wob;
            addLogEntry(`Harvested ${wob} Wob Juice from bioluminescent vines.`);
        } else if (planet.type === 'Crystal') {
            const silver = Math.floor(Math.random() * 2) + 2;
            playerData.resources.silverOre = (playerData.resources.silverOre || 0) + silver;
            addLogEntry(`Cracked ${silver} Crystal Shards (Silver Ore).`);
        } else if (planet.type === 'Storm') {
            const missiles = Math.floor(Math.random() * 3) + 2;
            playerData.space.missiles += missiles;
            addLogEntry(`Captured ${missiles} charged missiles from storm energy.`);
        } else if (planet.type === 'Fungal') {
            const xpWob = 1;
            playerData.inventory.xpWobsSmall = (playerData.inventory.xpWobsSmall || 0) + xpWob;
            addLogEntry(`Spore fields gifted ${xpWob} Small XP Wob.`);
        } else if (planet.type === 'Space Station') {
            playerData.space.missiles += 5;
            playerData.space.bullets += 75;
            playerData.space.bombs = (playerData.space.bombs || 0) + 2;
            addLogEntry(`${planet.name} resupplied you: +5 missiles, +75 bullets, +2 bombs.`);
        }
        
        saveStats();
        checkLevelUp();
    } else {
        addLogEntry(`Landed on ${planet.name} (already explored).`);
    }
    
    renderPlanetAtmosphere(planet);
    renderPlanetLife(planet);
    if (planet.type === 'Space Station') {
        renderStationDock(planet);
    }

    savePlayerData();
    updateSpaceUI();
    updateStats();
    updateWobLabDisplay();
    updateInventoryDisplay();
}

function launchFromPlanet() {
    if (!playerData.space.landedPlanet) return;
    
    const planet = playerData.space.currentCluster.planets.find(p => p.id === playerData.space.landedPlanet);
    addLogEntry(`Launched from ${planet ? planet.name : 'planet'}.`);
    
    playerData.space.landedPlanet = null;
    playerData.space.exploring = false;
    deactivateDogControl();
    clearPlanetSurfaceDecorations();
    savePlayerData();
    updateSpaceUI();
}

function updateSpaceUI() {
    updateSpaceEntryCard();
    updateSpaceAmmoDisplay();
    updateSpaceCurrencyDisplay();
    updateSpaceMissionDisplay();
    updateSpaceShipStatus();
    updateSpaceTimerDisplay();
    updateAsteroidTimerDisplay();
    updateSpaceButtons();
    updateNavigationPanel();
}

function fireSpaceWeapon(type) {
    if (!playerData.space.inSpace) return;
    
    // Hunting mechanic: shoot aliens on planets for meat
    if (type === 'bullet' && playerData.space.landedPlanet) {
        const walkers = document.querySelectorAll('.planet-walker');
        if (walkers.length && playerData.space.bullets > 0) {
            playerData.space.bullets -= 1;
            // Hit 1-2 random walkers
            const numHits = Math.min(walkers.length, Math.random() > 0.5 ? 2 : 1);
            const targets = Array.from(walkers).sort(() => Math.random() - 0.5).slice(0, numHits);
            targets.forEach(walker => {
                const alienName = walker.querySelector('.walker-label')?.textContent || 'alien creature';
                walker.style.transition = 'opacity 0.3s, transform 0.3s';
                walker.style.opacity = '0';
                walker.style.transform = 'scale(0.5) translateY(-20px)';
                setTimeout(() => walker.remove(), 300);
                const meatGain = walker.dataset.size === 'big' ? 2 : 1;
                playerData.resources.meat = (playerData.resources.meat || 0) + meatGain;
                addLogEntry(`🎯 Hunted ${alienName} - gained ${meatGain} 🥩 meat`);
            });
            savePlayerData();
            updateSpaceUI();
            updateDogPanel();
            return;
        }
    }
    
    const ships = getAliveShips();
    const asteroids = playerData.space.asteroids || [];
    if (!ships.length && !asteroids.length) return;
    if (type === 'rail') {
        const now = Date.now();
        if (playerData.space.nextRailAt && now < playerData.space.nextRailAt) return;
        playerData.space.nextRailAt = now + SPACE_RAIL_COOLDOWN_MS;
    } else {
        const key = type === 'missile' ? 'missiles' : 'bullets';
        if (playerData.space[key] <= 0) return;
        const damage = type === 'missile' ? SPACE_MISSILE_DAMAGE : SPACE_BULLET_DAMAGE;
        playerData.space[key] -= 1;
        if (ships.length) {
            const target = ships[0];
            target.integrity = Math.max(0, (target.integrity || SPACE_SHIP_HEALTH) - damage);
            if (target.integrity <= 0) {
                target.alive = false;
                addLogEntry(`Destroyed ${target.id} with ${type === 'missile' ? 'a missile' : 'bullets'}.`);
            }
        } else if (asteroids.length) {
            const destroyed = asteroids.shift();
            addLogEntry(`${type === 'missile' ? 'Missile' : 'Fire'} obliterated ${destroyed.id}`);
            playerData.space.asteroids = asteroids;
            if (spaceAsteroidOverlay) {
                const el = spaceAsteroidOverlay.querySelector(`[data-asteroid-id="${destroyed.id}"]`);
                if (el) el.remove();
            }
            const roll = Math.random();
            if (roll < 0.2) {
                playerData.resources.goldOre = (playerData.resources.goldOre || 0) + 1;
                addLogEntry('Collected 1 Gold Ore from asteroid');
            } else if (roll < 0.7) {
                playerData.resources.silverOre = (playerData.resources.silverOre || 0) + 1;
                addLogEntry('Collected 1 Silver Ore from asteroid');
            } else {
                playerData.resources.bronzeOre = (playerData.resources.bronzeOre || 0) + 1;
                addLogEntry('Collected 1 Bronze Ore from asteroid');
            }
            updateWobLabDisplay();
            updateSmelterButtons();
        }
        savePlayerData();
        updateSpaceUI();
        checkSpaceMissionCompletion();
        return;
    }

    // Railshot effect: pierce two asteroids, or damage two ships in a line
    if (asteroids.length) {
        const destroyed = asteroids.shift();
        addLogEntry(`Railshot shredded ${destroyed.id}`);
        if (spaceAsteroidOverlay) {
            const el = spaceAsteroidOverlay.querySelector(`[data-asteroid-id="${destroyed.id}"]`);
            if (el) el.remove();
        }
        if (asteroids.length) {
            const destroyed2 = asteroids.shift();
            addLogEntry(`Railshot pierced ${destroyed2.id} as well`);
            if (spaceAsteroidOverlay) {
                const el2 = spaceAsteroidOverlay.querySelector(`[data-asteroid-id="${destroyed2.id}"]`);
                if (el2) el2.remove();
            }
        }
        playerData.space.asteroids = asteroids;
        // Railshot asteroid yields still drop from first asteroid only
        const roll = Math.random();
        if (roll < 0.2) {
            playerData.resources.goldOre = (playerData.resources.goldOre || 0) + 1;
            addLogEntry('Collected 1 Gold Ore from asteroid');
        } else if (roll < 0.7) {
            playerData.resources.silverOre = (playerData.resources.silverOre || 0) + 1;
            addLogEntry('Collected 1 Silver Ore from asteroid');
        } else {
            playerData.resources.bronzeOre = (playerData.resources.bronzeOre || 0) + 1;
            addLogEntry('Collected 1 Bronze Ore from asteroid');
        }
        updateWobLabDisplay();
        updateSmelterButtons();
    } else if (ships.length) {
        const primary = ships[0];
        primary.integrity = Math.max(0, (primary.integrity || SPACE_SHIP_HEALTH) - SPACE_RAIL_DAMAGE_PRIMARY);
        if (primary.integrity <= 0 && primary.alive) {
            primary.alive = false;
            addLogEntry(`Railshot destroyed ${primary.id}`);
        }
        if (ships.length > 1) {
            const secondary = ships[1];
            secondary.integrity = Math.max(0, (secondary.integrity || SPACE_SHIP_HEALTH) - SPACE_RAIL_DAMAGE_SECONDARY);
            if (secondary.integrity <= 0 && secondary.alive) {
                secondary.alive = false;
                addLogEntry(`Railshot finished ${secondary.id}`);
            }
        }
    }
    savePlayerData();
    updateSpaceUI();
    checkSpaceMissionCompletion();
}

function checkSpaceMissionCompletion() {
    const alive = getAliveShips().length;
    if (!playerData.space.missionCompleted && playerData.space.ships.length && alive === 0) {
        playerData.space.missionCompleted = true;
        addLogEntry('Space mission complete! +100 XP, +1 🌈');
        addXP(SPACE_MISSION_REWARD);
        stats.rainbow += 1;
        saveStats();
        updateStatsDisplay();
        updateSpaceUI();
        savePlayerData();
        updateSpaceUI();
    }
}

function buySpaceAmmo(type) {
    if (!isSpaceUnlocked()) return;
    const cost = type === 'bombs' ? 5 : 1;
    if (stats.rainbow < cost) return;
    stats.rainbow -= cost;
    if (type === 'bullets') {
        playerData.space.bullets += 50;
        addLogEntry('Bought 50 space bullets for 1 🌈');
    } else if (type === 'missiles') {
        playerData.space.missiles += 15;
        addLogEntry('Bought 15 missiles for 1 🌈');
    } else if (type === 'bombs') {
        playerData.space.bombs += 3;
        addLogEntry('Bought 3 bombs for 5 🌈');
    }
    savePlayerData();
    updateStats();
    updateSpaceUI();
}

function fireBomb() {
    if (!playerData.space.inSpace) return;
    if (playerData.space.bombs <= 0) return;
    
    const ships = getAliveShips();
    const asteroids = playerData.space.asteroids || [];
    
    if (!ships.length && !asteroids.length) return;
    
    playerData.space.bombs -= 1;
    
    // Destroy all ships
    if (ships.length) {
        ships.forEach(ship => {
            ship.alive = false;
            ship.integrity = 0;
        });
        addLogEntry(`💥 Bomb detonated! Destroyed ${ships.length} ship${ships.length > 1 ? 's' : ''}!`);
    }
    
    // Destroy all asteroids
    if (asteroids.length) {
        const count = asteroids.length;
        asteroids.forEach(asteroid => {
            // Give ore for each asteroid
            const roll = Math.random();
            if (roll < 0.2) {
                playerData.resources.goldOre = (playerData.resources.goldOre || 0) + 1;
            } else if (roll < 0.7) {
                playerData.resources.silverOre = (playerData.resources.silverOre || 0) + 1;
            } else {
                playerData.resources.bronzeOre = (playerData.resources.bronzeOre || 0) + 1;
            }
        });
        playerData.space.asteroids = [];
        addLogEntry(`💥 Bomb obliterated ${count} asteroid${count > 1 ? 's' : ''}!`);
        if (spaceAsteroidOverlay) spaceAsteroidOverlay.innerHTML = '';
    }
    
    savePlayerData();
    updateSpaceUI();
    updateWobLabDisplay();
    updateSmelterButtons();
    checkSpaceMissionCompletion();
}

function handleEnemyFire(now) {
    const alive = getAliveShips();
    if (!alive.length) return;
    if (now - spaceLastEnemyFire < SPACE_ENEMY_FIRE_MS) return;
    spaceLastEnemyFire = now;
    addLogEntry('Enemy ships fire back! Zeke dodges the volley.');
}

function startSpaceTick() {
    if (spaceTickInterval) return;
    if (playerData.space && !playerData.space.nextAsteroidAt && !playerData.space.missionCompleted) {
        playerData.space.nextAsteroidAt = Date.now() + SPACE_ASTEROID_INTERVAL_MS;
    }
    spaceTickInterval = setInterval(spaceTick, 1000);
}

function spaceTick() {
    const now = Date.now();
    if (!playerData.space) return;
    if (!playerData.space.missionCompleted && playerData.space.timerEndsAt && now >= playerData.space.timerEndsAt && (!playerData.space.ships || !playerData.space.ships.length)) {
        spawnSpaceShips();
    }
    if (!playerData.space.missionCompleted && playerData.space.nextAsteroidAt && now >= playerData.space.nextAsteroidAt) {
        spawnAsteroids();
    }
    handleEnemyFire(now);
    updateSpaceUI();
}

// Get today's date string
function getTodayString() {
    const today = new Date();
    return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
}

// Load daily rolls data
function loadDailyRolls() {
    const savedData = localStorage.getItem('zekeFresbeeRolls');
    if (savedData) {
        const data = JSON.parse(savedData);
        const today = getTodayString();
        
        // If it's a new day, reset the roll count
        if (data.date !== today) {
            return { date: today, count: 0 };
        }
        return data;
    }
    return { date: getTodayString(), count: 0 };
}

// Save daily rolls data
function saveDailyRolls(rollData) {
    localStorage.setItem('zekeFresbeeRolls', JSON.stringify(rollData));
}

// Get remaining rolls
function getRemainingRolls() {
    const rollData = loadDailyRolls();
    const upgradeBonus = playerData.rollsPerDayUpgrade || 0;
    return (MAX_ROLLS_PER_DAY + upgradeBonus) - rollData.count;
}

// Update rolls display
function updateRollsDisplay() {
    const remaining = getRemainingRolls();
    const upgradeBonus = playerData.rollsPerDayUpgrade || 0;
    const maxRolls = MAX_ROLLS_PER_DAY + upgradeBonus;
    rollsCount.textContent = `${remaining}/${maxRolls}`;
    
    // Update styling based on remaining rolls
    rollsRemaining.className = 'rolls-remaining';
    if (remaining === 0) {
        rollsRemaining.classList.add('depleted');
        rollButton.disabled = true;
        rollButton.textContent = 'No Rolls Left Today';
    } else if (remaining <= 5) {
        rollsRemaining.classList.add('low');
        rollButton.disabled = false;
        rollButton.textContent = 'Roll D20';
    } else {
        rollButton.disabled = false;
        rollButton.textContent = 'Roll D20';
    }
}

// Load player data from localStorage
function loadPlayerData() {
    const savedData = localStorage.getItem('zekeFrisbeePlayerData');
    if (savedData) {
        playerData = JSON.parse(savedData);
        if (!playerData.inventory) {
            playerData.inventory = { small: 0, medium: 0, huge: 0, mega: 0, ultra: 0 };
        }
        if (!playerData.inventory.mega) {
            playerData.inventory.mega = 0;
        }
        if (!playerData.inventory.ultra) {
            playerData.inventory.ultra = 0;
        }
        if (!playerData.resources) {
            playerData.resources = { wobJuice: 0, pureWobJuice: 0, wobCore: 0, bronzeOre: 0, silverOre: 0, goldOre: 0 };
        }
        if (!playerData.resources.wobCore) {
            playerData.resources.wobCore = 0;
        }
        if (!playerData.resources.hasOwnProperty('bronzeOre')) playerData.resources.bronzeOre = 0;
        if (!playerData.resources.hasOwnProperty('silverOre')) playerData.resources.silverOre = 0;
        if (!playerData.resources.hasOwnProperty('goldOre')) playerData.resources.goldOre = 0;
        if (!playerData.unlocked) {
            playerData.unlocked = { d100: false, adorableWobs: false };
        }
        if (!playerData.unlocked.hasOwnProperty('adorableWobs')) {
            playerData.unlocked.adorableWobs = false;
        }
        if (!playerData.dog) {
            playerData.dog = { level: 1 };
        }
        if (!playerData.missions) {
            playerData.missions = {
                date: getTodayString(),
                easy: { completed: false, progress: 0 },
                medium: { completed: false, progress: 0 },
                hard: { completed: false, progress: 0 }
            };
        }
        if (!playerData.achievements) {
            playerData.achievements = { date: getTodayString(), streaks: { ultima: 0, gold: 0 }, list: [] };
        }
        if (!playerData.achievements.streaks) {
            playerData.achievements.streaks = { ultima: 0, gold: 0 };
        }
        if (!Array.isArray(playerData.achievements.list)) {
            playerData.achievements.list = [];
        }
        if (!playerData.storage) {
            playerData.storage = { ultima: 0 };
        }
        if (!playerData.logs) {
            playerData.logs = [];
        }
        if (!playerData.pets) {
            playerData.pets = { owned: {}, active: null };
        }
        if (!playerData.pets.owned) playerData.pets.owned = {};
        if (!playerData.pets.hasOwnProperty('active')) playerData.pets.active = null;
        if (!playerData.space) {
            playerData.space = { inSpace: false, missiles: 15, bullets: 100, ships: [], asteroids: [], mission: null, missionCompleted: false, timerEndsAt: null, nextAsteroidAt: null, nextRailAt: null, currentCluster: null, landedPlanet: null, exploring: false };
        }
        if (!playerData.space.asteroids) playerData.space.asteroids = [];
        if (!playerData.space.hasOwnProperty('nextAsteroidAt')) playerData.space.nextAsteroidAt = null;
        if (!playerData.space.hasOwnProperty('nextRailAt')) playerData.space.nextRailAt = null;
        if (!playerData.space.hasOwnProperty('currentCluster')) playerData.space.currentCluster = null;
        if (!playerData.space.hasOwnProperty('landedPlanet')) playerData.space.landedPlanet = null;
        if (!playerData.space.hasOwnProperty('exploring')) playerData.space.exploring = false;
        if (!playerData.space.hasOwnProperty('bombs')) playerData.space.bombs = 3;
        if (!playerData.hasOwnProperty('rollsPerDayUpgrade')) playerData.rollsPerDayUpgrade = 0;
        checkMissionReset();
        checkAchievementsReset();
        updateLevelDisplay();
    }
}

// Save player data to localStorage
function savePlayerData() {
    localStorage.setItem('zekeFrisbeePlayerData', JSON.stringify(playerData));
}

function ensurePetData() {
    if (!playerData.pets) playerData.pets = { owned: {}, active: null };
    if (!playerData.pets.owned) playerData.pets.owned = {};
    if (!playerData.pets.hasOwnProperty('active')) playerData.pets.active = null;
    if (!playerData.pets.levels) playerData.pets.levels = {};
}

// Update level display
function updateLevelDisplay() {
    currentLevel.textContent = playerData.level;
    xpText.textContent = `${playerData.currentXP} / ${playerData.xpForNextLevel} XP`;
    const percentage = (playerData.currentXP / playerData.xpForNextLevel) * 100;
    xpBar.style.width = `${percentage}%`;
    updateShopVisibility();
    updateInventoryDisplay();
    updateSmelterVisibility();
    updateWobLabVisibility();
    updateWobLabDisplay();
    updateMissionsVisibility();
    updateAchievementsVisibility();
    updatePrestigeButton();
    updateSpaceEntryCard();
    if (rollD100Button) rollD100Button.disabled = !playerData.unlocked.d100;
}

// Add XP and check for level up
function addXP(amount) {
    playerData.currentXP += amount;
    
    // Check for level up
    while (playerData.currentXP >= playerData.xpForNextLevel) {
        playerData.currentXP -= playerData.xpForNextLevel;
        playerData.level++;
        playerData.xpForNextLevel += 5;
        // Level-up reward: +1 of each frisbee
        stats.rainbow += 1;
        stats.gold += 1;
        stats.silver += 1;
        stats.bronze += 1;
        saveStats();
        updateStatsDisplay();
        addLogEntry('Level up reward: +1 🌈, +1 🥇, +1 🥈, +1 🥉');
        
        // Show level up notification
        showLevelUpNotification();
    }
    
    savePlayerData();
    updateLevelDisplay();
    checkAdorableWobsUnlock();
}

// Show level up notification
function showLevelUpNotification() {
    const notification = document.createElement('div');
    notification.className = 'level-up-notification';
    notification.textContent = `🎉 Level ${playerData.level}! 🎉`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Shop helpers
function isShopUnlocked() {
    return playerData.level >= SHOP_UNLOCK_LEVEL;
}

function canAfford(cost) {
    for (const key in cost) {
        const amount = cost[key];
        if (Object.prototype.hasOwnProperty.call(stats, key)) {
            if (stats[key] < amount) return false;
        } else if (playerData.resources && Object.prototype.hasOwnProperty.call(playerData.resources, key)) {
            if (playerData.resources[key] < amount) return false;
        } else if (playerData.storage && Object.prototype.hasOwnProperty.call(playerData.storage, key)) {
            if (playerData.storage[key] < amount) return false;
        } else {
            return false;
        }
    }
    return true;
}

function formatCost(cost) {
    return Object.entries(cost)
        .map(([k, v]) => `${v} ${k}`)
        .join(', ');
}

function spendCost(cost) {
    for (const key in cost) {
        const amount = cost[key];
        if (Object.prototype.hasOwnProperty.call(stats, key)) {
            stats[key] -= amount;
        } else if (playerData.resources && Object.prototype.hasOwnProperty.call(playerData.resources, key)) {
            playerData.resources[key] -= amount;
        } else if (playerData.storage && Object.prototype.hasOwnProperty.call(playerData.storage, key)) {
            playerData.storage[key] -= amount;
        }
    }
    saveStats();
    savePlayerData();
    updateStatsDisplay();
    updateStorageDisplay();
    updateSpaceUI();
}

function updateShopVisibility() {
    if (!shopEl) return;
    const unlocked = isShopUnlocked();
    shopEl.setAttribute('aria-hidden', unlocked ? 'false' : 'true');
    shopEl.classList.toggle('locked', !unlocked);
    shopSubtitle.textContent = unlocked ? 'Spend frisbees to gain XP' : 'Unlocks at Level 3';
    updateShopButtons();
}

function updateShopButtons() {
    if (!shopEl) return;
    const unlocked = isShopUnlocked();
    const petOwned = (petId) => playerData.pets && playerData.pets.owned && playerData.pets.owned[petId];
    const map = [
        { btn: buySmallBtn, item: SHOP_ITEMS.small },
        { btn: buySmallBronzeBtn, item: SHOP_ITEMS.smallBronze },
        { btn: buySmallSilverBtn, item: SHOP_ITEMS.smallSilver },
        { btn: buyMediumBtn, item: SHOP_ITEMS.medium },
        { btn: buyHugeBtn, item: SHOP_ITEMS.huge },
        { btn: buyMegaBtn, item: SHOP_ITEMS.mega },
        { btn: buyUltraBtn, item: SHOP_ITEMS.ultra },
        { btn: buyD100Btn, item: SHOP_ITEMS.d100 },
        { btn: buyRocketCatBtn, item: SHOP_ITEMS.rocketCat },
        { btn: buyForgeMoleBtn, item: SHOP_ITEMS.forgeMole },
        { btn: buyCourierOwlBtn, item: SHOP_ITEMS.courierOwl },
        { btn: buyBubbleAxolotlBtn, item: SHOP_ITEMS.bubbleAxolotl },
        { btn: buyMeteorGeckoBtn, item: SHOP_ITEMS.meteorGecko },
        { btn: buyArchivistRaccoonBtn, item: SHOP_ITEMS.archivistRaccoon },
        { btn: buyThunderRabbitBtn, item: SHOP_ITEMS.thunderRabbit },
        { btn: buyHoloCrowBtn, item: SHOP_ITEMS.holoCrow },
        { btn: buyPetCoopBtn, item: SHOP_ITEMS.petCoop }
    ];
    map.forEach(({ btn, item }) => {
        if (!btn) return;
        const affordable = canAfford(item.cost);
        let text = 'Buy';
        let disabled = !(unlocked && affordable);
        if (item.type === 'unlock' && item.id === 'd100' && playerData.unlocked.d100) {
            text = 'Owned';
            disabled = true;
        }
        if (item.type === 'pet' && petOwned(item.petId)) {
            text = 'Adopted';
            disabled = true;
        }
        if (item.type === 'petUpgrade') {
            text = 'Build';
        }
        btn.disabled = disabled;
        btn.textContent = unlocked ? (affordable ? text : 'Need More') : 'Locked';
    });
}

function purchase(item) {
    if (!isShopUnlocked()) return;
    if (!canAfford(item.cost)) return;
    ensurePetData();
    spendCost(item.cost);
    if (item.type === 'unlock' && item.id === 'd100') {
        playerData.unlocked.d100 = true;
        savePlayerData();
        if (rollD100Button) rollD100Button.disabled = false;
        addLogEntry(`Bought ${item.name}`);
    } else if (item.type === 'pet') {
        if (playerData.pets.owned[item.petId]) {
            updateShopButtons();
            return;
        }
        playerData.pets.owned[item.petId] = true;
        playerData.pets.levels[item.petId] = playerData.pets.levels[item.petId] || 1;
        if (!playerData.pets.active) playerData.pets.active = item.petId;
        savePlayerData();
        addLogEntry(`Adopted ${item.name} (${formatCost(item.cost)})`);
        renderPetIdeas();
        renderPetZone();
    } else if (item.type === 'petUpgrade') {
        ensurePetData();
        Object.keys(playerData.pets.owned || {}).forEach(pid => {
            playerData.pets.levels[pid] = (playerData.pets.levels[pid] || 1) + 1;
        });
        savePlayerData();
        addLogEntry(`Built ${item.name} (+1 level to all pets)`);
        renderPetIdeas();
        renderPetZone();
    } else {
        // Add to inventory for XP wobs
        playerData.inventory[item.id] = (playerData.inventory[item.id] || 0) + 1;
        savePlayerData();
        updateInventoryDisplay();
        addLogEntry(`Bought ${item.name}`);
    }
    trackAchievements({ purchaseAction: true });
    updateShopButtons();
}

function updateInventoryDisplay() {
    if (invSmall) invSmall.textContent = playerData.inventory.small || 0;
    if (invMedium) invMedium.textContent = playerData.inventory.medium || 0;
    if (invHuge) invHuge.textContent = playerData.inventory.huge || 0;
    if (invMega) invMega.textContent = playerData.inventory.mega || 0;
    if (invUltra) invUltra.textContent = playerData.inventory.ultra || 0;
    if (useSmallBtn) useSmallBtn.disabled = (playerData.inventory.small || 0) <= 0;
    if (useMediumBtn) useMediumBtn.disabled = (playerData.inventory.medium || 0) <= 0;
    if (useHugeBtn) useHugeBtn.disabled = (playerData.inventory.huge || 0) <= 0;
    if (useMegaBtn) useMegaBtn.disabled = (playerData.inventory.mega || 0) <= 0;
    if (useUltraBtn) useUltraBtn.disabled = (playerData.inventory.ultra || 0) <= 0;
    if (useAllWobsBtn) {
        const total = (playerData.inventory.small||0) + (playerData.inventory.medium||0) + (playerData.inventory.huge||0) + (playerData.inventory.mega||0) + (playerData.inventory.ultra||0);
        useAllWobsBtn.disabled = total <= 0;
    }
}

function useItem(kind) {
    if (!playerData.inventory[kind] || playerData.inventory[kind] <= 0) return;
    const map = { small: 100, medium: 250, huge: 500, mega: 750, ultra: 1000 };
    const xp = map[kind] || 0;
    playerData.inventory[kind] -= 1;
    savePlayerData();
    addXP(xp);
    updateInventoryDisplay();
}

function useAllXPWobs() {
    const map = { small: 100, medium: 250, huge: 500, mega: 750, ultra: 1000 };
    const kinds = ['small','medium','huge','mega','ultra'];
    let totalXP = 0;
    const used = [];
    kinds.forEach(k => {
        const count = playerData.inventory[k] || 0;
        if (count > 0) {
            totalXP += count * (map[k] || 0);
            used.push(`${k} x${count}`);
            playerData.inventory[k] = 0;
        }
    });
    if (totalXP <= 0) return;
    savePlayerData();
    addXP(totalXP);
    updateInventoryDisplay();
    addLogEntry(`Used all XP Wobs (${used.join(', ')}) for +${totalXP} XP`);
}

// Wob Lab helpers
function isWobLabUnlocked() {
    return playerData.level >= WOB_LAB_UNLOCK_LEVEL;
}

function updateWobLabVisibility() {
    if (!wobLabEl) return;
    const unlocked = isWobLabUnlocked();
    wobLabEl.setAttribute('aria-hidden', unlocked ? 'false' : 'true');
    wobLabEl.classList.toggle('locked', !unlocked);
    if (labSubtitle) labSubtitle.textContent = unlocked ? 'Brew and refine wob juices' : 'Unlocks at Level 30';
}

function updateWobLabButtons() {
    if (!wobLabEl) return;
    const unlocked = isWobLabUnlocked();
    if (makeWobJuiceBtn) makeWobJuiceBtn.disabled = !(unlocked && stats.gold >= 1);
    if (refineWobJuiceBtn) refineWobJuiceBtn.disabled = !(unlocked && playerData.resources.wobJuice >= 20);
    if (exchangePureForMediumBtn) exchangePureForMediumBtn.disabled = !(unlocked && playerData.resources.pureWobJuice >= 1);
}

function updateWobLabDisplay() {
    if (!wobLabEl) return;
    if (wobJuiceCount) wobJuiceCount.textContent = playerData.resources.wobJuice || 0;
    if (pureWobJuiceCount) pureWobJuiceCount.textContent = playerData.resources.pureWobJuice || 0;
    if (wobCoreCount) wobCoreCount.textContent = playerData.resources.wobCore || 0;
    if (bronzeOreCount) bronzeOreCount.textContent = playerData.resources.bronzeOre || 0;
    if (silverOreCount) silverOreCount.textContent = playerData.resources.silverOre || 0;
    if (goldOreCount) goldOreCount.textContent = playerData.resources.goldOre || 0;
    updateWobLabButtons();
    updatePetDogButton();
    updatePetAdorableButton();
}

function makeWobJuice() {
    if (!isWobLabUnlocked()) return;
    if (stats.gold < 1) return;
    spendCost({ gold: 1 });
    playerData.resources.wobJuice += 1;
    savePlayerData();
    updateWobLabDisplay();
    addLogEntry('Made 1 Wob Juice (-1 🥇)');
    trackAchievements({ wobJuiceMade: 1 });
}

function refineWobJuice() {
    if (!isWobLabUnlocked()) return;
    if (playerData.resources.wobJuice < 20) return;
    playerData.resources.wobJuice -= 20;
    playerData.resources.pureWobJuice += 1;
    savePlayerData();
    updateWobLabDisplay();
    addLogEntry('Refined 20 Wob Juice -> 1 Pure');
}

function exchangePureForMedium() {
    if (!isWobLabUnlocked()) return;
    if (playerData.resources.pureWobJuice < 1) return;
    playerData.resources.pureWobJuice -= 1;
    playerData.inventory.medium = (playerData.inventory.medium || 0) + 1;
    savePlayerData();
    updateWobLabDisplay();
    updateInventoryDisplay();
    addLogEntry('Exchanged 1 Pure Wob Juice -> Medium XP Wob');
}

// Smelter helpers
function isSmelterUnlocked() {
    return playerData.level >= SMELTER_UNLOCK_LEVEL;
}

function updateSmelterVisibility() {
    if (!smelterEl) return;
    const unlocked = isSmelterUnlocked();
    smelterEl.setAttribute('aria-hidden', unlocked ? 'false' : 'true');
    smelterEl.classList.toggle('locked', !unlocked);
    if (smelterSubtitle) smelterSubtitle.textContent = unlocked ? 'Convert frisbees to better ones' : 'Unlocks at Level 20';
    updateSmelterButtons();
}

function updateSmelterButtons() {
    if (!smelterEl) return;
    const unlocked = isSmelterUnlocked();
    if (smeltBronzeToSilverBtn) smeltBronzeToSilverBtn.disabled = !(unlocked && stats.bronze >= 5);
    if (smeltSilverToGoldBtn) smeltSilverToGoldBtn.disabled = !(unlocked && stats.silver >= 5);
    if (smeltGoldToRainbowBtn) smeltGoldToRainbowBtn.disabled = !(unlocked && stats.gold >= 10);
    if (smeltRainbowToUltimaBtn) smeltRainbowToUltimaBtn.disabled = !(unlocked && stats.rainbow >= 10);
    if (smeltPureToCoreBtn) smeltPureToCoreBtn.disabled = !(unlocked && playerData.resources.pureWobJuice >= 1);
    if (smeltBronzeOreBtn) smeltBronzeOreBtn.disabled = !(unlocked && playerData.resources.bronzeOre >= 1);
    if (smeltSilverOreBtn) smeltSilverOreBtn.disabled = !(unlocked && playerData.resources.silverOre >= 1);
    if (smeltGoldOreBtn) smeltGoldOreBtn.disabled = !(unlocked && playerData.resources.goldOre >= 1);
}

function updateDiceRollsUpgrade() {
    if (rollsUpgradeLevel) rollsUpgradeLevel.textContent = playerData.rollsPerDayUpgrade || 0;
    if (upgradeRollsBtn) upgradeRollsBtn.disabled = (playerData.resources.wobJuice < 1);
}

function upgradeDiceRolls() {
    if (playerData.resources.wobJuice < 1) return;
    playerData.resources.wobJuice -= 1;
    playerData.rollsPerDayUpgrade = (playerData.rollsPerDayUpgrade || 0) + 1;
    savePlayerData();
    updateDiceRollsUpgrade();
    updateWobLabDisplay();
    updateRollsDisplay();
    addLogEntry(`Upgraded dice rolls! Now +${playerData.rollsPerDayUpgrade} rolls/day`);
}

function smeltBronzeToSilver() {
    if (!isSmelterUnlocked()) return;
    if (stats.bronze < 5) return;
    stats.bronze -= 5;
    stats.silver += 1;
    saveStats();
    updateStatsDisplay();
    updateSmelterButtons();
    trackAchievements({ smeltAction: true });
    addLogEntry('Smelted 5 Bronze -> 1 Silver');
}

function smeltSilverToGold() {
    if (!isSmelterUnlocked()) return;
    if (stats.silver < 5) return;
    stats.silver -= 5;
    stats.gold += 1;
    saveStats();
    updateStatsDisplay();
    updateSmelterButtons();
    trackAchievements({ smeltAction: true });
    addLogEntry('Smelted 5 Silver -> 1 Gold');
}

function smeltGoldToRainbow() {
    if (!isSmelterUnlocked()) return;
    if (stats.gold < 10) return;
    stats.gold -= 10;
    stats.rainbow += 1;
    saveStats();
    updateStatsDisplay();
    updateSmelterButtons();
    trackAchievements({ smeltAction: true });
    addLogEntry('Smelted 10 Gold -> 1 Rainbow');
}

function smeltRainbowToUltima() {
    if (!isSmelterUnlocked()) return;
    if (stats.rainbow < 10) return;
    stats.rainbow -= 10;
    playerData.storage.ultima = (playerData.storage.ultima || 0) + 1;
    saveStats();
    savePlayerData();
    updateStatsDisplay();
    updateStorageDisplay();
    updateSmelterButtons();
    trackAchievements({ smeltAction: true });
    addLogEntry('Smelted 10 Rainbow -> 1 Ultima');
}

function smeltPureToCore() {
    if (!isSmelterUnlocked()) return;
    if (playerData.resources.pureWobJuice < 1) return;
    playerData.resources.pureWobJuice -= 1;
    playerData.resources.wobCore = (playerData.resources.wobCore || 0) + 1;
    savePlayerData();
    updateWobLabDisplay();
    updateSmelterButtons();
    trackAchievements({ smeltAction: true, coreCraft: true });
    addLogEntry('Smelted 1 Pure Wob Juice -> 1 Wob Core');
}

function smeltBronzeOre() {
    if (!isSmelterUnlocked()) return;
    if (playerData.resources.bronzeOre < 1) return;
    playerData.resources.bronzeOre -= 1;
    stats.bronze += 1;
    savePlayerData();
    saveStats();
    updateWobLabDisplay();
    updateStatsDisplay();
    updateSmelterButtons();
    trackAchievements({ smeltAction: true });
    addLogEntry('Smelted 1 Bronze Ore -> 1 Bronze');
}

function smeltSilverOre() {
    if (!isSmelterUnlocked()) return;
    if (playerData.resources.silverOre < 1) return;
    playerData.resources.silverOre -= 1;
    stats.silver += 1;
    savePlayerData();
    saveStats();
    updateWobLabDisplay();
    updateStatsDisplay();
    updateSmelterButtons();
    trackAchievements({ smeltAction: true });
    addLogEntry('Smelted 1 Silver Ore -> 1 Silver');
}

function smeltGoldOre() {
    if (!isSmelterUnlocked()) return;
    if (playerData.resources.goldOre < 1) return;
    playerData.resources.goldOre -= 1;
    stats.gold += 1;
    savePlayerData();
    saveStats();
    updateWobLabDisplay();
    updateStatsDisplay();
    updateSmelterButtons();
    trackAchievements({ smeltAction: true });
    addLogEntry('Smelted 1 Gold Ore -> 1 Gold');
}

// Dog companion system
function getDogLevelUpCost(level) {
    return 5;
}

function updateDogDisplay() {
    const breed = getDogBreed(playerData.dog.level);
    const nextCost = getDogLevelUpCost(playerData.dog.level);
    // Primary panel
    if (dogPanel) {
        if (dogDisplay) dogDisplay.textContent = breed.emoji;
        if (dogLevel) dogLevel.textContent = playerData.dog.level;
        if (dogBreed) dogBreed.textContent = breed.name;
        if (dogCost) dogCost.textContent = nextCost;
        if (levelUpDogBtn) {
            const canAffordDog = playerData.resources.wobJuice >= nextCost && playerData.dog.level < 100;
            levelUpDogBtn.disabled = !canAffordDog;
            levelUpDogBtn.textContent = playerData.dog.level === 100 ? 'Max Level!' : 'Level Up';
        }
    }
    // Secondary panel
    if (dogPanel2) {
        if (dogDisplay2) dogDisplay2.textContent = breed.emoji;
        if (dogLevel2) dogLevel2.textContent = playerData.dog.level;
        if (dogBreed2) dogBreed2.textContent = breed.name;
        if (dogCost2) dogCost2.textContent = nextCost;
        if (levelUpDogBtn2) {
            const canAffordDog2 = playerData.resources.wobJuice >= nextCost && playerData.dog.level < 100;
            levelUpDogBtn2.disabled = !canAffordDog2;
            levelUpDogBtn2.textContent = playerData.dog.level === 100 ? 'Max Level!' : 'Level Up';
        }
    }
    updatePetDogButton();
    updatePetAdorableButton();
}

function updateDogPanel() {
    const meatCount = playerData.resources.meat || 0;
    // Primary panel
    const dogMeat = document.getElementById('dogMeat');
    const feedDogMeatBtn = document.getElementById('feedDogMeatBtn');
    const feedAllDogMeatBtn = document.getElementById('feedAllDogMeatBtn');
    if (dogMeat) dogMeat.textContent = meatCount;
    if (feedDogMeatBtn) feedDogMeatBtn.disabled = meatCount < 1;
    if (feedAllDogMeatBtn) feedAllDogMeatBtn.disabled = meatCount < 1;
    // Secondary panel
    const dogMeat2 = document.getElementById('dogMeat2');
    if (dogMeat2) dogMeat2.textContent = meatCount;
    if (feedDogMeatBtn2) feedDogMeatBtn2.disabled = meatCount < 1;
    const feedAllDogMeatBtn2 = document.getElementById('feedAllDogMeatBtn2');
    if (feedAllDogMeatBtn2) feedAllDogMeatBtn2.disabled = meatCount < 1;
    updateDogDisplay();
}

function levelUpDog() {
    if (playerData.dog.level >= 100) return;
    const cost = getDogLevelUpCost(playerData.dog.level);
    if (playerData.resources.wobJuice < cost) return;
    playerData.resources.wobJuice -= cost;
    const xpReward = 80;
    playerData.dog.level += 1;
    savePlayerData();
    stats.rainbow += 1;
    saveStats();
    addXP(xpReward);
    updateDogDisplay();
    updateDogPanel();
    updateStatsDisplay();
    updateWobLabDisplay();
    checkAdorableWobsUnlock();
    trackAchievements({ dogLevelUp: true });
}

function feedDogMeat() {
    if ((playerData.resources.meat || 0) < 1) return;
    playerData.resources.meat -= 1;
    const xpReward = 50;
    addXP(xpReward);
    // Heal dog by 1 HP per meat if present and not dead
    if (dogControl && !dogControl.dead) {
        const before = dogControl.health || 0;
        dogControl.health = Math.min(3, before + 1);
        addLogEntry(`💖 Dog healed +1 HP (HP ${dogControl.health}/3).`);
    }
    savePlayerData();
    updateDogPanel();
    addLogEntry('🐕 Fed meat to dog - gained 50 XP!');
}

function feedDogAllMeat() {
    const count = playerData.resources.meat || 0;
    if (count < 1) return;
    // Bulk XP
    const totalXP = 50 * count;
    playerData.resources.meat = 0;
    addXP(totalXP);
    // Heal up to full
    if (dogControl && !dogControl.dead) {
        const before = dogControl.health || 0;
        dogControl.health = Math.min(3, before + count);
        addLogEntry(`💖 Dog healed +${Math.min(count, 3 - before)} HP (HP ${dogControl.health}/3).`);
    }
    savePlayerData();
    updateDogPanel();
    addLogEntry(`🐕 Fed all meat to dog - gained ${totalXP} XP!`);
}

// Load stats from localStorage
function loadStats() {
    const savedStats = localStorage.getItem('zekeFrisbeeStats');
    if (savedStats) {
        stats = JSON.parse(savedStats);
        updateStatsDisplay();
    }
}

// Save stats to localStorage
function saveStats() {
    localStorage.setItem('zekeFrisbeeStats', JSON.stringify(stats));
}

// Update stats display
function updateStatsDisplay() {
    rainbowCount.textContent = stats.rainbow;
    goldCount.textContent = stats.gold;
    silverCount.textContent = stats.silver;
    bronzeCount.textContent = stats.bronze;
}

// Roll the dice (D20)
function rollD20() {
    return Math.floor(Math.random() * 20) + 1;
}

// Roll the dice (D100)
function rollD100() {
    return Math.floor(Math.random() * 100) + 1;
}

// Determine prize for D20
function getPrize(roll) {
    if (roll === 1) {
        return { name: 'ScambleDown!', emoji: '💥', class: 'scrambledown' };
    } else if (roll === 20) {
        return { name: 'Rainbow Frisbee', emoji: '🌈🥏', class: 'rainbow' };
    } else if (roll === 19) {
        return { name: 'Gold', emoji: '🥇', class: 'gold' };
    } else if (roll >= 10 && roll <= 18) {
        return { name: 'Silver', emoji: '🥈', class: 'silver' };
    } else {
        return { name: 'Bronze', emoji: '🥉', class: 'bronze' };
    }
}

// Determine prize for D100
function getPrizeD100(roll) {
    if (roll <= 10) {
        return { name: 'ScambleDown!', emoji: '💥', class: 'scrambledown', xp: 0 };
    } else if (roll === 100) {
        return { name: 'Ultima Frisbee', emoji: '💫🥏', class: 'ultima', xp: 150 };
    } else if (roll >= 90 && roll <= 99) {
        return { name: 'Rainbow Frisbee', emoji: '🌈🥏', class: 'rainbow', xp: XP_REWARDS.rainbow };
    } else if (roll >= 70 && roll <= 89) {
        return { name: 'Gold', emoji: '🥇', class: 'gold', xp: XP_REWARDS.gold };
    } else if (roll >= 40 && roll <= 69) {
        return { name: 'Silver', emoji: '🥈', class: 'silver', xp: XP_REWARDS.silver };
    } else {
        return { name: 'Bronze', emoji: '🥉', class: 'bronze', xp: XP_REWARDS.bronze };
    }
}

// Update stats based on prize
function updateStats(prize) {
    if (prize.class === 'scrambledown') {
        // No prize for ScambleDown!
        return;
    } else if (prize.class === 'rainbow') {
        stats.rainbow++;
    } else if (prize.class === 'gold') {
        stats.gold++;
    } else if (prize.class === 'silver') {
        stats.silver++;
    } else if (prize.class === 'bronze') {
        stats.bronze++;
    }
    saveStats();
    updateStatsDisplay();
    updateSpaceUI();
}

// Animate dice roll
function animateDiceRoll(finalRoll, sides = 20) {
    return new Promise((resolve) => {
        dice.classList.add('rolling');
        let count = 0;
        const interval = setInterval(() => {
            dice.textContent = Math.floor(Math.random() * sides) + 1;
            count++;
            if (count >= 10) {
                clearInterval(interval);
                dice.textContent = finalRoll;
                dice.classList.remove('rolling');
                resolve();
            }
        }, 50);
    });
}

// Handle D20 roll
async function handleRoll() {
    const remaining = getRemainingRolls();
    if (remaining <= 0) return;
    rollButton.disabled = true;
    result.classList.add('hidden');
    const roll = rollD20();
    await animateDiceRoll(roll, 20);
    await new Promise(resolve => setTimeout(resolve, 300));
    const prize = getPrize(roll);
    result.className = 'result';
    result.classList.add(prize.class);
    let xpGained = XP_REWARDS[prize.class];
    const spable = prize.class !== 'scrambledown' && checkSpable();
    const confused = prize.class !== 'scrambledown' && !spable && checkConfused();
    const tipteTopic = prize.class !== 'scrambledown' && !spable && !confused && checkSalmonJump();
    
    if (prize.class === 'scrambledown') {
        result.innerHTML = `
            <div style="font-size: 3em;">${prize.emoji}</div>
            <div>You rolled ${roll}!</div>
            <div style="font-size: 1.5em; font-weight: bold; color: #ff6b6b;">${prize.name}</div>
            <div style="color: #999; margin-top: 10px;">You got nothing!</div>
        `;
    } else if (spable) {
        result.innerHTML = `
            <div style="font-size: 3em;">🧉</div>
            <div>You rolled ${roll}!</div>
            <div style="font-size: 1.3em; font-weight: bold; color: #00d4ff; margin-top: 10px;">💧 SPABLE! 💧</div>
            <div style="color: #00d4ff; margin-top: 5px;">+1 Wob Juice!</div>
        `;
        playerData.resources.wobJuice += 1;
        savePlayerData();
        updateWobLabDisplay();
        updateShopButtons();
        updateSmelterButtons();
        xpGained = 0;
    } else if (confused) {
        result.innerHTML = `
            <div style="font-size: 3em;">😵‍💫</div>
            <div>You rolled ${roll}!</div>
            <div style="font-size: 1.3em; font-weight: bold; color: #9b59b6; margin-top: 10px;">🌀 CONFUSED! 🌀</div>
            <div style="color: #999; margin-top: 5px;">You got nothing!</div>
        `;
        xpGained = 0;
    } else if (tipteTopic) {
        result.innerHTML = `
            <div style="font-size: 3em;">${prize.emoji}</div>
            <div>You rolled ${roll}!</div>
            <div>You caught ${prize.name}!</div>
            <div style="font-size: 1.3em; font-weight: bold; color: #ff69b4; margin-top: 10px;">🐟 SALMON JUMP! 🐟</div>
            <div style="color: #ffd700; margin-top: 5px;">+${xpGained} XP + 20 Bonus XP!</div>
        `;
        xpGained += 20;
    } else {
        result.innerHTML = `
            <div style="font-size: 3em;">${prize.emoji}</div>
            <div>You rolled ${roll}!</div>
            <div>You caught ${prize.name}!</div>
            <div style="color: #ffd700; margin-top: 10px;">+${xpGained} XP</div>
        `;
    }
    result.classList.remove('hidden');
    if (!spable && !confused) {
        updateStats(prize);
        trackMissionProgress(prize.class);
    }
    const achievementPrizeClass = (!spable && !confused) ? prize.class : 'none';
    trackAchievements({ prizeClass: achievementPrizeClass, tipteTop: tipteTopic });
    if (!spable && !confused && prize.class !== 'scrambledown') {
        addLogEntry(`Caught ${prize.name} on D20 (roll ${roll})`);
    }
    
    // Check for adorable wobs bonus
    if (!spable && !confused && prize.class !== 'scrambledown' && checkAdorableWobsBonus()) {
        xpGained += 30;
        const adorableNote = document.createElement('div');
        adorableNote.style.cssText = 'font-size: 0.9em; color: #ff69b4; margin-top: 8px; font-weight: 700;';
        adorableNote.textContent = '💕 Adorable Wobs! +30 XP';
        result.appendChild(adorableNote);
    }
    
    addXP(xpGained);
    const rollData = loadDailyRolls();
    rollData.count++;
    saveDailyRolls(rollData);
    updateRollsDisplay();
    rollButton.disabled = false;
}

// Handle D100 roll
async function handleRollD100() {
    const remaining = getRemainingRolls();
    if (remaining <= 0 || !playerData.unlocked.d100) return;
    rollD100Button.disabled = true;
    result.classList.add('hidden');
    const roll = rollD100();
    await animateDiceRoll(roll, 100);
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Check for death (roll 67)
    if (roll === 67) {
        result.className = 'result';
        result.classList.add('death');
        result.innerHTML = `
            <div style="font-size: 3em;">☠️</div>
            <div>You rolled ${roll} (D100)!</div>
            <div style="font-size: 1.5em; font-weight: bold; color: #000000; margin-top: 10px;">DEATH</div>
            <div style="color: #ff0000; margin-top: 10px; font-weight: 700;">-100 XP</div>
        `;
        result.classList.remove('hidden');
        
        // Subtract 100 XP (but don't go below 0)
        if (playerData.currentXP >= 100) {
            playerData.currentXP -= 100;
        } else {
            playerData.currentXP = 0;
        }
        savePlayerData();
        updateLevelDisplay();
        
        const rollData = loadDailyRolls();
        rollData.count++;
        saveDailyRolls(rollData);
        updateRollsDisplay();
        rollD100Button.disabled = false;
        trackAchievements({ prizeClass: 'none' });
        return;
    }
    
    const prize = getPrizeD100(roll);
    const closeCall = roll === 66 || roll === 68;
    result.className = 'result';
    result.classList.add(prize.class);
    let xpGained = prize.xp;
    const spable = !closeCall && prize.class !== 'scrambledown' && prize.class !== 'ultima' && checkSpable();
    const confused = !closeCall && prize.class !== 'scrambledown' && prize.class !== 'ultima' && !spable && checkConfused();
    const tipteTopic = !closeCall && prize.class !== 'scrambledown' && prize.class !== 'ultima' && !spable && !confused && checkSalmonJump();
    
    if (prize.class === 'scrambledown') {
        result.innerHTML = `
            <div style="font-size: 3em;">${prize.emoji}</div>
            <div>You rolled ${roll} (D100)!</div>
            <div style="font-size: 1.5em; font-weight: bold; color: #ff6b6b;">${prize.name}</div>
            <div style="color: #999; margin-top: 10px;">You got nothing!</div>
        `;
    } else if (closeCall) {
        const bonusXP = 30;
        const baseXP = xpGained;
        xpGained += bonusXP;
        result.innerHTML = `
            <div style="font-size: 3em;">${prize.emoji}</div>
            <div>You rolled ${roll} (D100)!</div>
            <div>You caught ${prize.name}!</div>
            <div style="font-size: 1.3em; font-weight: bold; color: #f39c12; margin-top: 10px;">⚠️ CLOSE CALL! ⚠️</div>
            <div style="color: #ffd700; margin-top: 5px;">+${baseXP} XP + ${bonusXP} Bonus XP</div>
        `;
    } else if (spable) {
        result.innerHTML = `
            <div style="font-size: 3em;">🧉</div>
            <div>You rolled ${roll} (D100)!</div>
            <div style="font-size: 1.3em; font-weight: bold; color: #00d4ff; margin-top: 10px;">💧 SPABLE! 💧</div>
            <div style="color: #00d4ff; margin-top: 5px;">+1 Wob Juice!</div>
        `;
        playerData.resources.wobJuice += 1;
        savePlayerData();
        updateWobLabDisplay();
        updateShopButtons();
        updateSmelterButtons();
        xpGained = 0;
    } else if (confused) {
        result.innerHTML = `
            <div style="font-size: 3em;">😵‍💫</div>
            <div>You rolled ${roll} (D100)!</div>
            <div style="font-size: 1.3em; font-weight: bold; color: #9b59b6; margin-top: 10px;">🌀 CONFUSED! 🌀</div>
            <div style="color: #999; margin-top: 5px;">You got nothing!</div>
        `;
        xpGained = 0;
    } else if (tipteTopic) {
        result.innerHTML = `
            <div style="font-size: 3em;">${prize.emoji}</div>
            <div>You rolled ${roll} (D100)!</div>
            <div>You caught ${prize.name}!</div>
            <div style="font-size: 1.3em; font-weight: bold; color: #ff69b4; margin-top: 10px;">🐟 SALMON JUMP! 🐟</div>
            <div style="color: #ffd700; margin-top: 5px;">+${xpGained} XP + 20 Bonus XP!</div>
        `;
        xpGained += 20;
    } else {
        result.innerHTML = `
            <div style="font-size: 3em;">${prize.emoji}</div>
            <div>You rolled ${roll} (D100)!</div>
            <div>You caught ${prize.name}!</div>
            <div style="color: #ffd700; margin-top: 10px;">+${xpGained} XP</div>
        `;
    }
    result.classList.remove('hidden');
    // Update stats for non-ultima results
    if (prize.class !== 'ultima' && !spable && !confused) {
        updateStats(prize);
        trackMissionProgress(prize.class);
    }
    // Store ultima frisbees
    if (prize.class === 'ultima') {
        playerData.storage.ultima = (playerData.storage.ultima || 0) + 1;
        savePlayerData();
        updateStorageDisplay();
    }

    // Log caught items (non-scrambledown, non-confused/spable)
    if (!spable && !confused && prize.class !== 'scrambledown') {
        addLogEntry(`Caught ${prize.name} on D100 (roll ${roll})`);
    }
    
    // Check for adorable wobs bonus
    if (!spable && !confused && prize.class !== 'scrambledown' && checkAdorableWobsBonus()) {
        xpGained += 30;
        const adorableNote = document.createElement('div');
        adorableNote.style.cssText = 'font-size: 0.9em; color: #ff69b4; margin-top: 8px; font-weight: 700;';
        adorableNote.textContent = '💕 Adorable Wobs! +30 XP';
        result.appendChild(adorableNote);
    }
    const achievementPrizeClass = (!spable && !confused) ? prize.class : 'none';
    trackAchievements({ prizeClass: achievementPrizeClass, tipteTop: tipteTopic });
    if (!spable && !confused && prize.class !== 'scrambledown') {
        addLogEntry(`Caught ${prize.name} on D100 (roll ${roll})`);
    }
    
    addXP(xpGained);
    const rollData = loadDailyRolls();
    rollData.count++;
    saveDailyRolls(rollData);
    updateRollsDisplay();
    rollD100Button.disabled = false;
}



function updatePetAdorableButton() {
    if (!petAdorableBtn) return;
    const unlocked = playerData.unlocked && playerData.unlocked.adorableWobs;
    petAdorableBtn.setAttribute('aria-hidden', 'false');
    petAdorableBtn.disabled = !unlocked || playerData.resources.wobJuice < 2;
    petAdorableBtn.textContent = 'Pet Adorable Wob (Cost: 2 🧪)';
}

function updatePetDogButton() {
    const canPet = canPetDog();
    if (petDogBtn) {
        petDogBtn.setAttribute('aria-hidden', 'false');
        petDogBtn.disabled = !canPet;
        petDogBtn.textContent = 'Pet the Dog (Cost: 1 🧪)';
    }
    if (petDogBtn2) {
        petDogBtn2.setAttribute('aria-hidden', 'false');
        petDogBtn2.disabled = !canPet;
        petDogBtn2.textContent = 'Pet the Dog (Cost: 1 🧪)';
    }
}

function petAdorableWob() {
    if (!canPetAdorableWob()) return;
    playerData.resources.wobJuice -= 2;
    let xpGain = 50;
    if (Math.random() < 0.5) {
        xpGain += 50;
    }
    // 30% chance the dog thumps for a bonus gold frisbee and XP
    if (Math.random() < 0.3) {
        stats.gold += 1;
        saveStats();
        updateStatsDisplay();
        xpGain += 30;
    }
    savePlayerData();
    addXP(xpGain);
    updateWobLabDisplay();
    updatePetAdorableButton();
    addLogEntry('Pet Adorable Wob');
    trackAchievements({ petAdorableAction: true });
}

function petDog() {
    if (!canPetDog()) return;
    playerData.resources.wobJuice -= 1;
    const xpGain = 200; // Reward for petting after leveling up the dog
    savePlayerData();
    addXP(xpGain);
    updateWobLabDisplay();
    updatePetDogButton();
    addLogEntry('Pet the Dog');
    trackAchievements({ petDogAction: true });
}

function updatePrestigeButton() {
    if (!prestigeButton) return;
    const eligible = canPrestige();
    prestigeButton.disabled = !eligible;
    prestigeButton.setAttribute('aria-hidden', 'false');
    prestigeButton.textContent = eligible ? 'Prestige (+5 Wob Cores + 25 Medium XP Wobs)' : 'Prestige (Unlocks at Lv 50)';
}

function performPrestige() {
    if (!canPrestige()) return;
    const prevUnlocks = { ...(playerData.unlocked || {}) };
    const prevDogLevel = playerData.dog.level || 1;
    const prevRollsUpgrade = playerData.rollsPerDayUpgrade || 0;
    const prevLevel = playerData.level;
    // Reset stats and player data, grant 5 wob cores
    stats = { rainbow: 0, gold: 0, silver: 0, bronze: 0 };
    playerData = createFreshPlayerData(5, prevUnlocks, prevDogLevel, prevRollsUpgrade);
    // Prestige bonus: fixed 25 Medium XP Wobs
    playerData.inventory.medium = (playerData.inventory.medium || 0) + 25;
    generateDailyAchievements();
    checkMissionReset();
    saveStats();
    savePlayerData();
    saveDailyRolls({ date: getTodayString(), count: 0 });
    // Refresh UI
    updateStatsDisplay();
    updateLevelDisplay();
    updateShopVisibility();
    updateShopButtons();
    updateInventoryDisplay();
    updateSmelterVisibility();
    updateWobLabVisibility();
    updateWobLabDisplay();
    updateMissionsVisibility();
    updateAchievementsVisibility();
    updateAchievementsDisplay();
    updateStorageDisplay();
    updateDogDisplay();
    updatePetDogButton();
    updatePetAdorableButton();
    updatePrestigeButton();
    updateRollsDisplay();
    addLogEntry('Prestiged: Progress reset, gained +5 Wob Cores and +25 Medium XP Wobs');
    result.classList.add('hidden');
    dice.textContent = '?';
}

// Debug function to reset daily rolls
function debugNewDay() {
    const today = getTodayString();
    saveDailyRolls({ date: today, count: 0 });
    generateDailyAchievements();
    updateAchievementsDisplay();
    updateRollsDisplay();
    result.classList.add('hidden');
    dice.textContent = '?';
    
    // Generate new star cluster for hyperdrive
    if (playerData.space.currentCluster) {
        playerData.space.currentCluster = generateStarCluster();
        addLogEntry(`Star cluster shifted to ${playerData.space.currentCluster.name}!`);
        savePlayerData();
        updateSpaceUI();
    }
    
    // Give space ammo
    playerData.space.bombs += 5;
    playerData.space.bullets += 150;
    playerData.space.missiles += 50;
    addLogEntry('Received 5 bombs, 150 bullets, 50 missiles!');
    savePlayerData();
    updateSpaceUI();
}

// Event listeners
if (typeof rollButton !== 'undefined' && rollButton) {
    rollButton.addEventListener('click', handleRoll);
}
document.getElementById('debugButton').addEventListener('click', debugNewDay);
if (buySmallBtn) buySmallBtn.addEventListener('click', () => purchase(SHOP_ITEMS.small));
if (buySmallBronzeBtn) buySmallBronzeBtn.addEventListener('click', () => purchase(SHOP_ITEMS.smallBronze));
if (buySmallSilverBtn) buySmallSilverBtn.addEventListener('click', () => purchase(SHOP_ITEMS.smallSilver));
if (buyMediumBtn) buyMediumBtn.addEventListener('click', () => purchase(SHOP_ITEMS.medium));
if (buyHugeBtn) buyHugeBtn.addEventListener('click', () => purchase(SHOP_ITEMS.huge));
if (buyMegaBtn) buyMegaBtn.addEventListener('click', () => purchase(SHOP_ITEMS.mega));
if (buyUltraBtn) buyUltraBtn.addEventListener('click', () => purchase(SHOP_ITEMS.ultra));
if (buyD100Btn) buyD100Btn.addEventListener('click', () => purchase(SHOP_ITEMS.d100));
if (buyRocketCatBtn) buyRocketCatBtn.addEventListener('click', () => purchase(SHOP_ITEMS.rocketCat));
if (buyForgeMoleBtn) buyForgeMoleBtn.addEventListener('click', () => purchase(SHOP_ITEMS.forgeMole));
if (buyCourierOwlBtn) buyCourierOwlBtn.addEventListener('click', () => purchase(SHOP_ITEMS.courierOwl));
if (buyBubbleAxolotlBtn) buyBubbleAxolotlBtn.addEventListener('click', () => purchase(SHOP_ITEMS.bubbleAxolotl));
if (buyMeteorGeckoBtn) buyMeteorGeckoBtn.addEventListener('click', () => purchase(SHOP_ITEMS.meteorGecko));
if (buyArchivistRaccoonBtn) buyArchivistRaccoonBtn.addEventListener('click', () => purchase(SHOP_ITEMS.archivistRaccoon));
if (buyThunderRabbitBtn) buyThunderRabbitBtn.addEventListener('click', () => purchase(SHOP_ITEMS.thunderRabbit));
if (buyHoloCrowBtn) buyHoloCrowBtn.addEventListener('click', () => purchase(SHOP_ITEMS.holoCrow));
if (buyPetCoopBtn) buyPetCoopBtn.addEventListener('click', () => purchase(SHOP_ITEMS.petCoop));
if (enterPetZoneBtn) enterPetZoneBtn.addEventListener('click', enterPetZone);
if (exitPetZoneBtn) exitPetZoneBtn.addEventListener('click', exitPetZone);
if (feedPetZoneBtn) feedPetZoneBtn.addEventListener('click', feedPetInZone);
if (useSmallBtn) useSmallBtn.addEventListener('click', () => useItem('small'));
if (useMediumBtn) useMediumBtn.addEventListener('click', () => useItem('medium'));
if (useHugeBtn) useHugeBtn.addEventListener('click', () => useItem('huge'));
if (useMegaBtn) useMegaBtn.addEventListener('click', () => useItem('mega'));
if (useUltraBtn) useUltraBtn.addEventListener('click', () => useItem('ultra'));
if (useAllWobsBtn) useAllWobsBtn.addEventListener('click', useAllXPWobs);
if (rollD100Button) rollD100Button.addEventListener('click', handleRollD100);
if (levelUpDogBtn) levelUpDogBtn.addEventListener('click', levelUpDog);
if (levelUpDogBtn2) levelUpDogBtn2.addEventListener('click', levelUpDog);
if (makeWobJuiceBtn) makeWobJuiceBtn.addEventListener('click', makeWobJuice);
if (refineWobJuiceBtn) refineWobJuiceBtn.addEventListener('click', refineWobJuice);
if (exchangePureForMediumBtn) exchangePureForMediumBtn.addEventListener('click', exchangePureForMedium);
if (smeltBronzeToSilverBtn) smeltBronzeToSilverBtn.addEventListener('click', smeltBronzeToSilver);
if (smeltSilverToGoldBtn) smeltSilverToGoldBtn.addEventListener('click', smeltSilverToGold);
if (smeltGoldToRainbowBtn) smeltGoldToRainbowBtn.addEventListener('click', smeltGoldToRainbow);
if (smeltRainbowToUltimaBtn) smeltRainbowToUltimaBtn.addEventListener('click', smeltRainbowToUltima);
if (smeltPureToCoreBtn) smeltPureToCoreBtn.addEventListener('click', smeltPureToCore);
if (smeltBronzeOreBtn) smeltBronzeOreBtn.addEventListener('click', smeltBronzeOre);
if (smeltSilverOreBtn) smeltSilverOreBtn.addEventListener('click', smeltSilverOre);
if (smeltGoldOreBtn) smeltGoldOreBtn.addEventListener('click', smeltGoldOre);
if (upgradeRollsBtn) upgradeRollsBtn.addEventListener('click', upgradeDiceRolls);
if (easyMissionClaim) easyMissionClaim.addEventListener('click', () => claimMission('easy'));
if (mediumMissionClaim) mediumMissionClaim.addEventListener('click', () => claimMission('medium'));
if (hardMissionClaim) hardMissionClaim.addEventListener('click', () => claimMission('hard'));
if (useUltimaBtn) useUltimaBtn.addEventListener('click', useUltima);
if (achievementCards[0].claimEl) achievementCards[0].claimEl.addEventListener('click', () => claimAchievement(0));
if (achievementCards[1].claimEl) achievementCards[1].claimEl.addEventListener('click', () => claimAchievement(1));
if (achievementCards[2].claimEl) achievementCards[2].claimEl.addEventListener('click', () => claimAchievement(2));
if (achievementCards[3].claimEl) achievementCards[3].claimEl.addEventListener('click', () => claimAchievement(3));
if (petAdorableBtn) petAdorableBtn.addEventListener('click', petAdorableWob);
if (petDogBtn) petDogBtn.addEventListener('click', petDog);
if (petDogBtn2) petDogBtn2.addEventListener('click', petDog);
const feedDogMeatBtn = document.getElementById('feedDogMeatBtn');
const feedDogMeatBtn2El = document.getElementById('feedDogMeatBtn2');
const feedAllDogMeatBtn = document.getElementById('feedAllDogMeatBtn');
const feedAllDogMeatBtn2 = document.getElementById('feedAllDogMeatBtn2');
if (feedDogMeatBtn) feedDogMeatBtn.addEventListener('click', feedDogMeat);
if (feedDogMeatBtn2El) feedDogMeatBtn2El.addEventListener('click', feedDogMeat);
if (feedAllDogMeatBtn) feedAllDogMeatBtn.addEventListener('click', feedDogAllMeat);
if (feedAllDogMeatBtn2) feedAllDogMeatBtn2.addEventListener('click', feedDogAllMeat);
if (prestigeButton) prestigeButton.addEventListener('click', performPrestige);
if (enterSpaceBtn) enterSpaceBtn.addEventListener('click', enterSpace);
if (exitSpaceBtn) exitSpaceBtn.addEventListener('click', exitSpace);
if (fireMissileBtn) fireMissileBtn.addEventListener('click', () => fireSpaceWeapon('missile'));
if (fireBulletBtn) fireBulletBtn.addEventListener('click', () => fireSpaceWeapon('bullet'));
if (fireRailshotBtn) fireRailshotBtn.addEventListener('click', () => fireSpaceWeapon('rail'));
if (buySpaceBulletsTop) buySpaceBulletsTop.addEventListener('click', () => buySpaceAmmo('bullets'));
if (buySpaceBulletsBottom) buySpaceBulletsBottom.addEventListener('click', () => buySpaceAmmo('bullets'));
if (buySpaceMissilesTop) buySpaceMissilesTop.addEventListener('click', () => buySpaceAmmo('missiles'));
if (buySpaceMissilesBottom) buySpaceMissilesBottom.addEventListener('click', () => buySpaceAmmo('missiles'));
const buySpaceBombsBottom = document.getElementById('buySpaceBombsBottom');
if (buySpaceBombsBottom) buySpaceBombsBottom.addEventListener('click', () => buySpaceAmmo('bombs'));
if (fireBombBtn) fireBombBtn.addEventListener('click', fireBomb);

const hyperdriveBtn = document.getElementById('hyperdriveBtn');
const launchBtn = document.getElementById('launchBtn');
if (hyperdriveBtn) hyperdriveBtn.addEventListener('click', hyperdriveJump);
if (launchBtn) launchBtn.addEventListener('click', launchFromPlanet);

// Keyboard controls for space combat
function handleGlobalKeydown(e) {
    if (!playerData.space || !playerData.space.inSpace) return;
    const activeTag = (document.activeElement && document.activeElement.tagName) || '';
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
    if (e.code === 'Space') {
        e.preventDefault();
        fireSpaceWeapon('bullet');
    } else if (e.code === 'Enter' || e.code === 'NumpadEnter') {
        e.preventDefault();
        fireSpaceWeapon('missile');
    }
}
document.addEventListener('keydown', handleGlobalKeydown);
document.addEventListener('keydown', handlePetZoneKeydown);

// Initialize the game
loadStats();
loadPlayerData();
checkAchievementsReset();
updateRollsDisplay();
updateDiceRollsUpgrade();
updateShopVisibility();
updateShopButtons();
updateInventoryDisplay();
updateSmelterVisibility();
updateWobLabVisibility();
updateWobLabDisplay();
updateMissionsVisibility();
updateStorageDisplay();
renderPetIdeas();
if (rollD100Button) rollD100Button.disabled = !playerData.unlocked.d100;
updateDogDisplay();
updateDogPanel();
renderPetZone();
updateAchievementsVisibility();
updateSmelterButtons();
updateAchievementsDisplay();
checkAdorableWobsUnlock();
updatePetAdorableButton();
updatePetDogButton();
updatePrestigeButton();
updateLogDisplay();
toggleSpaceOverlay(playerData.space.inSpace);
updateSpaceUI();
startSpaceTick();a