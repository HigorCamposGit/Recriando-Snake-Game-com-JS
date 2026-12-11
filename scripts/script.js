const canvas = document.getElementById("snake");
const context = canvas.getContext("2d");
const box = 32;
const gridSize = 16;

const VELOCIDADE_INICIAL = 160; // ms por passo (mais calmo no início)
const VELOCIDADE_MINIMA = 65;   // limite máximo de velocidade
const PASSO_ACELERACAO = 3;     // quantos ms reduz a cada comida
const TECLAS_SETA = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"];

let velocidadeAtual = VELOCIDADE_INICIAL;
let loopTimer = null;
let podeMudarDirecao = true;

let snake = [
    { x: 8 * box, y: 8 * box }
];

let direction = "right";

function gerarPosicaoComida() {
    let novaPosicao;

    do {
        novaPosicao = {
            x: Math.floor(Math.random() * gridSize) * box,
            y: Math.floor(Math.random() * gridSize) * box
        };
    } while (snake.some((segmento) => segmento.x === novaPosicao.x && segmento.y === novaPosicao.y));

    return novaPosicao;
}

let food = gerarPosicaoComida();

function createBG() {
    context.fillStyle = "#1e242d";
    context.fillRect(0, 0, canvas.width, canvas.height);
}

function desenharBolinha(x, y, cor, raioOffset = 2) {
    const raio = box / 2 - raioOffset;
    const centroX = x + box / 2;
    const centroY = y + box / 2;

    context.beginPath();
    context.arc(centroX, centroY, raio, 0, Math.PI * 2);
    context.fillStyle = cor;
    context.fill();
    context.closePath();
}

function createSnake() {
    for (let i = 0; i < snake.length; i++) {
        const ehCabeca = i === 0;
        const corSegmento = ehCabeca ? "#34d399" : "#10b981";
        const ajusteRaio = ehCabeca ? 1.5 : 2.5;
        desenharBolinha(snake[i].x, snake[i].y, corSegmento, ajusteRaio);
    }
}

function createFood() {
    desenharBolinha(food.x, food.y, "#f97316", 3);
}

document.addEventListener("keydown", update);

function update(event) {
    if (TECLAS_SETA.includes(event.key)) {
        event.preventDefault();
    }

    if (!podeMudarDirecao) return;

    const key = event.key;

    if ((key === "ArrowLeft" || event.keyCode === 37) && direction !== "right") {
        direction = "left";
        podeMudarDirecao = false;
    } else if ((key === "ArrowUp" || event.keyCode === 38) && direction !== "down") {
        direction = "up";
        podeMudarDirecao = false;
    } else if ((key === "ArrowRight" || event.keyCode === 39) && direction !== "left") {
        direction = "right";
        podeMudarDirecao = false;
    } else if ((key === "ArrowDown" || event.keyCode === 40) && direction !== "up") {
        direction = "down";
        podeMudarDirecao = false;
    }
}

function startGame() {
    podeMudarDirecao = true;

    if (snake[0].x >= gridSize * box && direction === "right") snake[0].x = 0;
    if (snake[0].x < 0 && direction === "left") snake[0].x = (gridSize - 1) * box;
    if (snake[0].y >= gridSize * box && direction === "down") snake[0].y = 0;
    if (snake[0].y < 0 && direction === "up") snake[0].y = (gridSize - 1) * box;

    for (let i = 1; i < snake.length; i++) {
        if (snake[0].x === snake[i].x && snake[0].y === snake[i].y) {
            clearTimeout(loopTimer);
            alert("Game Over :(");
            return;
        }
    }

    createBG();
    createFood();
    createSnake();

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (direction === "right") snakeX += box;
    if (direction === "left") snakeX -= box;
    if (direction === "up") snakeY -= box;
    if (direction === "down") snakeY += box;

    if (snakeX !== food.x || snakeY !== food.y) {
        snake.pop();
    } else {
        food = gerarPosicaoComida();
        velocidadeAtual = Math.max(VELOCIDADE_MINIMA, velocidadeAtual - PASSO_ACELERACAO);
    }

    const newHead = {
        x: snakeX,
        y: snakeY
    };

    snake.unshift(newHead);
    loopTimer = setTimeout(startGame, velocidadeAtual);
}

loopTimer = setTimeout(startGame, velocidadeAtual);