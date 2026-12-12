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
    pop();
  }

  //BODY
  drawBody() {
    fill(95, 165, 75);
    rectMode(CENTER);
    rect(0, 0, this.width, this.height, 35, 35, 15, 15);
    rectMode(CORNER);
  }
}
