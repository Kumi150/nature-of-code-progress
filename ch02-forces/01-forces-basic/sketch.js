let mover;

function setup() {
  createCanvas(600, 400);
  mover = new Mover(width / 2, 40, 2);
}

function draw() {
  background(240);

  const gravity = createVector(0, 0.2);
  const wind = createVector(0.04, 0);

  mover.applyForce(gravity);

  if (mouseIsPressed) {
    mover.applyForce(wind);
  }

  mover.update();
  mover.checkEdges();
  mover.show();
}
