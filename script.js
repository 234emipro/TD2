const canvas = document.getElementById("espacio");
const ctx = canvas.getContext("2d");
canvas.width = 1100;
canvas.height = 700;

let Life = 100;
let Money = 5;
let Waves = 1;

const liveText = document.getElementById("Lives");
const moneyText = document.getElementById("Cash");
const waveText = document.getElementById("Waves");

const enemies = [];
const bullets = [];
const towers = [];

const grassImg = new Image();
const lakeImg = new Image();
const caveImg = new Image();

// AXOLOTES_SF images
const axolotlBeeImg = new Image();
const axolotlCartoonImg = new Image();
const axolotlDevilImg = new Image();
const axolotlKnightImg = new Image();
const axolotlMarshImg = new Image();
const axolotlMochiImg = new Image();
const axolotlPenguImg = new Image();
const axolotlRobotImg = new Image();
const axolotlSkullImg = new Image();
const axolotlWizardImg = new Image();

// ENEMIGOS images
const enemyDefaultImg = new Image();
const enemyBearImg = new Image();
const enemyCrabImg = new Image();
const enemyFoxImg = new Image();

grassImg.src = "IMAGENES/FONDO/Map.png";
lakeImg.src = "IMAGENES/FONDO/Lago.png";
caveImg.src = "IMAGENES/FONDO/Cueva.png";

// AXOLOTES_SF src
axolotlBeeImg.src = "IMAGENES/AXOLOTES_SF/Bee.png";
axolotlCartoonImg.src = "IMAGENES/AXOLOTES_SF/Cartoon.png";
axolotlDevilImg.src = "IMAGENES/AXOLOTES_SF/Devil.png";
axolotlKnightImg.src = "IMAGENES/AXOLOTES_SF/Knight.png";
axolotlMarshImg.src = "IMAGENES/AXOLOTES_SF/Marsh.png";
axolotlMochiImg.src = "IMAGENES/AXOLOTES_SF/Mochi.png";
axolotlPenguImg.src = "IMAGENES/AXOLOTES_SF/Pengu.png";
axolotlRobotImg.src = "IMAGENES/AXOLOTES_SF/Robot.png";
axolotlSkullImg.src = "IMAGENES/AXOLOTES_SF/Skull.png";
axolotlWizardImg.src = "IMAGENES/AXOLOTES_SF/Wizard.png";

// ENEMIGOS src
enemyDefaultImg.src = "IMAGENES/ENEMIGOS/5csv5gkj74l31-removebg-preview.png";
enemyBearImg.src = "IMAGENES/ENEMIGOS/Bear.png";
enemyCrabImg.src = "IMAGENES/ENEMIGOS/Crab.png";
enemyFoxImg.src = "IMAGENES/ENEMIGOS/Fox.png";



const path = [
    { x: 0, y: 300 },
    { x: 400, y: 300 },
    { x: 400, y: 500 },
    { x: 800, y: 500 },
    { x: 900, y: 150 },
    { x: 1100, y: 150 }
];


function updateUi(){
    if(liveText) liveText.textContent = Life;
    if(moneyText) moneyText.textContent = Money;
    if(waveText) waveText.textContent = Waves;
}

class Enemy {
    constructor(){
        this.x = path[0].x;
        this.y = path[0].y;
        this.size = 50;
        this.range = 200;
    }
    update(){
        if (this.x >= path.length )return;
        const target = path[this.pathIndex];
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > this.speed) {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }else {
            this.x = target.x;
            this.y = target.y;
            this.pathIndex++;
        }
    }
    draw(){
        ctx.drawImage(enemyDefaultImg, this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
    }
}
for (let i = 0; i < count; i++) {
    setTimeout(() => {
        if (life > 0) {
            enemies.push(new Enemy());
        }
    }, i * 1000);
}

function gameloop(){
    ctx.drawImage(grassImg, 0, 0, canvas.width, canvas.height);
    
    updateUi();

    enemies.forEach(enemy => {
        enemy.update();
        enemy.draw();
        for (let i = 0; i < enemies.length-1; i>=0; i--) {
            const enemy = enemies[i];
            enemy.update();
            enemy.draw();
            if (enemy.pathIndex >= path.length) {
                enemies.splice(i, 1);
                Life --;
            }
    });
    
    if (Life <= 0) {
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#FFFDD0";
        ctx.font = "48px comic sans ms";
        ctx.fillText("Game Over", canvas.width / 2 - 100, canvas.height / 2);
        return;
    }

    requestAnimationFrame(gameloop);
}

// Iniciar el juego
gameloop();