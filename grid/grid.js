const r = require("raylib");
const { grid, projects, colors } = require("../constants");
const { getGridPosition } = require("./gridUtils");

const getGridRectangle = (position) => ({
  ...position,
  width: grid.cellWidth,
  height: grid.cellHeight,
});

const drawGridCell = (index) => {
  const position = getGridPosition(index);
  const rectangle = getGridRectangle(position);

  r.DrawRectangleRounded(rectangle, 0.12, 8, colors.card);
  r.DrawRectangleLinesEx(rectangle, 2, colors.border);
};

const drawGrid = () => {
  projects.forEach((_, index) => drawGridCell(index));
};

module.exports = { drawGrid };
