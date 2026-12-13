export default class Snowman {
  constructor(x, y, r = 40) {
    this.x = x;
    this.yPos = y;
    this.r = r;
    this.speed = 15; //Decides speed
    this.direction = 1; //Changes direction of face left/right
    this.noseShot = 0; //Decides when nose is shot
    this.noseEdgeY = 0; //Decides when nose is at the edge
    this.headR = this.r * 0.7; //Make head smaller than body
    this.headY = -this.r - this.headR * 0.5; //Make head sit on top of body

    this.velocityY = 0; //Dedices speed up and down
    this.gravity = 0.6; //The pull downwards
    this.jumpForce = -15; //Decides how hight it jumps

    this.height = this.r; //If GameManager asks for height, it is radius(this.r)
  }

  //Drags the snowman down after jump
  applyGravity() {
    this.velocityY += this.gravity;
    this.yPos += this.velocityY;
  }

  // Make the snowman jump when hitting platform
  jump() {
    this.velocityY = this.jumpForce;
    
  }

  isColliding(p) {
    let isFalling = this.velocityY > 0; //Checks if the snowman is falling
    let hitY =
      this.yPos + this.r >= p.yPos && this.yPos + this.r <= p.yPos + p.height; //checks if the bottom of the character is at the correct height
    let hitX = this.x + this.r > p.xPos && this.x - this.r < p.xPos + p.width; //Checks if snowman aligned on the platform horizontally, if too far left/right he falls down

    return isFalling && hitY && hitX; //sends values back to GameManager
  }
  move() {
    //Move to the left
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.speed;
      this.direction = -1;
    }
    //Move to the right
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.speed;
      this.direction = 1;
    }
    //Initiate nose shoot
    if (keyIsDown(UP_ARROW)) {
      this.noseShot = 1;
    }
    //if gone right - appear left
    if (this.x > width + this.r) {
      this.x = -this.r;
    }

    // if gone left - appear right
    if (this.x < -this.r) {
      this.x = width + this.r;
    }

    //Nose shoots
    if (this.noseShot === 1) {
      this.noseEdgeY -= 20;
      
    }

    //Get nose back
    if (this.noseEdgeY < -height) {
      this.noseEdgeY = 0;
      this.noseShot = 0;
    }
  }

  show() {
    push();
    translate(this.x, this.yPos);
    this.drawBody();
    scale(this.direction, 1);
    this.drawScarf();
    this.drawFace();
    pop();
  }
  //Contours head and body
  drawBody() {
    stroke(0);
    strokeWeight(3);
    noFill();
    circle(0, 0, this.r * 2);
    circle(0, this.headY, this.headR * 2);

    //White fill head and body
    noStroke();
    fill(255);
    circle(0, 0, this.r * 2);
    circle(0, this.headY, this.headR * 2);
  }
  drawFace() {
    //Nose
    let noseY = this.noseEdgeY + this.headY + this.headR * 0.15;
    fill(250, 140, 0);
    stroke(0);
    strokeWeight(1.5);

    if (this.noseShot === 1) {
      triangle(
        -this.headR * 0.2,
        noseY,
        this.headR * 0.2,
        noseY,
        0,
        noseY - this.headR * 1.2
      );
    } else {
      triangle(
        0,
        noseY - this.headR * 0.2,
        0,
        noseY + this.headR * 0.2,
        this.headR * 1.2,
        noseY
      );
    }

    //Eyes
    noStroke();
    fill(0);
    let eyeY = this.headY - this.headR * 0.3;
    let eyeSize = this.headR * 0.22;
    //Change eyes when nose shoot
    if (this.noseShot === 1) {
      circle(-this.headR * 0.4, eyeY - 7, eyeSize);
      circle(this.headR * 0.4, eyeY - 7, eyeSize);
    } else {
      circle(-this.headR * 0.3, eyeY, eyeSize);
      circle(this.headR * 0.4, eyeY, eyeSize);
    }
  }
  drawScarf() {
    //Make the scarf sit between head and body
    let neckY = this.headY + this.headR * 0.8;
    let neckW = this.headR * 2;

    stroke(0);
    strokeWeight(1.5);
    fill(0, 155, 119);

    //Hanging parts
    rect(-neckW * 0.45, neckY, this.headR * 0.43, this.headR * 1.15, 1);
    rect(-neckW * 0.25, neckY + 2, this.headR * 0.43, this.headR * 1.35, 1);

    //Neck part
    rect(-neckW / 2, neckY - this.headR * 0.25, neckW, this.headR * 0.52, 5);
  }
}
