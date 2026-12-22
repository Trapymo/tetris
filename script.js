// script.js
const canvas = document.getElementById('tetrisCanvas');
const ctx = canvas.getContext('2d');

const grid = Array(20).fill().map(() => Array(10).fill(0));
const colors = ['#000', '#F00', '#0F0', '#00F', '#FF0', '#0FF', '#F0F'];

const Tetrominoes = {
  I: [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
  ],
  J: [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0]
  ],
  L: [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0]
  ],
  O: [
    [1, 1],
    [1, 1]
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0]
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0]
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0]
  ]
};

let currentTetromino = null;
let currentX = 0;
let currentY = 0;
let currentRotation = 0;

function newTetromino() {
  const tetrominoes = Object.values(Tetrominoes);
  const randomIndex = Math.floor(Math.random() * tetrominoes.length);
  currentTetromino = tetrominoes[randomIndex];
  currentX = 3;
  currentY = 0;
  currentRotation = 0;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid();
  drawTetromino();
}

function drawGrid() {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x]) {
        ctx.fillStyle = colors[grid[y][x]];
        ctx.fillRect(x * 30, y * 30, 30, 30);
      }
    }
  }
}

function drawTetromino() {
  ctx.fillStyle = colors[4];
  currentTetromino.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value) {
        ctx.fillRect((currentX + x) * 30, (currentY + y) * 30, 30, 30);
      }
    });
  });
}

function merge() {
  currentTetromino.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value) {
        grid[currentY + y][currentX + x] = 4;
      }
    });
  });
}

function clearLines() {
  for (let y = grid.length - 1; y >= 0; y--) {
    if (grid[y].every(value => value !== 0)) {
      grid.splice(y, 1);
      grid.unshift(Array(10).fill(0));
    }
  }
}

function checkCollision(dx, dy) {
  for (let y = 0; y < currentTetromino.length; y++) {
    for (let x = 0; x < currentTetromino[y].length; x++) {
      if (currentTetromino[y][x] !== 0) {
        const newX = currentX + x + dx;
        const newY = currentY + y + dy;
        if (newX < 0 || newX >= 10 || newY >= 20 || (newY >= 0 && grid[newY][newX] !== 0)) {
          return true;
        }
      }
    }
  }
  return false;
}

function rotate() {
  const newTetromino = currentTetromino.map((row, i) => row.map((val, j) =>
currentTetromino[j][currentTetromino.length - 1 - i]));
  if (!checkCollision(0, 0, newTetromino)) {
    currentTetromino = newTetromino;
    currentRotation = (currentRotation + 1) % currentTetromino.length;
  }
}

document.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') {
    if (!checkCollision(-1, 0)) {
      currentX--;
    }
  } else if (event.key === 'ArrowRight') {
    if (!checkCollision(1, 0)) {
      currentX++;
    }
  } else if (event.key === 'ArrowDown') {
    if (!checkCollision(0, 1)) {
      currentY++;
    } else {
      merge();
      clearLines();
      newTetromino();
      if (checkCollision(0, 0)) {
        alert('Game Over');
        grid = Array(20).fill().map(() => Array(10).fill(0));
      }
    }
  } else if (event.key === 'ArrowUp') {
    rotate();
  }
});

newTetromino();
draw();
setInterval(draw, 500)