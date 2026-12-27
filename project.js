const r = require("raylib");
const { colors, projects } = require("./constants");
const grid = require("./grid");

const createProject = () => {
  const getTexture = (project) => {
    if (!project.texture) {
      project.texture = r.LoadTexture(`./assets/img/${project.name}.png`);
    }

    return project.texture;
  };

  const getImageBounds = (texture, position) => {
    const imageSize = Math.min(grid.cellWidth * 0.7, grid.cellHeight * 0.7);
    const scale = Math.min(
      imageSize / texture.width,
      imageSize / texture.height,
    );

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

  const drawImage = (texture, bounds) => {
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

  const drawTitle = (name, position, imageSize) => {
    const fontSize = 16;
    const titleWidth = r.MeasureText(name, fontSize);

    r.DrawText(
      name,
      position.x + (grid.cellWidth - titleWidth) / 2,
      position.y + (grid.cellHeight - imageSize) / 2 + imageSize + 10,
      fontSize,
      r.WHITE,
    );
  };

  const drawKey = (key, position) => {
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

    r.DrawText(key, position.x + 19, position.y + 16, 18, r.WHITE);
  };

  const draw = (project, index) => {
    const position = grid.getPosition(index);
    const texture = getTexture(project);
    const bounds = getImageBounds(texture, position);

    drawImage(texture, bounds);
    drawTitle(project.name, position, bounds.imageSize);
    drawKey(project.key, position);
  };

  const drawAll = () => {
    projects.forEach(draw);
  };

  const cleanup = () => {
    projects.forEach((project) => {
      if (!project.texture) return;

      r.UnloadTexture(project.texture);
      project.texture = null;
    });
  };

  return {
    draw: drawAll,
    cleanup,
  };
};

module.exports = createProject();
