let mover;

function setup() {
  createCanvas(600, 400);
  mover = new Mover();
}

function draw() {
  background(240);
  mover.update();
  mover.checkEdges();
  mover.show();
}
