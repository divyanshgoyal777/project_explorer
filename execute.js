const { execSync } = require("child_process");
const path = require("path");

const paths = {
  lerp: "../../raylib/lerp",
  raylib_camera: "../../raylib/raylib_camera",
  randomWalks: "../protexgen/randomness/randomVSpseudorandom/randomWalks",
};

const execute = (projectPath) => {
  execSync("node main.js", {
    cwd: path.resolve(__dirname, projectPath),
    stdio: "inherit",
  });
};

const executeProject = (name) => {
  const projectPath = paths[name] ?? `../${name}`;

  execute(projectPath);
};

module.exports = { executeProject };
