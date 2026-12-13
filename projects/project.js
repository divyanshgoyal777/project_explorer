const r = require("raylib");
const { grid, projects, colors } = require("../constants");
const { getGridPosition } = require("../grid/gridUtils");

const getProjectTexture = (project) => {
  if (!project.texture) {
    project.texture = r.LoadTexture(`./assets/img/${project.name}.png`);
  }

  return project.texture;
};

const getImageBounds = (texture, position) => {
  const imageSize = Math.min(grid.cellWidth * 0.7, grid.cellHeight * 0.7);

  const scale = Math.min(imageSize / texture.width, imageSize / texture.height);

  const width = texture.width * scale;
  const height = texture.height * scale;

  return {
    x: position.x + (grid.cellWidth - width) / 2,
    y: position.y + (grid.cellHeight - height) / 2,
    width,
    height,
    imageSize,
  };
};

const drawProjectImage = (texture, bounds) => {
  r.DrawTexturePro(
    texture,
    { x: 0, y: 0, width: texture.width, height: texture.height },
    {
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: bounds.height,
    },
    { x: 0, y: 0 },
    0,
    r.WHITE,
  );
};

const drawProjectTitle = (name, position, imageSize) => {
  const fontSize = 16;
  const titleWidth = r.MeasureText(name, fontSize);

  r.DrawText(
    name,
    position.x + (grid.cellWidth - titleWidth) / 2,
    position.y + (grid.cellHeight - imageSize) / 2 + imageSize + 10,
    fontSize,
    colors.white,
  );
};

const drawProjectKey = (key, position) => {
  r.DrawRectangleRounded(
    {
      x: position.x + 10,
      y: position.y + 10,
      width: 30,
      height: 30,
    },
    0.2,
    6,
    colors.key,
  );

  r.DrawText(key, position.x + 19, position.y + 16, 18, colors.white);
};

const drawProject = (project, index) => {
  const position = getGridPosition(index);
  const texture = getProjectTexture(project);
  const bounds = getImageBounds(texture, position);

  drawProjectImage(texture, bounds);
  drawProjectTitle(project.name, position, bounds.imageSize);
  drawProjectKey(project.key, position);
};

const drawProjects = () => {
  projects.forEach(drawProject);
};

module.exports = { drawProjects };
