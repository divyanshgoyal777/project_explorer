const projects = [
  { name: "bubble_sort_visualizer", logo: "img", key: "A" },
  { name: "number_guessing_game", logo: "img", key: "B" },
  { name: "conway_game_of_life", logo: "img", key: "C" },
  { name: "othello", logo: "img", key: "D" },
  { name: "cryptography", logo: "img", key: "E" },
  { name: "digital_detective-mystery_analyzer", logo: "img", key: "F" },
  { name: "raylib_diwali", logo: "img", key: "G" },
  { name: "flood_fill", logo: "img", key: "H" },
  { name: "sieve_of_eratosthenes", logo: "img", key: "I" },
  { name: "l_system", logo: "img", key: "J" },
  { name: "whack_a_mole", logo: "img", key: "K" },
  { name: "lerp", logo: "img", key: "L" },
  { name: "matterlab", logo: "img", key: "M" },
  { name: "time_machine", logo: "img", key: "N" },
  { name: "voronoi_diagram", logo: "img", key: "O" },
  { name: "raylib_camera", logo: "img", key: "P" },
  { name: "randomWalks", logo: "img", key: "Q" },
  { name: "mandelbrot", logo: "img", key: "R" },
];

const screen = {
  width: 1400,
  height: 1000,
  title: "Projects Explorer",
  fps: 60,
};

const createGrid = (total, screen) => {
  const padding = 50;
  const gap = 20;
  const cols = Math.ceil(Math.sqrt(total));
  const rows = Math.ceil(total / cols);

  return {
    padding,
    gap,
    cols,
    rows,
    cellWidth: (screen.width - padding * 2 - gap * (cols - 1)) / cols,
    cellHeight: (screen.height - padding * 2 - gap * (rows - 1)) / rows,
  };
};

const grid = createGrid(projects.length, screen);

const colors = {
  background: { r: 17, g: 24, b: 39, a: 255 },
  card: { r: 31, g: 41, b: 59, a: 255 },
  border: { r: 55, g: 65, b: 81, a: 255 },
  key: { r: 37, g: 99, b: 235, a: 255 },
};

module.exports = { projects, screen, grid, colors };
