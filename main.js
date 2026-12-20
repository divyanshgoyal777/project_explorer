const r = require("raylib");
const { projects, screen, colors } = require("./constants");
const { drawGrid } = require("./grid/grid");
const { drawProjects } = require("./projects/project");
const { handleKeyboardInput, handleMouseInput } = require("./input/input");

const initialize = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const update = () => {
  handleKeyboardInput(projects);
  handleMouseInput(projects);
};

const draw = () => {
  r.BeginDrawing();
  r.ClearBackground(colors.background);

  drawGrid();
  drawProjects(projects);

  r.EndDrawing();
};

const loop = () => {
  while (!r.WindowShouldClose()) {
    update();
    draw();
  }
};

const cleanup = () => {
  projects.forEach((project) => {
    if (!project.texture) return;

    r.UnloadTexture(project.texture);
    project.texture = null;
  });

  r.CloseWindow();
};

const main = () => {
  initialize();
  loop();
  cleanup();
};

main();
