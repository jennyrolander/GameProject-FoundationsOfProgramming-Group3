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
    this.btnX = 150;
    this.btnY = 205;
    this.btnW = 120;
    this.btnH = 40;
  }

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
    rect(this.btnX, this.btnY, this.btnW, this.btnH, 10);
    rectMode(CORNER);

    //TEXT INSIDE BUTTON
    fill(30, 42, 68);
    noStroke();
    textSize(20);
    text("PLAY", 150, 205);
  }
  isButtonClicked() {
    let halfW = this.btnW / 2; //Half width
    let halfH = this.btnH / 2; //Half height

    //Check if mouse is inside button
    if (
      mouseX > this.btnX - halfW &&
      mouseX < this.btnX + halfW &&
      mouseY > this.btnY - halfH &&
      mouseY < this.btnY + halfH
    ) {
      return true;
    }
    return false;
  }
}
//trying to commit