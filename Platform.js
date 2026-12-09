export default class Platform
{
    xPos;
    yPos;
    width;
    height;

    constructor(platformPosX, platformPosY, width, height, platformColor){

        this.xPos = platformPosX;
        this.yPos = platformPosY;
        this.width = width;
        this.height = height;
        this.platformColor= platformColor; 
    }

    make(){
        fill(this.platformColor);
        noStroke();
        rect(this.xPos, this.yPos, this.width, this.height);
    }

    moveDown(speed){
        this.yPos += speed;
    }

}





