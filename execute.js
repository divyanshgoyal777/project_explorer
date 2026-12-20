const { execSync } = require("child_process");

const executeProject = (name) => {
  if (name === "lerp" || name === "raylib_camera") {
    execSync(`cd ../../raylib/${name} && node main.js`, {
      stdio: "inherit",
    });
  } else {
    execSync(`cd ../${name} && node main.js`, {
      stdio: "inherit",
    });
  }
};

module.exports = { executeProject };
