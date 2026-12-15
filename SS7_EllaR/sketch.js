/* 12/14 (Late Submission) SS7 - Ella Rosario
In this short study, I'm using the day, night, and sky objects with a skyCircle class to immitate how the sky changes when the sun rises 
and the moon disappears. I wanted to capture the transition between night and day. The animation loops by itself and starts with the moon rising
and turning into a sun. 
*/


let day = { r: 90, g: 115, b: 255, rCircle: 255, gCircle: 225, bCircle: 90 }; //colors for the day
let night = { r: 10, g: 10, b: 110, rCircle: 190, gCircle: 190, bCircle: 200 }; //colors for the night

let sun;
let moon;
let isDay = false; //variable to loop the animation

class skyCircle { //creates the circle in the sky and uses the data in the objects
  constructor (x, y, radius, r, g, b) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.r = r;
    this.g = g;
    this.b = b;
  }
  show() {
    noStroke();
    fill (this.r, this.g, this.b);
    circle(this.x, this.y, this.radius);
  }
  move() { //moves the circle upwards to imitate the sun rising
    this.y -= 1.75;
  }
}


function setup() {
  createCanvas(700, 700);

  sun = new skyCircle(350, 600, 400, day.rCircle, day.gCircle, day.bCircle);
  moon = new skyCircle(350, 600, 400, night.rCircle, night.gCircle, night.bCircle);
  sky = new skyCircle(350, 350, 700, night.r, night.g, night.b); //to ease the change in the background
}

function draw() {
  background(night.r, night.g, night.b); 
  moon.show();
  moon.move();
  sand();

  if (moon.y < 300){
    isDay = true;

  if (isDay == true) {
    background(day.r, day.g, day.b);
    sand();
    sun.y = moon.y;
    sun.show();
  }
  else {
    moon.show();
  }

  if (moon.y < -210) {
    moon.y = 500;
    sun.y = 500;

    sky.r = night.r;
    sky.g = night.g;
    sky.b = night.b;

    isDay = false; //loops to the beginning
  }
}

function sand() {
  noStroke();
  fill(237, 206, 138);
  rect(0, 500, 700, 200);
}

}
