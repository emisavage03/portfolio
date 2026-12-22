let quarter, headshot;

async function setup() {
    quarter = windowWidth / 4;
    createCanvas(quarter, quarter);
    imageMode(CENTER);
    headshot = await loadImage("assets/headshotPortfolio.png");
    headshot.resize(100, 0)
    describe("A 400 by 400 pixel gray canvas.");
}

function draw() {

    background(255);
    let rightBound = width - headshot.width / 2;
    let leftBound = 0 + headshot.width / 2;
    let topBound = 0 + headshot.height / 2;
    let bottomBound = height - headshot.height / 2;

    if (mouseX > leftBound && mouseX < rightBound && mouseY < bottomBound && mouseY > topBound) {
        image(headshot, mouseX, mouseY)
    }
}

function windowResized() {
    quarter = windowWidth / 4;
    resizeCanvas(quarter, quarter);
}