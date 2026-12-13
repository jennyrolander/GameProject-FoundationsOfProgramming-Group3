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
  }
  //Executes when snowman lands on platform
  break() {
    this.isBroken = true;
  }
  make() {
    //If broken, let it fall down
    if (this.isBroken) {
      this.yPos += 8;
    }

    //Iceblock platform with crack
    fill(190, 235, 250);
    stroke(70, 130, 160);
    strokeWeight(2);
    rect(this.xPos, this.yPos, this.width, this.height);

    //Crack
    let midX = this.xPos + this.width / 2;
    line(midX, this.yPos, midX - 4, this.yPos + this.height / 2);
    line(
      midX - 4,
      this.yPos + this.height / 2,
      midX + 3,
      this.yPos + this.height
    );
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

  //Test - click for breaking
}
function mousePressed() {
  testPlatform.break();
}
