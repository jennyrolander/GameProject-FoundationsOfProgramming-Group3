import Platform from "./Platform.js";
import faKeCharacter from "./testCharacter.js";
import PlatformGenerator from "./PlatformGenerator.js";



let player; //craete a player variable
let playerGravity = 10;
let playerSpeed = 12; 
let playerBounce  = 200;

let platGen; //create a variable for the platform generator 
let platformVelocity = 3; 
let platformRowCount = 9;
let platformColumnCount = 3;

let stageDifficulty = 0.3;

let canvasHeight = 600;
let canvasWidth = 300;

 
function setup(){

    createCanvas(canvasWidth, canvasHeight);
  
    player = new faKeCharacter(20,400,40,60, [100,150,100]); // define player variable as a fake character
    
    platGen = new PlatformGenerator();

    let offsetRowAmout = canvasHeight/platformRowCount;

    platGen.createPlatformGrid(platformRowCount,platformColumnCount,stageDifficulty,offsetRowAmout); //

} 
 
function draw(){    
    
    background(20, 180, 200);  
    platGen.drawPlatforms();
   
    player.makeCharacter();// drawfake character;
    player.fall(playerGravity); // make player fall in a specific rate
    player.moveHorizontal(playerSpeed); //Move Player horizontally based off of a speed
   
   

    for(let row of platGen.platColumns)// for each row inside platforms columns array
    {
        for(let p of row) //for each platform in each row
        {
            if(player.isColliding(p) === true)//If Player bounds hits platform bounds///
            {
                player.yPos = p.yPos - player.height;
            //Player Bounces on that platform w specified velocity
             player.bounce(playerBounce); 
            
            }
        }    
    }

        //update platform positions 
        if (player.yPos < 200) { 
            let speedPlatforms = platformVelocity /2;
            platGen.updatePlatforms(true, canvasHeight, speedPlatforms); 
            player.yPos += speedPlatforms;
        }

          
}


function keyPressed(){

    if(key === 'r')
    {
        player = new faKeCharacter(20,400,40,60, [100,150,100]);
        platGen = new PlatformGenerator();
        let offsetRowAmout = canvasHeight/platformRowCount;
        platGen.createPlatformGrid(platformRowCount,platformColumnCount,stageDifficulty,offsetRowAmout);
    }
}

