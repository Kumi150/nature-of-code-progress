class Mover {
  constructor(x, y, mass) {
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = mass;
    this.radius = mass * 12;
  }

  applyForce(force) {
    const scaledForce = p5.Vector.div(force, this.mass);
    this.acceleration.add(scaledForce);
  }

  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
  }

  checkEdges() {
    if (this.position.y > height - this.radius) {
      this.position.y = height - this.radius;
      this.velocity.y *= -0.9;
    }

    if (this.position.x > width - this.radius) {
      this.position.x = width - this.radius;
      this.velocity.x *= -1;
    }
  }

  show() {
    stroke(30);
    strokeWeight(2);
    fill(120, 190, 120);
    circle(this.position.x, this.position.y, this.radius * 2);
  }
}
