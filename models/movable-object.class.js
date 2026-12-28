class MovableObject extends DrawableObject {
  speed = 0.15;
  otherDirection = false;
  speedY = 0;
  acceleration = 2.5;
  energy = 100;
  lastHit = 0;

  applyGravity() {
    setInterval(() => {
      if (this.isAboveGround() || this.speedY > 0) {
        this.y -= this.speedY;
        this.speedY -= this.acceleration;
      }
    }, 1000 / 25);
  }

  isAboveGround() {
    if(this instanceof ThrowableObject) {
      return true;
    } else {}
    return this.y < 150;
  }

  drawFrame(ctx) {
    if (this instanceof Character || this instanceof Chicken) {
      ctx.beginPath();
      ctx.lineWidth = '5';
      ctx.strokeStyle = 'blue';

      
      ctx.rect(this.x, this.y, this.width, this.height);
      ctx.stroke();
    

       ctx.beginPath();
      ctx.lineWidth = '5';
      ctx.strokeStyle = 'red';
      
      ctx.rect(this.x + this.offset.left, this.y + this.offset.top, this.width - this.offset.left - this.offset.right, this.height - this.offset.top- this.offset.bottom);
      ctx.stroke();
    
    }

  }



 
  // character.isColliding(chicken);
  isColliding(mo) {
    return (
      this.x + this.width -this.offset.right > mo.x +mo.offset.left &&
      this.y + this.height - this.offset.bottom > mo.y + mo.offset.top &&
      this.x + this.offset.left < mo.x + mo.width - mo.offset.right &&
      this.y + this.offset.top < mo.y + mo.height - mo.offset.bottom
    );
  }

  offset ={
    top: 120,
    bottom: 15,
    left: 18,
    right: 22,
  };

  hit() {
    this.energy -= 5;
    if (this.energy < 0) {
      this.energy = 0;
    } else {
      this.lastHit = new Date().getTime();
    }
  }

  isHurt() {
    let timepassed = new Date().getTime() - this.lastHit; // Difference in ms
    timepassed = timepassed / 1000;
    return timepassed < 1.5;
  }

  isDead() {
    return this.energy == 0;
  }



  playAnimation(images, speed = 1) {
    let i = Math.floor(this.currentImage) % images.length;
    let path = images[i];
    this.img = this.imageCache[path];
    this.currentImage += speed;   
  }

  playJumpAnimation(images){
    let i = Math.min(Math.floor(this.currentImage), images.length -1);
    this.img = this.imageCache[images[i]];
    this.currentImage+=0.5;
  }
  moveRight() {
    this.x += this.speed;
  }

  moveLeft() {
    this.x -= this.speed;
  }

  jump() {
  this.speedY = 30;
  this.currentImage = 0;
}   

}
