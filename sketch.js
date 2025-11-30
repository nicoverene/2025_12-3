let nPosx, nPosy; nSpeed, d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background(220);


  nPosx = 500;
  nPosy = 5000;

  nSpeed = 0.002;

  d = (5);
  
}

function draw() {

let xNoise = noise(nPosx += nSpeed);
let yNoise = noise(nPosy += nSpeed);

let xMove = map(xNoise, 0,1,0, width);
let yMove = map(yNoise, 0,1,0, height);

circle (xMove,yMove,50);

strokeWeight(0.2);
noFill('black');
circle(xMove,yMove,d);
}
