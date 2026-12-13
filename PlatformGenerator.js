import Platform, { MovingPlatform, BreakingPlatform} from "./Platform.js";
import Enemy from "./Enemy.js";

export default class PlatformGenerator {
  constructor() {
    this.platColumns = [];
    this.columnCount = 3;
    this.difficulty = 0.5;
    this.topY = 50;
    this.emptyRows = 0;
    this.rowsSinceMoving = 0; // counts rows created since last moving platform
    this.nextMovingTarget = floor(random(10, 16)); // random 10 to 15 rows
    this.distanceCount = 0;
    this.rowOffesetAmount = 0;
    this.platformWidth = 80;
    this.platformHeight = 20;
    this.newRow= [];

    this.enemies = [];
    this.rowsSinceEnemy = 0;
    this.nextEnemyTarget = floor(random(8, 17)); //2 enemies p/ screen
  }

  ///////Create a Row in a specific Y position
  createRow(posY, platformWidth, platformHeight) {
    
    this.newRow = [];
    let posX = 10; // the initial x position of the first platform in the row
    this.platformWidth = platformWidth;
    this.platformHeight = platformHeight;

    this.rowsSinceMoving++;
    if (this.rowsSinceMoving >= this.nextMovingTarget) {
      this.newRow.push(
        new MovingPlatform(random(10, 210), posY, platformWidth, platformHeight)
      );
      this.rowsSinceMoving = 0;
      this.nextMovingTarget = floor(random(10, 16));
      this.emptyRows = 0;
      return this.newRow;
    }

      if (this.rowsSinceMoving %2 === 0 && this.rowsSinceMoving%3 === 0) {
      this.newRow.push(
        new BreakingPlatform(random(10, 210), posY, platformWidth, platformHeight)
      );
      return this.newRow;
    }

    //// create a chance to add a new platform in a row until c equals the specified column amount, chance is defined by difficulty
    for (let c = 0; c < this.columnCount; c++) {
      if (random(1) < this.difficulty) {
        this.newRow.push(new Platform(posX, posY, platformWidth, platformHeight));
      }
      posX += 100; // increment posX to offset platforms
    }

    //Track how many empty rows are between each other. Add a row if needed.
    if (this.newRow.length === 0) {
      this.emptyRows++;
      // Create a platform for empty spaces and reset empty row count
      if (this.emptyRows >= 1) {
        let randomX = 10 + floor(random(this.columnCount)) * 100;
        this.newRow.push(new Platform(randomX, posY, platformWidth, platformHeight));
        this.emptyRows = 0;
      }
    } else {
      this.emptyRows = 0; // reset counter whenever a row has platforms
    }

    // Create enemies
    this.rowsSinceEnemy++;
    if (this.rowsSinceEnemy >= this.nextEnemyTarget && this.newRow.length > 0) {
    // Pick a random regular brick platform from this row
    let targetPlat = random(this.newRow);

    // Add enemy to the middle of platform
    let enemyX = targetPlat.xPos + this.platformWidth / 2;
    let enemyY = targetPlat.yPos - 25; //position enemys in Y based off of hight and platform yPos

    this.enemies.push(new Enemy(enemyX, enemyY));
    this.rowsSinceEnemy = 0;
    this.nextEnemyTarget = floor(random(8, 17));
}
    return this.newRow;
  }

  //Create a grid of platforms with the amount of rows defined by rowCount
  createPlatformGrid(rowCount, columnCount, difficulty, rowOffesetAmount) {
    this.columnCount = columnCount;
    this.difficulty = difficulty;
    this.rowOffesetAmount = rowOffesetAmount;
    let startPosY = 50;

    for (let r = 0; r < rowCount; r++) {
      this.platColumns.push(
        this.createRow(startPosY, this.platformWidth, this.platformHeight)
      );
      startPosY += rowOffesetAmount;
    }
  }

  //draw the created platforms
  drawPlatforms() {
    
   //draw platforms
    for (let row of this.platColumns) {
      for (let p of row) {
        p.make();
      }
    }

    //Draw and move enemies on platforms
      for (let e of this.enemies)
         {
          e.move();
          e.show();
        }
  }

  //Update the platform grid by craeting a row everytime the player is on the top half of the canvas
  updatePlatforms(playerTop, canvasHeight, platformVelocity) {
    if (!playerTop) return;

    this.topY += platformVelocity; // keep topY moving down with the platforms

    for (let row of this.platColumns) {
      for (let p of row) {
        p.yPos += platformVelocity;
      }
    }

    let bottomY = this.topY + (this.platColumns.length - 1) * this.rowOffesetAmount; //Find the position of the last row by mult row count * offset distance + the start offset
    if (bottomY > canvasHeight - this.platformHeight) {
      this.platColumns.pop();
      //For every row deleted, add their distance to the score
      this.distanceCount += Math.floor(this.rowOffesetAmount);
      this.topY -= this.rowOffesetAmount;
      this.platColumns.unshift(
        this.createRow(this.topY, this.platformWidth, this.platformHeight)
      );
    }
    //if the bottom row position is ouside of canvas, find the top platform position and offset
    //then add a new platform in that position as the first member of the platColumns array

        //Update enemies on platforms
        for (let i = this.enemies.length - 1; i >= 0; i--) {
        this.enemies[i].y += platformVelocity;
        if (this.enemies[i].y - this.enemies[i].height / 2 > canvasHeight) {
        this.enemies.splice(i, 1);
      }
    }
  }
}
