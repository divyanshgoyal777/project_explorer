const { execSync } = require("child_process");

const executeProject = (name) => {
    execSync(`cd ../${name} && node main.js`, {
        stdio: "inherit"
    });
};

module.exports = { executeProject };