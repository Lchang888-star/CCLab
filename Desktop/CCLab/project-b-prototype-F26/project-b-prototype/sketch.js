let desktop;
let myFile;
let welcomePage;
let terryPage;
let poodlePage;
let myCursor;
let terryGif;
let poodleGif;
let sparkles = [];
let page = 0;

async function setup() {
  createCanvas(1000, 600);
  terryGif = await loadImage("Terry.gif");
  poodleGif = await loadImage("Poodle.gif");
  // objects
  desktop = new Desktop();
  myFile = new File(345, 180);
  welcomePage = new WelcomePage();
  terryPage = new GifPage(terryGif, "WHITE CHICKKKSSS");
  poodlePage = new GifPage(poodleGif, "HOLD MY POODLE");
  myCursor = new Cursor();
  for (let i = 0; i < 35; i++) {
    sparkles.push(new Sparkle());
  }
}

function draw() {
  // 1st page
  if (page === 0) {
    desktop.display();
    myFile.display();
  } else {
    background(255, 190, 215);
    for (let sparkle of sparkles) {
      sparkle.move();
      sparkle.display();
    }
    if (page === 1) {
      welcomePage.display();
    } else if (page === 2) {
      terryPage.display();
    } else if (page === 3) {
      poodlePage.display();
    }
  }
  myCursor.display();
}
function mousePressed() {
  if (page === 0 && myFile.clicked(mouseX, mouseY)) {
    page = 1;
  } else if (page === 1) {
    if (welcomePage.backButton.clicked(mouseX, mouseY)) {
      page = 0;
    } else if (welcomePage.nextButton.clicked(mouseX, mouseY)) {
      page = 2;
    }
  } else if (page === 2) {
    if (terryPage.prevButton.clicked(mouseX, mouseY)) {
      page = 1;
    } else if (terryPage.nextButton.clicked(mouseX, mouseY)) {
      page = 3;
    }
  } else if (page === 3) {
    if (poodlePage.prevButton.clicked(mouseX, mouseY)) {
      page = 2;
    } else if (poodlePage.backButton.clicked(mouseX, mouseY)) {
      page = 0;
    }
  }
}

class Desktop {
  constructor() {
    this.title = new TextObject(
      "LEENA'S COMPUTER",
      100,
      40,
      18,
      color(180, 80, 130)
    );
    this.instruction = new TextObject(
      "TAKE A BLAST TO THE PAST!",
      400,
      390,
      14,
      color(180, 80, 130)
    );
  }

  display() {
    background(255, 225, 238);
    this.title.display();
    this.instruction.display();
  }
}

class File {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 110;
    this.h = 115;
    this.tab = new Decoration(x + 5, y, 48, 20, color(235, 110, 165));
    this.body = new Decoration(x, y + 15, 110, 100, color(255, 150, 195));
    this.label = new TextObject("2000s", x + 55, y + 75, 22, color(255));
    this.heart = new TextObject("♥", x + 55, y + 100, 17, color(255));
  }
  display() {
    this.tab.display();
    this.body.display();
    this.label.display();
    this.heart.display();
  }

  clicked(mx, my) {
    return (
      mx > this.x && mx < this.x + this.w && my > this.y && my < this.y + this.h
    );
  }
}

class WelcomePage {
  constructor() {
    this.background = new Decoration(120, 40, 560, 440, color(255));
    this.heading = new TextObject(
      "WELCOME TO THE 2000s!",
      400,
      125,
      26,
      color(210, 90, 145)
    );
    this.subtitle = new TextObject(
      "A little time capsule...",
      400,
      190,
      19,
      color(180, 80, 130)
    );
    this.stars = new TextObject("♥  ★  ♥", 400, 270, 42, color(245, 130, 175));
    this.description = new TextObject(
      "Music, culture, memories & nostalgia",
      400,
      340,
      17,
      color(180, 80, 130)
    );
    this.nextButton = new Button(430, 395, 140, 40, "NEXT");
    this.backButton = new Button(230, 395, 140, 40, "BACK");
  }

  display() {
    this.background.display();
    this.heading.display();
    this.subtitle.display();
    this.stars.display();
    this.description.display();
    this.backButton.display();
    this.nextButton.display();
  }
}

class GifPage {
  constructor(gif, title) {
    this.gif = gif;
    this.title = new TextObject(title, 400, 100, 25, color(210, 90, 145));
    this.picture = new GifObject(gif, 200, 130, 400, 250);
    this.prevButton = new Button(230, 420, 140, 40, "PREVIOUS");
    this.nextButton = new Button(430, 420, 140, 40, "NEXT");
    this.backButton = new Button(330, 420, 140, 40, "HOME");
  }
  display() {
    fill(255);
    stroke(225, 120, 165);
    strokeWeight(2);
    rect(120, 40, 560, 440, 7);
    this.title.display();
    this.picture.display();
    this.prevButton.display();
    this.nextButton.display();
  }
}

class GifObject {
  constructor(gif, x, y, w, h) {
    this.gif = gif;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  display() {
    image(this.gif, this.x, this.y, this.w, this.h);
  }
}

class Decoration {
  constructor(x, y, w, h, c) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.c = c;
  }
  display() {
    fill(this.c);
    stroke(225, 120, 165);
    strokeWeight(2);
    rect(this.x, this.y, this.w, this.h, 7);
  }
}

class TextObject {
  constructor(words, x, y, size, c) {
    this.words = words;
    this.x = x;
    this.y = y;
    this.size = size;
    this.c = c;
  }

  display() {
    noStroke();
    fill(this.c);
    textAlign(CENTER);
    textSize(this.size);
    text(this.words, this.x, this.y);
  }
}

class Button {
  constructor(x, y, w, h, words) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.words = words;
  }

  display() {
    fill(245, 130, 180);
    stroke(220, 90, 150);
    strokeWeight(2);
    rect(this.x, this.y, this.w, this.h, 10);
    noStroke();
    fill(255);
    textAlign(CENTER);
    textSize(16);
    text(this.words, this.x + this.w / 2, this.y + this.h / 2 + 5);
  }

  clicked(mx, my) {
    return (
      mx > this.x && mx < this.x + this.w && my > this.y && my < this.y + this.h
    );
  }
}

class Sparkle {
  constructor() {
    this.x = random(width);
    this.y = random(-500, 0);
    this.speed = random(1, 3);
    this.size = random(10, 25);
  }
  move() {
    this.y += this.speed;
    if (this.y > height) {
      this.y = random(-100, 0);
      this.x = random(width);
    }
  }
  display() {
    noStroke();
    fill(255, 150, 200);
    textAlign(CENTER);
    textSize(this.size);
    text("✧", this.x, this.y);
  }
}

class Cursor {
  display() {
    noCursor();
    textSize(25);
    textAlign(CENTER);
    text("💎", mouseX, mouseY);
  }
}
//Add more characters across the screen as well as artwork after the file is clicked
//Censorship lines against losers in history
//cursor being na object
//web aesthetic, trasnparent word bubbles
