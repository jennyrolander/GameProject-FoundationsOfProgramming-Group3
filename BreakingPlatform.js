//TEEEEEST CLASS DELETE!!!!///
class Platform {
  constructor(platformPosX, platformPosY, width, height) {
    this.xPos = platformPosX;
    this.yPos = platformPosY;
    this.width = width;
    this.height = height;
  }
}

//////USE THIS CODE!!//////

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

////TEEEESSSSTTT DELETE!!!///
let testPlatform;

function setup() {
  createCanvas(600, 400);
  //Create platform in middle of screen
  testPlatform = new BreakingPlatform(260, 190, 80, 20);
}

function draw() {
  background(0, 150, 255);
  //Draw platform
  testPlatform.make();
}
//Test - click for breaking
function mousePressed() {
  testPlatform.break();
}
