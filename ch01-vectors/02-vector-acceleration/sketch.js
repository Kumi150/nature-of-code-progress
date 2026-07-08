let mover;

function setup() {
  createCanvas(600, 400);
  mover = new Mover();
}

function draw() {
  background(245);
  mover.update();
  mover.show();
}
