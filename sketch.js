let t = 0;
let isFullscreen = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(24);
  noStroke();
}

function draw() {
  background(215, 210, 205);

  for (let x = 0; x < width; x += 6) {
    for (let y = 0; y < height; y += 6) {
      let n = noise(x * 0.008, y * 0.008, t);
      let b = map(n, 0, 1, 190, 215);
      fill(b, b - 2, b - 5, 180);
      rect(x, y, 6, 6);
    }
  }

  t += 0.0015;
}

// 👉 Ein Klick schaltet Vollbild
function mousePressed() {
  if (!isFullscreen) {
    let fs = fullscreen();
    fullscreen(!fs);
    isFullscreen = true;
    resizeCanvas(windowWidth, windowHeight);
  }
}

// 👉 wichtig bei Größenänderung
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}