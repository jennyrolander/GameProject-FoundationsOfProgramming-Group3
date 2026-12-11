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

    //TITEL DESIGN
    textFont("Trebuchet MS");
    fill(30, 42, 68);
    noStroke();
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(35);
    text("S N O W", 150, 110);
    text("J U M P", 150, 145);
  }
}
