class Mover {
  constructor() {
    this.position = createVector(width / 2, height / 2);
    this.velocity = createVector(2.5, 2);
    this.radius = 16;
  }

  update() {
    this.position.add(this.velocity);
  }

  checkEdges() {
    if (this.position.x > width - this.radius || this.position.x < this.radius) {
      this.velocity.x *= -1;
    }

    if (this.position.y > height - this.radius || this.position.y < this.radius) {
      this.velocity.y *= -1;
    }
  }

  show() {
    stroke(30);
    strokeWeight(2);
    fill(90, 160, 220);
    circle(this.position.x, this.position.y, this.radius * 2);
  }
}
