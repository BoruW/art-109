// Tut 12: a transparent p5 canvas behind the portfolio.
let canvas;

function setup() {
    canvas = createCanvas(windowWidth, windowHeight);
    canvas.id('p5-background');
    canvas.position(0, 0, 'fixed');
    canvas.style('z-index', '-1');
    canvas.style('pointer-events', 'none');
    canvas.attribute('aria-hidden', 'true');
    noStroke();
    noLoop(); // Draw only when the pointer moves, with no flashing at rest.
}

function mouseMoved() {
    drawThing(mouseX, mouseY);
    drawThing(mouseX - 50, mouseY + 75);
}

// Customization: soft pastel leaves echo the Wish Willow sculpture.
// Parameters let us reuse the same drawing at two different positions.
function drawThing(_x, _y) {
    fill(random(200, 255), random(200, 255), random(200, 255), 75);
    push();
    translate(_x, _y);
    rotate(PI / 4);
    ellipse(0, 0, 12, 30);
    pop();
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    // Resizing clears the trails; transparency keeps the CSS green visible.
}
