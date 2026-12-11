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

class StartScreen {
  constructor() {}

  show() {
    background(216, 238, 248);
    textFont("Trebuchet MS");

    //TITEL DESIGN
    fill(30, 42, 68);
    noStroke();
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(35);
    text("S N O W", 150, 80);
    text("J U M P", 150, 120);

    // PLAY BUTTON
    rectMode(CENTER);
    fill(255);
    stroke(30, 42, 68);
    strokeWeight(2);
    rect(150, 205, 120, 40, 10);
    rectMode(CORNER);

    //TEXT INSIDE BUTTON
    fill(30, 42, 68);
    noStroke();
    textSize(20);
    text("PLAY", 150, 205);
  }
}
