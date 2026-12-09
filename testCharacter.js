export default class faKeCharacter
{
    xPos;
    yPos;
    width;
    height;
    
    constructor(characterPosX, characterPosY, width, height, characterColor){

        this.xPos= characterPosX;
        this.yPos = characterPosY;
        this.width = width;
        this.height = height;
        this.characterColor= characterColor; }

    makeCharacter(){
        fill(this.characterColor);
        noStroke();
        rect(this.xPos, this.yPos, this.width, this.height);
    }

    fall(fallVelocity){
        this.yPos += fallVelocity;
    }

    bounce(bounceAmount){
        this.yPos -= bounceAmount;
    }

    moveHorizontal(speed){
          //Move to the left
    if (keyIsDown(LEFT_ARROW)) {
      this.xPos -= speed;
      
    }
    //Move to the right
    if (keyIsDown(RIGHT_ARROW)) {
      this.xPos += speed;
   
    }
    }

    isColliding(object){

        if(Math.abs(this.yPos + this.height - object.yPos) < 10 && 
        this.xPos + this.width >= object.xPos && 
        this.xPos <= object.xPos + object.width)
        {
            return true;
        }

        else
            return false;

    }

    

}