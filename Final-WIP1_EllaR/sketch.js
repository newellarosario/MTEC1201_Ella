
// game stages
let state = "preGame";

// game character
let turtle;
let player;

// trash images
let poop;
let bottle;
let apple;
let trashImages = [];
let trash = [];

// game settings
let oceanX = 800;
let beachTop = 200;
let beachBottom = 1000;

// moving cloud variables
let cloudX = 100;
let CloudX = 750;


// PLAYER CLASS
class Player {
  constructor() {
    this.x = 0;
    this.y = 400;
    this.size = 100;
    this.speed = 5;
  }

  // move the turtle
  move() {
    this.x += this.speed;

    // mouse controls vertical movement
    this.y = constrain(
      mouseY - this.size / 2,
      beachTop,
      beachBottom - this.size
    );
  }

  // show the turtle
  show() {
    image(turtle, this.x, this.y, this.size, this.size);
  }

  // check if turtle reaches ocean
  reachedOcean() {
    return this.x + this.size >= oceanX;
  }
}


// TRASH CLASS
class Trash {
  constructor(x, y, img, size) {
    this.x = x;
    this.y = y;
    this.img = img;
    this.size = size;
  }

  // show trash on screen
  show() {
    image(this.img, this.x, this.y, this.size, this.size);
  }

  // check if trash touches turtle
  checkCollision(player) {

    // turtle boundaries
    let turtleLeft = player.x + 20;
    let turtleRight = player.x + player.size - 20;
    let turtleTop = player.y + 20;
    let turtleBottom = player.y + player.size - 20;

    // trash boundaries
    let trashLeft = this.x;
    let trashRight = this.x + this.size;
    let trashTop = this.y;
    let trashBottom = this.y + this.size;

    // check if rectangles overlap
    return (
      turtleRight > trashLeft &&
      turtleLeft < trashRight &&
      turtleBottom > trashTop &&
      turtleTop < trashBottom
    );
  }
}


// preload images
function preload() {
  turtle = loadImage("sea_turtle.png");
  poop = loadImage("poop.png");
  bottle = loadImage("bottle.png");
  apple = loadImage("Apple.png");
}


// setup
function setup() {
  createCanvas(1000, 1000);
  imageMode(CORNER);

  trashImages = [poop, bottle, apple];

  player = new Player();

  state = "preGame";
}


// draw based on game state
function draw() {

  if (state === "preGame") {
    preGame();
  }
  else if (state === "game") {
    game();
  }
  else if (state === "gameOver") {
    gameOver();
  }
  else if (state === "gameWin") {
    gameWin();
  }
  else if (state === "gameInfo") {
    gameInfo();
  }
}



// opening screen
function preGame() {
  background(150, 230, 240);

  sand(0, 750, 1000, 250);

  sandCastle(750, 700, 50, 50);
  sandCastle(800, 650, 50, 100);
  sandCastle(100, 675, 50, 75);
  sandCastle(150, 700, 50, 50);

  clouds(cloudX, 200, 100, 50);
  clouds(CloudX, 75, 150, 50);

  // clouds move horizontally
  cloudX = cloudX + 2;
  CloudX = CloudX + 1;

  // restart clouds when they leave screen
  if (cloudX >= 1100) {
    cloudX = -150;
  }

  if (CloudX >= 1150) {
    CloudX = -200;
  }

  openingTitle();
  instructions();
  oceanInstructions();

  image(turtle, 350, 300, 300, 300);
}


// sand
function sand(SandX, SandY, sandWidth, sandHeight) {
  fill(240, 200, 100);
  noStroke();
  rect(SandX, SandY, sandWidth, sandHeight);
}


// sandcastle
function sandCastle(sandCastleX, sandCastleY, length, width) {
  fill(240, 200, 100);
  stroke(220, 175, 55);
  strokeWeight(5);

  rect(sandCastleX, sandCastleY, length, width);
  rect(sandCastleX + 23, sandCastleY - 10, length / 10, width / 10);
  rect(sandCastleX + 45, sandCastleY - 10, length / 10, width / 10);
  rect(sandCastleX, sandCastleY - 10, length / 10, width / 10);
}


// clouds
function clouds(cloudX, cloudY, cloudLength, cloudWidth) {
  fill(225, 230, 230);
  noStroke();

  rect(cloudX, cloudY, cloudLength, cloudWidth);

  circle(cloudX, cloudY + cloudWidth / 2, cloudWidth);
  circle(cloudX + cloudLength, cloudY + cloudWidth / 2, cloudWidth);
  circle(cloudX + cloudLength / 2, cloudY - cloudWidth / 4, cloudLength / 2);
  circle(cloudX + cloudLength / 4, cloudY, cloudLength / 2);
  circle(cloudX + cloudLength * 0.75, cloudY, cloudLength / 2);
}


// opening title
function openingTitle() {
  fill(230, 150, 100);
  strokeWeight(15);
  stroke(200, 230, 180);

  textSize(75);
  textAlign(CENTER);
  textFont("Copperplate");

  text("A Sea Turtle's Way Home", 500, 100);
}


// instructions
function instructions() {
  fill(230, 150, 100);
  strokeWeight(10);
  stroke(200, 230, 180);

  textSize(30);
  textAlign(CENTER);
  textFont("Comic Sans MS");

  text("Click on the turtle to start!", 500, 675);
}


// gameplay instructions
function oceanInstructions() {
  fill(30, 80, 200);
  strokeWeight(10);
  stroke(180, 225, 230);

  textSize(20);
  textAlign(CENTER);
  textFont("Comic Sans MS");

  text("Move your mouse up and down to avoid the trash!", 500, 150);
  text("Reach the ocean and bring the turtle home...", 500, 180);

  // educational information
  textSize(16);
  text("Keep our beaches clean to protect marine animals!", 500, 225);
}


// click turtle to start or restart
function mousePressed() {

  // click turtle to start game
  if (
    state === "preGame" &&
    mouseX >= 350 && mouseX <= 650 &&
    mouseY >= 300 && mouseY <= 600
  ) {
    startGame();
  }

  // click turtle on win screen to restart
  else if (
    state === "gameWin" &&
    mouseX >= 400 && mouseX <= 600 &&
    mouseY >= 550 && mouseY <= 750
  ) {
    state = "preGame";
  }

  // click turtle on lose screen to see educational page
  else if (
    state === "gameOver" &&
    mouseX >= 400 && mouseX <= 600 &&
    mouseY >= 600 && mouseY <= 800
  ) {
    state = "gameInfo";
  }

  // click turtle on educational page to restart
  else if (
    state === "gameInfo" &&
    mouseX >= 400 && mouseX <= 600 &&
    mouseY >= 550 && mouseY <= 750
  ) {
    state = "preGame";
  }
}

// start game
function startGame() {
  state = "game";

  // create a new player object
  player = new Player();

  // clear old trash objects
  trash = [];

  // generate 15 random trash objects
  for (let i = 0; i < 15; i++) {

    let trashObject = new Trash(
      random(250, 730),
      random(beachTop + 50, beachBottom - 50),
      random(trashImages),
      45
    );

    // add trash object to array
    trash.push(trashObject);
  }
}


// draw the ocean
function ocean(OceanX, OceanY, oceanWidth, oceanHeight) {
  noStroke();
  fill(30, 80, 200);

  rect(OceanX, OceanY, oceanWidth, oceanHeight);
}


// draw gameplay scene
function game() {
  background(150, 230, 240);

  sand(0, 200, oceanX, 800);

  // moving clouds
  clouds(cloudX, 100, 200, 50);

  cloudX = cloudX + 1.5;

  if (cloudX >= 1100) {
    cloudX = 0;
  }

  // draw ocean
  ocean(oceanX, 200, 200, 1000);


  // PLAYER MOVEMENT
  player.move();
  player.show();


  // show all trash objects
  for (let i = 0; i < trash.length; i++) {

    trash[i].show();

    // check if turtle touches trash
    if (trash[i].checkCollision(player)) {
      state = "gameOver";
      return;
    }
  }


  // check if turtle reaches ocean
  if (player.reachedOcean()) {
    state = "gameWin";
    return;
  }
}


// win screen

function gameWin() {
  // bright happy sky
  background(135, 220, 255);

  // sunny beach
  sand(0, 750, 1000, 250);

  // sunshine
  fill(255, 220, 50);
  noStroke();
  circle(850, 120, 120);

  // ocean
  ocean(0, 800, 1000, 200);

  // happy clouds
  clouds(cloudX, 150, 200, 80);
  clouds(CloudX, 75, 150, 60);

  cloudX += 1;
  CloudX += 1;

  if (cloudX >= 1200) {
    cloudX = -200;
  }

  if (CloudX >= 1200) {
    CloudX = -200;
  }

  // happy message
  fill(255, 150, 50);
  stroke(255, 230, 100);
  strokeWeight(8);
  textAlign(CENTER);
  textSize(75);
  textFont("Copperplate");
  text("You Win!", 500, 300);

  fill(30, 120, 100);
  noStroke();
  textSize(30);
  textFont("Comic Sans MS");
  text("You saved the turtle!", 500, 360);
  text("The family is together again!", 500, 405);


  // turtle family using the turtle image
image(turtle, 300, 550, 120, 120); // baby turtle
image(turtle, 420, 500, 200, 200); // parent turtle
image(turtle, 620, 560, 130, 130); // baby turtle

  fill(30, 120, 100);
  textSize(25);
  text("Click to play again!", 500, 730);
}




// winning message
function winnningMessage() {
  fill(230, 150, 100);
  strokeWeight(10);
  stroke(200, 230, 180);

  textSize(75);
  textFont("Copperplate");

  text("You Win!", 500, 350);
}


// winning instructions
function winningInstructions() {
  fill(30, 80, 200);
  strokeWeight(10);
  stroke(180, 225, 230);

  textFont("Comic Sans MS");
  textSize(30);

  text("You saved the sea turtle!", 500, 420);
  text("Click the turtle to play again!", 500, 460);
}


// lose screen

function gameOver() {

  // dark red background
  background(130, 35, 45);

  // dark red beach
  noStroke();
  fill(180, 75, 65);
  rect(0, 750, 1000, 250);

  // dark clouds
  fill(100, 50, 65);
  noStroke();
  clouds(cloudX, 150, 200, 100);
  clouds(CloudX, 75, 200, 100);

  cloudX += 2;
  CloudX += 1;

  if (cloudX >= 1200) {
    cloudX = -300;
  }

  if (CloudX >= 1200) {
    CloudX = -300;
  }

  // game over title
  fill(255, 70, 70);
  stroke(80, 0, 0);
  strokeWeight(8);
  textAlign(CENTER);
  textSize(75);
  textFont("Copperplate");
  text("GAME OVER!", 500, 350);

  // losing instructions
  fill(255, 220, 220);
  noStroke();
  textSize(30);
  textFont("Comic Sans MS");

  text("Oh no! The turtle touched the trash!", 500, 420);
  text("The beach needs your help!", 500, 465);

  // turtle
  image(turtle, 400, 600, 200, 200);

  // littered beach
  image(poop, 250, 750, 50, 50);
  image(apple, 500, 800, 50, 50);
  image(bottle, 800, 770, 50, 50);
  image(bottle, 100, 900, 50, 50);
  image(poop, 750, 850, 50, 50);

  // sandcastles
  sandCastle(750, 700, 50, 50);
  sandCastle(800, 650, 50, 100);
  sandCastle(100, 675, 50, 75);
  sandCastle(150, 700, 50, 50);

  // educational message
  fill(255, 240, 220);
  textSize(19);
  noStroke();

  text("Plastic and litter can hurt marine animals.", 500, 930);
  text("Help keep our oceans clean!", 500, 960);

  // restart instructions
  fill(255, 220, 100);
  textSize(25);
  text("Click the turtle to try again!", 500, 550);
}


function gameInfo() {

  // background
  background(150, 55, 65);

  // beach
  sand(0, 800, 1000, 200);

  // clouds
  clouds(cloudX, 100, 200, 80);
  clouds(CloudX, 50, 150, 60);

  cloudX += 1;
  CloudX += 1;

  if (cloudX >= 1200) {
    cloudX = -200;
  }

  if (CloudX >= 1200) {
    CloudX = -200;
  }

  // title
  fill(255, 220, 180);
  stroke(100, 0, 0);
  strokeWeight(6);
  textAlign(CENTER);
  textSize(55);
  textFont("Copperplate");

  text("Help Protect Sea Turtles!", 500, 180);

  // turtle's message
  fill(255, 255, 255);
  noStroke();
  textFont("Comic Sans MS");
  textSize(24);

  text("Oh no! Did you know littering can hurt animals like me?", 500, 270);

  textSize(21);
  text("Plastic bags can look like jellyfish,", 500, 340);
  text("which sea turtles mistake for food.", 500, 375);

  text("Trash in the ocean can cause animals", 500, 425);
  text("to become sick or get trapped.", 500, 460);

  text("Even small pieces of litter can harm", 500, 510);
  text("our ocean and the animals living in it!", 500, 545);

  // turtle image
  image(turtle, 400, 570, 200, 200);

  // instructions
  fill(255, 230, 120);
  textSize(24);

  text("Click me to return home!", 500, 790);

  // final message
  fill(255, 255, 255);
  textSize(20);

  text("Remember: Keep beaches clean and protect marine life!", 500, 900);
}


// losing message
function losingMessage() {
  fill(230, 150, 100);
  strokeWeight(10);
  stroke(200, 230, 180);

  textSize(75);
  textFont("Copperplate");

  text("Game Over!", 500, 350);
}


// losing instructions
function losingInstructions() {
  fill(30, 80, 200);
  strokeWeight(10);
  stroke(180, 225, 230);

  textFont("Comic Sans MS");
  textSize(30);

  text("The turtle touched the trash!", 500, 420);
  text("Click the turtle to try again!", 500, 460);
}
