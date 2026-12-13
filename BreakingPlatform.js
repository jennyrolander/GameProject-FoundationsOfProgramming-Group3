//Inherit the Platform class to create a breaking platform
export class BreakingPlatform extends Platform {
  constructor(platformPosX, platformPosY, width, height) {
    super(platformPosX, platformPosY, width, height);
  }
  make() {
    //Iceblock platform
    fill(190, 235, 250);
    stroke(70, 130, 160);
    strokeWeight(2);
    rect(this.xPos, this.yPos, this.width, this.height);
  }
}
