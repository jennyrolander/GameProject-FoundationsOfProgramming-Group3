export default class Platform {
    xPos;
    yPos;
    width;
    height;

    constructor(platformPosX, platformPosY, width, height) {
        this.xPos = platformPosX;
        this.yPos = platformPosY;
        this.width = width;
        this.height = height;
    }

    make() {
        fill(178, 58, 44);
        stroke(90, 45, 25);
        strokeWeight(2);
        rect(this.xPos, this.yPos, this.width, this.height);

        let midY = this.yPos + this.height / 2;
        line(this.xPos, midY, this.xPos + this.width, midY);
        line(this.xPos + this.width * 0.33, this.yPos, this.xPos + this.width * 0.33, midY);
        line(this.xPos + this.width * 0.66, this.yPos, this.xPos + this.width * 0.66, midY);
        line(this.xPos + this.width * 0.5, midY, this.xPos + this.width * 0.5, this.yPos + this.height);
    }

    moveDown(speed) {
        this.yPos += speed;
    }
}
//Inherit the Platform class to create a moving platform
export class MovingPlatform extends Platform {
    constructor(platformPosX, platformPosY, width, height, speed = 2) {
        super(platformPosX, platformPosY, width, height);
        this.speed = speed;
    }

    make(canvasWidth) {
        // Move horizontally and bounce off canvas edges (0 and 300)
        this.xPos += this.speed;
        if (this.xPos <= 0 || this.xPos + this.width >= 300) {
            this.speed *= -1;
        }

        // Draw yellow moving platforms
        fill(220, 170, 50);
        stroke(110, 75, 20);
        strokeWeight(2);
        rect(this.xPos, this.yPos, this.width, this.height);
    }
}






