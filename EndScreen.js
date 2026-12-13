let testScreen;

function setup() {
  createCanvas(300, 600);
  testScreen = new EndScreen();
}

function draw() {
  testScreen.show();
}

function mousePressed() {
  if (testScreen.isButtonClicked()) {
    console.log("You Pressed Play Again!");
  }
}

class EndScreen {
  constructor() {
    this.buttonX = 150;
    this.buttonY = 430;
    this.buttonW = 160;
    this.buttonH = 45;
  }

  show(score = 0, highScore = 0) {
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

    //SCORE BOARD
    rectMode(CENTER);
    fill(220, 248, 255, 220);
    stroke(30, 42, 68);
    strokeWeight(2);
    rect(150, 265, 220, 160);

    //Text in scoreboard
    noStroke();
    fill(30, 42, 68);

    //Your score
    textSize(14);
    textStyle(NORMAL);
    text("YOUR SCORE", 150, 214);

    //Score
    textSize(20);
    textStyle(BOLD);
    text(score, 150, 244);

    //Your highscore
    textSize(14);
    textStyle(NORMAL);
    text("YOUR HIGHSCORE", 150, 280);

    //Highscore
    textSize(20);
    textStyle(BOLD);
    text(highScore, 150, 313);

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

  //CHECKS IF BUTTON IS CLICKED
  isButtonClicked() {
    let halfW = this.buttonW / 2; // Halva knappens bredd
    let halfH = this.buttonH / 2; // Halva knappens höjd

    //Check if mouse is inside button
    if (
      mouseX > this.buttonX - halfW &&
      mouseX < this.buttonX + halfW &&
      mouseY > this.buttonY - halfH &&
      mouseY < this.buttonY + halfH
    ) {
      return true;  // Musen är inuti knappen!
    }
    return false;   // Musen är utanför knappen
  }
}
