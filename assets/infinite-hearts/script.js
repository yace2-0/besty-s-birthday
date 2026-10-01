var canvas;
var stage;
var container;
var captureContainers;
var captureIndex;

function drawFivePointStar(graphics, outerRadius, innerRadius) {
  var points = 5;
  for (var point = 0; point < points * 2; point++) {
    var angle = -Math.PI / 2 + point * Math.PI / points;
    var radius = point % 2 === 0 ? outerRadius : innerRadius;
    var x = Math.cos(angle) * radius;
    var y = Math.sin(angle) * radius;
    if (point === 0) graphics.moveTo(x, y);
    else graphics.lineTo(x, y);
  }
  graphics.closePath();
}

function init() {
  // create a new stage and point it at our canvas:
  canvas = document.getElementById("infiniteHeartsCanvas");
  stage = new createjs.Stage(canvas);
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  var w = canvas.width;
  var h = canvas.height;

  container = new createjs.Container();
  stage.addChild(container);

  captureContainers = [];
  captureIndex = 0;

  // create a large number of slightly complex vector shapes, and give them random positions and velocities:
		for (var i = 0; i < 100; i++) {
        var star = new createjs.Shape();
        var bluePalette = ['#d9ecff', '#9fc8ff', '#6ea6ff', '#4d82e8', '#c2dcff'];
        var outerRadius = 16;
        var innerRadius = outerRadius * 0.42;
        star.graphics.beginFill(bluePalette[i % bluePalette.length]);
        drawFivePointStar(star.graphics, outerRadius, innerRadius);
        star.y = -100;

        container.addChild(star);
		}

  for (i = 0; i < 100; i++) {
    var captureContainer = new createjs.Container();
    captureContainer.cache(0, 0, w, h);
    captureContainers.push(captureContainer);
  }

  // start the tick and point it at the window so we can do some work before updating the stage:
  createjs.Ticker.timingMode = createjs.Ticker.RAF;
  createjs.Ticker.on("tick", tick);
}

function tick(event) {
  var w = canvas.width;
  var h = canvas.height;
  var l = container.numChildren;

  captureIndex = (captureIndex + 1) % captureContainers.length;
  stage.removeChildAt(0);
  var captureContainer = captureContainers[captureIndex];
  stage.addChildAt(captureContainer, 0);
  captureContainer.addChild(container);

  // iterate through all the children and move them according to their velocity:
		for (var i = 0; i < l; i++) {
        var star = container.getChildAt(i);
        if (star.y < -50) {
          star._x = Math.random() * w;
          star.y = h * (1 + Math.random()) + 50;
          star.perX = (1 + Math.random() * 2) * h;
          star.offX = Math.random() * h;
          star.ampX = star.perX * 0.1 * (0.15 + Math.random());
          star.velY = -Math.random() * 2 - 1;
          star.scale = Math.random() * 2 + 1;
          star._rotation = Math.random() * 40 - 20;
          star.alpha = Math.random() * 0.75 + 0.05;
          star.compositeOperation = Math.random() < 0.33 ? "lighter" : "source-over";
			}
        var int = (star.offX + star.y) / star.perX * Math.PI * 2;
        star.y += star.velY * star.scaleX / 2;
        star.x = star._x + Math.cos(int) * star.ampX;
        star.rotation = star._rotation + Math.sin(int) * 30;
		}

  captureContainer.updateCache("source-over");

  // draw the updates to stage:
  stage.update(event);
}

init();