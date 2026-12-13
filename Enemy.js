export default class Enemy {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 41;
    this.height = 50;
    //Move
    this.startX = x; //Save startingpoint
    this.speed = 3; //Speed
    this.moveRange = 11; //How far moves left/right
  }

  //MOVE ENEMY BACK AND FORTH
  move() {
    this.x += this.speed;

    //Make it turn
    if (
      this.x > this.startX + this.moveRange ||
      this.x < this.startX - this.moveRange
    ) {
      this.speed *= -1;
    }
  }

  //SHOW ENEMY
  show() {
    push();
    translate(this.x, this.y);
    stroke(0);
    strokeWeight(2);
    this.drawBody();
    this.drawFace();
    this.drawHorns();
    pop();
  }

  //BODY
  drawBody() {
    fill(95, 165, 75);
    rectMode(CENTER);
    rect(0, 0, this.width, this.height, 35, 35, 15, 15);
    rectMode(CORNER);
  }

  //FACE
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
    strokeWeight(5);

    let browOuterX = this.width * 0.31;
    let browInnerX = this.width * 0.09;
    let browOuterY = -this.height * 0.24;
    let browInnerY = -this.height * 0.16;

    line(-browOuterX, browOuterY, -browInnerX, browInnerY); //Left eyebrow
    line(browOuterX, browOuterY, browInnerX, browInnerY); //Right eyebrow

    //MOUTH
    noFill();
    strokeWeight(2);

    let mouthW = this.width * 0.28; //Mouth width
    let mouthH = this.height * 0.09; //How much bend
    let mouthY = this.height * 0.12; //Mouth placement

    //The mouth
    arc(0, mouthY, mouthW, mouthH, PI, TWO_PI);
  }

  //HORNS
  drawHorns() {
    fill(125, 195, 85);

    let outerX = this.width * 0.42; //At outer edge
    let tipX = this.width * 0.5; //At tip
    let innerX = this.width * 0.18; //Inner edge

    let baseY = -this.height * 0.3; //Hight outer edge
    let tipY = -this.height * 0.62; //Hight tip
    let topY = -this.height * 0.47; //Inner edge attatchment point

    //Left horn
    triangle(-outerX, baseY, -tipX, tipY, -innerX, topY);

    //Right horn
    triangle(outerX, baseY, tipX, tipY, innerX, topY);
  }
  //Check if it is hit by carrot
  isHitByCarrot(player) {
    // check if player is firing carrot
    if (player.noseShot !== 1) return false;

    // calculate carrot position
    let carrotX = player.x;
    let carrotY = player.yPos + player.noseEdgeY + player.headY + player.headR * 0.15;

    // check if carrot and enemy overlap
    let hitX = abs(carrotX - this.x) < this.width / 2;
    let hitY = abs(carrotY - this.y) < this.height / 2;

    return hitX && hitY;
  }
}
