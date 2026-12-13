let testScreen;

function setup() {
  createCanvas(300, 600);
  testScreen = new EndScreen();
}

function draw() {
  testScreen.show();
}

class EndScreen {
  constructor() {
    this.buttonX = 150;
    this.buttonY = 430;
    this.buttonW = 160;
    this.buttonH = 45;
  }

  show() {
    background(65, 110, 220);

    //TITEL DESIGN
    textFont("Verdana");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(35);

    //Titel shadow
    noStroke();
    fill(20, 60, 110, 150);
    text("GAME OVER", 150, 113);

    //Titel text
    stroke(30, 42, 68);
    strokeWeight(3);
    fill(220, 248, 255);
    text("GAME OVER", 150, 110);

    //PLAY AGAIN BUTTON
    rectMode(CENTER);
    fill(220, 248, 255);
    stroke(30, 42, 68);
    strokeWeight(2);
    rect(this.buttonX, this.buttonY, this.buttonW, this.buttonH, 10);
    rectMode(CORNER);

    //Button text
    fill(30, 42, 68);
    noStroke();
    textSize(18);
    textStyle(BOLD);
    text("PLAY AGAIN", this.buttonX, this.buttonY);
  }
}
