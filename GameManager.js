////////IMPORT RELEVANT SCRIPTS//////////////////////////////////
import Platform from "./Platform.js";
import Snowman from "./Character.js";
import PlatformGenerator from "./PlatformGenerator.js";
import Enemy from "./Enemy.js";



//////PLAYER//////////////////////////////
let player; //craete a player variable
/////Set up player parameters
let playerGravity = 12;
let playerSpeed = 12;
let playerBounce = 0.1;

let playerStartPosX;
let playerStartPosY;
///////////////PLATFORMS//////////////////
let platGen; //create a variable for the platform generator
////Set Up Platform Parameters
let platformVelocity = 3;
let platformRowCount = 9;
let platformColumnCount = 3;
////DIFFICULTY///////////
let stageDifficulty = 0.2;
////UI////////////////////////////////////////////
let canvasHeight = 600;
let canvasWidth = 300;
let snow = [];
let myScore;
let allTimeScores = [];
let highScore;
let isGameOver = false;

function setup() {
  //////////CANVAS//////////////////////////////////////
  createCanvas(canvasWidth, canvasHeight);
  ///populate snow array
  for (let i = 0; i < 60; i++) {
    snow.push({
      x: random(canvasWidth),
      y: random(canvasHeight),
      size: random(1.5, 4), // particle size
      speedY: random(0.5, 2), // falling speed
      speedX: random(-0.5, 0.5), // side-to-side movement
    });
  }

  /////////PLATFORM GENERATOR//////////////////////////////////////////////////
  //Get Platform Generator Script
  platGen = new PlatformGenerator();
  //Decide Row Count
  let offsetRowAmout = canvasHeight / platformRowCount;
  //Create Platform Grid
  platGen.createPlatformGrid(
    platformRowCount,
    platformColumnCount,
    stageDifficulty,
    offsetRowAmout
  ); //

  /////////////////PLAYER///////////////////////////////////////////
  
  player = new Snowman(150, 250, 25); // define player variable
  

  //Define Player Start Position

} //END of FUNCTION SETUP

function draw() {
  //////////DRAW BACKGROUND///////////////////////////
  background(20, 180, 200);
  //Make decorated background
  gameScreen();
  
  //gameUI();

  ////////////DRAW PLATFORMS && PLATFORM BEHAVIOUR/////////////////////////
 
    platGen.drawPlatforms();

  //Platform Position Update(THREADMILL)
  if (player.yPos + player.height > 200 && player.yPos + player.height < 350) {
    let speedPlatforms = platformVelocity / 2;
    platGen.updatePlatforms(true, canvasHeight, speedPlatforms);
    player.yPos += speedPlatforms;
  }

  if (player.yPos + player.height < 200) {
    let speedPlatforms = platformVelocity * 2;
    platGen.updatePlatforms(true, canvasHeight, speedPlatforms);
    player.yPos += speedPlatforms;
  } else if (player.yPos + player.height >= 350) {
    let speedPlatforms = 0;
    platGen.updatePlatforms(true, canvasHeight, speedPlatforms);
    player.yPos += speedPlatforms;
  }

  //////ENEMY and ENEMY Behaviour/////////////////////////////////

  for (let e of platGen.enemies) {
  // check if player touches enemy
  let hitX = abs(player.x - e.x) < player.r + e.width * 0.4;
  let hitY = abs(player.yPos - e.y) < player.r + e.height * 0.4;

  if (hitX && hitY) {
    isGameOver = true;
  }

  //check if carrot shot touches enemy

  for (let i = platGen.enemies.length - 1; i >= 0; i--) {
    let e = platGen.enemies[i];

    if (e.isHitByCarrot(player)) {
      platGen.enemies.splice(i, 1); // kill enemy

      // reset carrot shot
      player.noseShot = 0;
      player.noseEdgeY = 0;
    }
  }
}
  ////////PLAYER && PLAYER BEHAVIOUR/////////////////////////////////////



  player.show(); // draw character;

  player.applyGravity(); // make player fall in a specific rate

  player.move(); //Move Player horizontally based off of a speed

  //Bounce Player when it hits a Platform
  for (let row of platGen.platColumns) {
    // for each row inside platforms columns array
    for (let p of row) {
      //for each platform in each row
      if (player.isColliding(p) === true) //If Player bounds hits platform bounds///
      {
        player.yPos = p.yPos - player.height;
        //Player Bounces on that platform w specified velocity
        player.jump();

        if(p instanceof BreakingPlatform)
        {
          p.break();
        }
      }
    }
  }

  if (player.yPos > canvasHeight) {
    isGameOver = true;
  }
  ////// GAME OVER
   if (isGameOver) {
    gameOver();
    return; }

  ////////////DRAW UI/////////////////////////////////////////////////
  gameUI();
} //END of FUNCTION DRAW


//GAME UI DEFINITION//////////////////////////
function gameUI() {
  //Create UI bar
  fill(20, 80, 50);
  stroke(2, 50, 50);
  strokeWeight(6);
  rect(-10, -6, 320, 50);
  stroke(20, 20, 20);
  //Create Score text and update according to distance ran
  fill(255, 255, 255);
  textAlign(LEFT);
  textSize(24);
  myScore = platGen.distanceCount;
  text("Score: " + myScore, 10, 30);
}

//GAME BACKGROUND SCREEN DEFINITION
function gameScreen() {
  ///Background Color Gradient
  let startColor = color(50, 240, 240);
  let endColor = color(80, 10, 200);
  for (let y = 0; y < canvasHeight; y++) {
    let amt = map(y, 0, canvasHeight, 0, 1);
    let gradColor = lerpColor(startColor, endColor, amt);
    stroke(gradColor);
    line(0, y, canvasWidth, y);
  }

  //Draw snow and wrap it around the canvas
  noStroke();
  for (let s of snow) {
    // Twinkle effect by randomizing brightness each frame
    fill(255, 255, 255, random(120, 255));
    circle(s.x, s.y, s.size);

    s.x += s.speedX;
    s.y += s.speedY;

    // Wrap around when leaving the canvas
    if (s.y > canvasHeight) s.y = 0;
    if (s.x > canvasWidth) s.x = 0;
    if (s.x < 0) s.x = canvasWidth;
  }
}

///RELOAD Function
function keyPressed() {
  if (key === "r") {
    
     isGameOver = false;
    //Define Player Start Position
    player = new Snowman(150, 250, 25); // define player variable
    
    platGen = new PlatformGenerator();
    let offsetRowAmout = canvasHeight / platformRowCount;
    platGen.createPlatformGrid(
      platformRowCount,
      platformColumnCount,
      stageDifficulty,
      offsetRowAmout
    );
  }
}

function gameOver() {
  allTimeScores.push(myScore);
  highScore = Math.max(...allTimeScores);
  
  
  fill(180, 140, 80);
  rect(20, 200, 260, 200);

  noStroke();
  textAlign(CENTER);
  fill(255, 255, 255);
  textSize(34);
  text("GAME OVER", 150, 280);

  fill(220,200,50);
  textSize(24);
  text("Score: " + myScore, 150, 310);

  fill(100,220,180);
  textSize(18);
  text(" High Score: " + highScore, 150, 330);
  
  
  fill(0);
  textSize(14);
  text("Press 'R' to Restart", 150, 360);
  
}

window.setup = setup;
window.draw = draw;
window.keyPressed = keyPressed;
