const r = require("raylib");
const { projects, screen, colors } = require("./constants");
const grid = require("./grid");
const project = require("./project");
const input = require("./input");

const initialize = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const update = () => {
  input.handleKeyboardInput(projects);
  input.handleMouseInput(projects);
};

const draw = () => {
  r.BeginDrawing();
  r.ClearBackground(colors.background);

  grid.draw();
  project.draw();

  r.EndDrawing();
};

const loop = () => {
  while (!r.WindowShouldClose()) {
    update();
    draw();
  }
};

const cleanup = () => {
  project.cleanup();
  r.CloseWindow();
};

const main = () => {
  initialize();
  loop();
  cleanup();
};

main();
