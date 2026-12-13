const r = require("raylib");
const { executeProject } = require("../execute");

const handleKeyboardInput = (projects) => {
  const key = r.GetKeyPressed();

  if (key < r.KEY_A || key > r.KEY_M) return;

  const pressedKey = String.fromCharCode(key).toUpperCase();
  const project = projects.find(({ key }) => key === pressedKey);

  if (project) executeProject(project.name);
};

module.exports = { handleKeyboardInput };
