import Snowman from "./Character.js";
import Platform from "./Platform.js";

let testScreen;

function setup() {
  createCanvas(300, 600);
  testScreen = new StartScreen();
}

function draw() {
  testScreen.show();
}

window.setup = setup;
window.draw = draw;
function mousePressed() {
  if (testScreen.isButtonClicked()) {
    console.log("You Pressed Play");
  }
}

class StartScreen {
  constructor() {
    this.buttonX = 150;
    this.buttonY = 205;
    this.buttonW = 120;
    this.buttonH = 40;
    this.snow = []; //Creates snow list
    this.snowman = new Snowman(150, 400, 42);
    this.platform = new Platform(90, 444, 120, 22);

    //Fill list with snow
    for (let i = 0; i < 60; i++) {
      this.snow.push({
        x: random(width),
        y: random(height),
        size: random(1.5, 4),
        speedY: random(0.5, 2),
        speedX: random(-0.5, 0.5),
      });
    }
  }

  //Background and snow
  drawBackground() {
    strokeWeight(1);
    let startColor = color(50, 240, 240);
    let endColor = color(80, 10, 200);

    for (let y = 0; y <= height; y++) {
      let amt = map(y, 0, height, 0, 1);
      let gradColor = lerpColor(startColor, endColor, amt);
      stroke(gradColor);
      line(0, y, width, y);
    }

    //Draws and moves snow
    noStroke();
    for (let s of this.snow) {
      fill(255, 255, 255, random(120, 255));
      circle(s.x, s.y, s.size);

      s.x += s.speedX;
      s.y += s.speedY;

      if (s.y > height) s.y = 0;
      if (s.x > width) s.x = 0;
      if (s.x < 0) s.x = width;
    }
  }

  show(highScore = 0) {
    this.drawBackground();
    textFont("Verdana");

    //TITEL DESIGN
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(40);

    //Titel text
    noStroke();
    fill(20, 60, 110, 150);
    text("S N O W", 150, 83);
    text("J U M P", 150, 123);

    //Title Shade
    stroke(30, 42, 68);
    strokeWeight(3);
    fill(220, 248, 255);
    text("S N O W", 150, 80);
    text("J U M P", 150, 120);

    //PLAY BUTTON
    rectMode(CENTER);
    fill(220, 248, 255);
    stroke(30, 42, 68);
    strokeWeight(1.5);
    rect(this.buttonX, this.buttonY, this.buttonW, this.buttonH, 10);
    rectMode(CORNER);

    //TEXT INSIDE BUTTON
    fill(30, 42, 68);
    noStroke();
    textSize(20);
    text("PLAY", 150, 205);

    this.platform.make();
    this.snowman.show();

    // INSTRUCTIONS & HIGH SCORE
    textAlign(CENTER, CENTER);
    textStyle(NORMAL);
    noStroke();

    //High Score
    fill(220, 248, 255);
    textStyle(BOLD);
    textSize(14);
    text("HIGH SCORE: " + highScore, 150, 505);

    //Control instructions
    fill(220, 248, 255);
    textStyle(NORMAL);
    textSize(12);
    text("Use LEFT / RIGHT arrows to move", 150, 540);
    text("Press UP arrow to shoot", 150, 560);
  }

  //CHECKS IF BUTTON IS CLICKED
  isButtonClicked() {
    let halfW = this.buttonW / 2; //Half width
    let halfH = this.buttonH / 2; //Half height

    //Check if mouse is inside button
    if (
      mouseX > this.buttonX - halfW &&
      mouseX < this.buttonX + halfW &&
      mouseY > this.buttonY - halfH &&
      mouseY < this.buttonY + halfH
    ) {
      return true;
    }
    return false;
  }
}
