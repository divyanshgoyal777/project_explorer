const r = require("raylib");
const { projects } = require("./constants");
const { executeProject } = require("./execute");
const grid = require("./grid");

const createInput = () => {
  const handleKeyboardInput = () => {
    const key = r.GetKeyPressed();

    if (key < r.KEY_A || key > r.KEY_R) return;

    const pressedKey = String.fromCharCode(key).toUpperCase();
    const project = projects.find(({ key }) => key === pressedKey);

    if (project) executeProject(project.name);
  };

  const handleMouseInput = () => {
    const mouse = r.GetMousePosition();
    let hovered = false;

    for (let i = 0; i < projects.length; i++) {
      const position = grid.getPosition(i);

      const isInside =
        mouse.x >= position.x &&
        mouse.x <= position.x + grid.cellWidth &&
        mouse.y >= position.y &&
        mouse.y <= position.y + grid.cellHeight;

      if (!isInside) continue;

      hovered = true;

      if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        executeProject(projects[i].name);
      }

      break;
    }

    r.SetMouseCursor(
      hovered ? r.MOUSE_CURSOR_POINTING_HAND : r.MOUSE_CURSOR_DEFAULT,
    );
  };

  return {
    handleKeyboardInput,
    handleMouseInput,
  };
};

module.exports = createInput();
