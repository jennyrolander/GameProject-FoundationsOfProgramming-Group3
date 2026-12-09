export default class faKeCharacter
{
    xPos;
    yPos;
    width;
    height;
    jumpEndTime = 0;
    isBouncing = false;
    
    constructor(characterPosX, characterPosY, width, height, characterColor){

        this.xPos= characterPosX;
        this.yPos = characterPosY;
        this.width = width;
        this.height = height;
        this.characterColor= characterColor;
      
     }

    makeCharacter(){
        fill(this.characterColor);
        noStroke();
        rect(this.xPos, this.yPos, this.width, this.height);
    }

    fall(fallVelocity){
        if(millis() < this.jumpEndTime){ this.yPos -= fallVelocity*2.5;}
        else 
        {   !this.isBouncing;
            this.yPos += fallVelocity;}
    }

    bounce( jumpDurationSeconds){
        
        if(!this.isBouncing){
        this.jumpEndTime = millis() + jumpDurationSeconds *1000;}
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

       if (
            millis() >= this.jumpEndTime &&
            Math.abs(this.yPos + this.height - object.yPos) < 10 &&
            this.xPos + this.width >= object.xPos &&
            this.xPos <= object.xPos + object.width
        ) {
            !this.isBouncing;
            return true;
            
        } else {
            return false;
        }

    }
   

}