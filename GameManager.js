import Platform from "./Platform.js";
import faKeCharacter from "./testCharacter.js";
import PlatformGenerator from "./PlatformGenerator.js";



let player; //craete a player variable
let playerGravity = 12;
let playerSpeed = 12; 
let playerBounce = 0.2; 

let platGen; //create a variable for the platform generator 
let platformVelocity = 3; 
let platformRowCount = 9;
let platformColumnCount = 3;

let stageDifficulty = 0.05;

let canvasHeight = 600;
let canvasWidth = 300;

let snow = [];

 
function setup(){

    createCanvas(canvasWidth, canvasHeight);
  
    player = new faKeCharacter(20,400,40,60, [255,255,255]); // define player variable as a fake character
    
    platGen = new PlatformGenerator();

    let offsetRowAmout = canvasHeight/platformRowCount;

    platGen.createPlatformGrid(platformRowCount,platformColumnCount,stageDifficulty,offsetRowAmout); //

    ///populate snow array
    for (let i = 0; i < 60; i++) {
    snow.push({
        x: random(canvasWidth),
        y: random(canvasHeight),
        size: random(1.5, 4),      // particle size
        speedY: random(0.5, 2),    // falling speed
        speedX: random(-0.5, 0.5)  // side-to-side movement
     } );}

} 
 
function draw(){    
    //Make default background
    background(20, 180, 200); 
    //Make decorated background
    gameScreen(); 
    gameUI();
    platGen.drawPlatforms();
   
    player.makeCharacter();// drawfake character;
    player.fall(playerGravity); // make player fall in a specific rate
   
    player.moveHorizontal(playerSpeed); //Move Player horizontally based off of a speed
   
   //draw UI in front of everything
    gameUI();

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
        if (player.yPos + player.height >200 && player.yPos + player.height < 350 ) { 
            let speedPlatforms = platformVelocity /2;
            platGen.updatePlatforms(true, canvasHeight, speedPlatforms); 
            player.yPos += speedPlatforms;
        }

         if ( player.yPos + player.height < 200)
        {
             let speedPlatforms = platformVelocity *2;
            platGen.updatePlatforms(true, canvasHeight, speedPlatforms); 
            player.yPos += speedPlatforms;
        }

        else if(player.yPos+ player.height >= 350)
        {
             let speedPlatforms = 0;
            platGen.updatePlatforms(true, canvasHeight, speedPlatforms); 
            player.yPos += speedPlatforms;
        }

          
}

function gameUI(){
    
    //Create UI bar
    fill(20,80,50);
    stroke(2,50,50);
    strokeWeight(6);
    rect(-10,-6,320,50);
    stroke(20,20,20);
    //Create Score text and update according to distance ran
    fill(255,255,255);
    textSize(24);
    text("Score: " + platGen.distanceCount, 10,30);
}
function gameScreen(){

    ///Create a color gradient on the background
    let startColor = color(50, 240, 240);
    let endColor = color(80, 10, 200);
     for (let y = 0; y < canvasHeight; y ++) {
    let amt = map(y, 0, canvasHeight, 0, 1);
    let gradColor = lerpColor(startColor, endColor, amt);
    stroke(gradColor);
    line(0, y, canvasWidth, y);}

    //draw the snow
         noStroke();
        for (let s of snow) {
        // Twinkle effect by randomizing brightness each frame
        fill(255, 255, 255, random(120, 255));
        circle(s.x, s.y, s.size);

        s.x += s.speedX;
        s.y += s.speedY;

        // Wrap around when leaving the canvas
        if (s.y > canvasHeight) s.y = 0;
        if (s.x > canvasWidth) s.x = 0;
        if (s.x < 0) s.x = canvasWidth;
    }
      
}


function keyPressed(){

    if(key === 'r')
    {
        player = new faKeCharacter(20,400,40,60, [255,255,255]);
        platGen = new PlatformGenerator();
        let offsetRowAmout = canvasHeight/platformRowCount;
        platGen.createPlatformGrid(platformRowCount,platformColumnCount,stageDifficulty,offsetRowAmout);
    }
}