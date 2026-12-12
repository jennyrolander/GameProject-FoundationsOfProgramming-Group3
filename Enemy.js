let testEnemy;

function setup() {
  createCanvas(400, 400);
  testEnemy = new Enemy(200, 200);
}
function draw() {
  background(170, 240, 255);
  testEnemy.show();
}

class Enemy {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 70;
    this.height = 85;
  }

  show() {
    push();
    translate(this.x, this.y);
    stroke(0);
    strokeWeight(2);
    this.drawBody();
    this.drawFace();
    pop();
  }

  //BODY
  drawBody() {
    fill(95, 165, 75);
    rectMode(CENTER);
    rect(0, 0, this.width, this.height, 35, 35, 15, 15);
    rectMode(CORNER);
  }

  drawFace() {
    fill(250, 200, 65);
    let eyeX = this.width * 0.2;
    let eyeY = -this.height * 0.08;
    let eyeSize = this.width * 0.23;

    //EYES
    circle(-eyeX, eyeY, eyeSize); //Left eyeball
    circle(eyeX, eyeY, eyeSize); //Right eyeball

    fill(20, 35, 55);
    noStroke();
    circle(-eyeX + 1, eyeY, eyeSize * 0.35); //Left pupil
    circle(eyeX - 1, eyeY, eyeSize * 0.35); //Right pupil

    //EYEBROWS
    stroke(20, 35, 55);
    strokeWeight(6);

    let browOuterX = this.width * 0.31;
    let browInnerX = this.width * 0.09;
    let browOuterY = -this.height * 0.24;
    let browInnerY = -this.height * 0.16;

    line(-browOuterX, browOuterY, -browInnerX, browInnerY); //Left eyebrow
    line(browOuterX, browOuterY, browInnerX, browInnerY); //Right eyebrow
  }
}
