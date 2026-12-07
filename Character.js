let snowman1;

function setup() {
  createCanvas(600, 400);
  snowman1 = new Snowman(100, 300, 30);
}

function draw() {
  background(185, 238, 250);
  snowman1.show();
  snowman1.move();
}

class Snowman {
  constructor(x, y, r = 40) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.speed = 20; //Decides speed
    this.direction = 1; //Changes direction of face
    this.headR = this.r * 0.7; //Make head smaller than body
    this.headY = -this.r - this.headR * 0.5; //Make head sit on top of body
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

    //if gone right - appear left
    if (this.x > width + this.r) {
      this.x = -this.r;
    }

    // if gone left - appear right
    if (this.x < -this.r) {
      this.x = width + this.r;
    }
  }

  show() {
    push();
    translate(this.x, this.y);
    this.drawBody();
    scale(this.direction, 1);
    this.drawFace();
    pop();
  }
  //Contours head and body
  drawBody() {
    stroke(0);
    strokeWeight(4);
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
    let noseY = this.headY + this.headR * 0.15;
    fill(250, 140, 0);
    stroke(0);
    strokeWeight(1.5);
    triangle(
      0,
      noseY - this.headR * 0.2,
      0,
      noseY + this.headR * 0.2,
      this.headR * 1.2,
      noseY
    );

    //Eyes
    noStroke();
    fill(0);
    let eyeY = this.headY - this.headR * 0.3;
    let eyeSize = this.headR * 0.22;
    circle(-this.headR * 0.3, eyeY, eyeSize);
    circle(this.headR * 0.4, eyeY, eyeSize);
  }
}
