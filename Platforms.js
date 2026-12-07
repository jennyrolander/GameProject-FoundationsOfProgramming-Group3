let platform1;
 let platforms = [];

 let thisPlatformPosY = 100;

 //Character Positions X and Y

 let characterPosX = 150;
 let characterPosY = 490;

 let canFall = true;

 

function setup(){

    createCanvas(300, 600);
    createPlatforms(6);
}
 
function draw(){ 

    background(20, 180, 200);     
   
    for(let p of platforms)//
    {
        p.make();
        //Check if character is on top of platform
        if(characterPosY === p.platformPosY ) 
        {
            if(characterPosX >= p.platformPosX - p.width/2 && characterPosX <= p.platformPosX + p.width/2){
                canFall= false;
            }
        }
        //
        if(keyIsDown(32)){
            p.platformPosY+= 10;

             characterPosY -= 5; 

        }
        
    }

    if(canFall){
        characterPosY  += 3;
    }//
    


    characterControll(characterPosX, characterPosY);
   
}


function characterControll(xPos, yPos)
{
    fill(100,220,100);
    rect(xPos, yPos, 50, 60);

    
}



function keyPressed(){
    if(key === ' ')
    {
          
    }
}


function createPlatforms(amount){

    for(let i = 0; i<= amount; i++)
    {

            platforms.push(new Platform(random(250), random(600), 80,20, [30,100,230]));
            
    }
        
       
}

class Platform
{
    constructor(platformPosX, platformPosY, width, height, platformColor){

        this.platformPosX = platformPosX;
        this.platformPosY = platformPosY;
        this.width = width;
        this.height = height;
        this.platformColor= platformColor; 
    }

    make(){
        fill(this.platformColor);
        noStroke();
        rect(this.platformPosX, this.platformPosY, this.width, this.height);
    }

}