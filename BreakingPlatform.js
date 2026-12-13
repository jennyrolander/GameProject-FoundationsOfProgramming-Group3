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

    //If broken, make two pieces fall down
    if (this.isBroken) {
      this.yPos += 8;
      this.gap += 1.5;

      let halfW = this.width / 2;
      //Left half move left
      rect(this.xPos - this.gap, this.yPos, halfW, this.height);
      //Right half move right
      rect(this.xPos + halfW + this.gap, this.yPos, halfW, this.height);

      //If not broken it looks like this (ice-block with crack)
    } else {
      rect(this.xPos, this.yPos, this.width, this.height); //create ice-block

      let midX = this.xPos + this.width / 2; //finds middle of platform
      line(midX, this.yPos, midX - 4, this.yPos + this.height / 2); //Upper half of crack
      line(
        midX - 4,
        this.yPos + this.height / 2,
        midX + 3,
        this.yPos + this.height
      ); //Lower half of crack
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
