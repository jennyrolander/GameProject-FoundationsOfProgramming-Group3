export default class Platform {
  xPos;
  yPos;
  width;
  height;

  constructor(platformPosX, platformPosY, width, height) {
    this.xPos = platformPosX;
    this.yPos = platformPosY;
    this.width = width;
    this.height = height;
  }

  make() {
    fill(178, 58, 44);
    stroke(90, 45, 25);
    strokeWeight(2);
    rect(this.xPos, this.yPos, this.width, this.height);

    let midY = this.yPos + this.height / 2;
    line(this.xPos, midY, this.xPos + this.width, midY);
    line(
      this.xPos + this.width * 0.33,
      this.yPos,
      this.xPos + this.width * 0.33,
      midY
    );
    line(
      this.xPos + this.width * 0.66,
      this.yPos,
      this.xPos + this.width * 0.66,
      midY
    );
    line(
      this.xPos + this.width * 0.5,
      midY,
      this.xPos + this.width * 0.5,
      this.yPos + this.height
    );
  }

  moveDown(speed) {
    this.yPos += speed;
  }
}
//Inherit the Platform class to create a moving platform
export class MovingPlatform extends Platform {
  constructor(platformPosX, platformPosY, width, height, speed = 2) {
    super(platformPosX, platformPosY, width, height);
    this.speed = speed;
  }

  make() {
    // Move horizontally and bounce off canvas edges (0 and 300)
    this.xPos += this.speed;
    if (this.xPos <= 0 || this.xPos + this.width >= 300) {
      this.speed *= -1;
    }

    // Draw yellow moving platforms
    fill(220, 170, 50);
    stroke(110, 75, 20);
    strokeWeight(2);
    rect(this.xPos, this.yPos, this.width, this.height);
  }
}

//Inherit the Platform class to create a breaking platform
class BreakingPlatform extends Platform {
  constructor(platformPosX, platformPosY, width, height) {
    super(platformPosX, platformPosY, width, height);
    this.isBroken = false; //Checks if broken
    this.gap = 0; //value for gap between pieces of platform
  }
  //Executes when snowman lands on platform
  break() {
    this.isBroken = true;
  }
  make() {
    //Iceblock platform
    fill(190, 235, 250);
    stroke(70, 130, 160);
    strokeWeight(2);

    let halfW = this.width / 2;

    //IF PLATFORM IS BROKEN - MAKE TWO PIECES AND MAKE THEM FALL
    if (this.isBroken) {
      this.yPos += 8;
      this.gap += 1.5;

      //Draws left half
      let leftX = this.xPos - this.gap; //Moves to left
      //Draws four-sided shape
      quad(
        leftX,
        this.yPos,
        leftX + halfW + 4,
        this.yPos,
        leftX + halfW - 4,
        this.yPos + this.height,
        leftX,
        this.yPos + this.height
      );

      //Draws right half
      let rightX = this.xPos + halfW + this.gap; //Moves to right
      //Draws four-sided shape
      quad(
        rightX + 4,
        this.yPos,
        rightX + halfW,
        this.yPos,
        rightX + halfW,
        this.yPos + this.height,
        rightX - 4,
        this.yPos + this.height
      );
    } //IF NOT BROKEN IT LOOKS LIKE THIS (ice-block with crack)
    else {
      //Create ice-block
      rect(this.xPos, this.yPos, this.width, this.height);

      //Create a crack
      let midX = this.xPos + halfW;
      line(midX + 4, this.yPos, midX - 4, this.yPos + this.height);
    }
  }
}
