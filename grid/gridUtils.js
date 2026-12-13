const { grid } = require("../constants");

const getGridPosition = (index) => {
  const row = Math.floor(index / grid.cols);
  const col = index % grid.cols;

  return {
    x: grid.padding + col * (grid.cellWidth + grid.gap),
    y: grid.padding + row * (grid.cellHeight + grid.gap),
  };
};

module.exports = { getGridPosition };
