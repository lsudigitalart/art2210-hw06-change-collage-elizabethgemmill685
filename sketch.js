let leftDog, rightDog;

function preload() {
  // Replace these URLs with your own dog images (transparent PNGs work best)
  leftDog = loadImage("https://upload.wikimedia.org/wikipedia/commons/a/a0/German-Shepherd-dog-rainbow-shake.jpg");  // example left-facing dog
  rightDog = loadImage("https://upload.wikimedia.org/wikipedia/commons/9/9a/2014_Westminster_Kennel_Club_Dog_Show_%2812451820233%29.jpg"); // example right-facing dog
}

function setup() {
  createCanvas(800, 500);
  imageMode(CENTER);
  textAlign(CENTER, CENTER);
  textFont('Georgia');
  noLoop();
}

function draw() {
  background(245);

  // left dog
  push();
  translate(width * 0.3, height / 2 - 40);
  scale(.5,.5);
  image(leftDog, 0, 0, leftDog.width / 2, leftDog.height / 2);
  pop();

  // right dog
  push();
  translate(width * 0.8, height / 2 - 40);
  scale(.5, 1.3); // flip horizontally to face the left
  image(rightDog, 0, 0, rightDog.width / 2, rightDog.height / 2);
  pop();

  // title text
  fill(0);
  textSize(48);
  text("at odds", width / 2, height - 80);
}
