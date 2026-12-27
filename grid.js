const r = require("raylib");
const { projects, screen, colors } = require("./constants");

const createGrid = (total, screen) => {
  const padding = 50;
  const gap = 20;
  const cols = Math.ceil(Math.sqrt(total));
  const rows = Math.ceil(total / cols);

  const cellWidth = (screen.width - padding * 2 - gap * (cols - 1)) / cols;
  const cellHeight = (screen.height - padding * 2 - gap * (rows - 1)) / rows;

  const getPosition = (index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;

    return {
      x: padding + col * (cellWidth + gap),
      y: padding + row * (cellHeight + gap),
    };
  };

  const drawCell = (index) => {
    const position = getPosition(index);

    const rectangle = {
      ...position,
      width: cellWidth,
      height: cellHeight,
    };

    r.DrawRectangleRounded(rectangle, 0.12, 8, colors.card);
    r.DrawRectangleLinesEx(rectangle, 2, colors.border);
  };

  const draw = () => {
    projects.forEach((_, index) => drawCell(index));
  };

  return {
    padding,
    gap,
    cols,
    rows,
    cellWidth,
    cellHeight,
    draw,
    getPosition,
  };
};

module.exports = createGrid(projects.length, screen);
