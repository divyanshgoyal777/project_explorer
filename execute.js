const { execSync } = require("child_process");
const path = require("path");

const execute = (projectPath) => {
  execSync("node main.js", {
    cwd: path.resolve(__dirname, projectPath),
    stdio: "inherit",
  });
};

const executeProject = (name) => {
  if (name === "lerp" || name === "raylib_camera") {
    execute(`../../raylib/${name}`);
  } else if (name === "randomWalks") {
    execute("../protexgen/randomness/randomVSpseudorandom/randomWalks");
  } else {
    execute(`../${name}`);
  }
};

module.exports = { executeProject };
