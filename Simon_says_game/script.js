// --- Variáveis de Estado do Jogo ---

const colors = ['green', 'red', 'yellow', 'blue'];
let gameSequence = [];      
let playerSequence = [];    
let round = 0;
let speed = 600;            
let canClick = false;       
let sequenceIndex = 0;      

// --- Elementos do DOM ---

const simonButtons = document.querySelectorAll('.simon-button');
const startButton = document.getElementById('start-button');
const roundDisplay = document.getElementById('round-display');
// const messageDisplay foi removido
const overlay = document.getElementById('resultado-overlay');
const resultadoTitulo = document.getElementById('resultado-titulo');
const resultadoMensagem = document.getElementById('resultado-mensagem');


// --- Funções de Controle de Luz e Som (Visual) ---

function lightUp(color) {
    const button = document.getElementById(color);
    button.classList.add('lit');
    setTimeout(() => {
        button.classList.remove('lit');
    }, speed / 2); 
}

function flashAll() {
    simonButtons.forEach(button => button.classList.add('lit'));
    setTimeout(() => {
        simonButtons.forEach(button => button.classList.remove('lit'));
    }, 500);
}


// --- Funções da Sequência ---
function addToSequence() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    gameSequence.push(randomColor);
    round++;
    roundDisplay.textContent = round;
    
    if (round % 4 === 0 && speed > 200) {
        speed -= 100;
        // messageDisplay.textContent = `Aceleração! Nova velocidade: ${speed}ms`;
    } else {
        // messageDisplay.textContent = 'Observe a sequência...';
    }
    
    playerSequence = [];
    sequenceIndex = 0;
}

/**
 * Reproduz a sequência atual do jogo.
 */
function playSequence() {
    canClick = false;
    let i = 0;
    
    const sequenceInterval = setInterval(() => {
        lightUp(gameSequence[i]);
        i++;
        
        if (i >= gameSequence.length) {
            clearInterval(sequenceInterval);
            canClick = true;
            // messageDisplay.textContent = 'Sua vez!';
        }
    }, speed);
}


// --- Funções de Entrada do Jogador ---

function handlePlayerClick(event) {
    if (!canClick) return;

    const clickedColor = event.target.dataset.color;
    
    lightUp(clickedColor);

    playerSequence.push(clickedColor);

    if (clickedColor !== gameSequence[sequenceIndex]) {
        endGame();
        return;
    }

    sequenceIndex++;

    if (sequenceIndex === gameSequence.length) {
        canClick = false;
        // messageDisplay.textContent = 'Correto! Próxima rodada...';
        
        setTimeout(nextRound, 1000); 
    }
}


// --- Funções de Controle do Jogo ---
function nextRound() {
    addToSequence();
    playSequence();
}

function startGame() {
    startButton.style.display = 'none';
    // messageDisplay.textContent = 'Aguarde...';
    roundDisplay.textContent = '0';
    
    gameSequence = [];
    playerSequence = [];
    round = 0;
    speed = 600; 
    canClick = false;
    sequenceIndex = 0;
    overlay.style.display = 'none';
    
    setTimeout(nextRound, 1000);
}

function endGame() {
    canClick = false;
    flashAll();
    
    resultadoTitulo.textContent = 'GAME OVER';
    resultadoMensagem.innerHTML = `Você alcançou a **Rodada ${round}**!
        <br>Sua pontuação final é: **${round - 1}**.`;
    
    setTimeout(() => {
        overlay.style.display = 'flex';
        startButton.style.display = 'block';
    }, 600);
}

function resetGame() {
    overlay.style.display = 'none';
    startButton.style.display = 'block';
    roundDisplay.textContent = '0';
    // messageDisplay.textContent = 'Aperte START para começar!';
}


// --- Event Listeners ---
startButton.addEventListener('click', startGame);

simonButtons.forEach(button => {
    button.addEventListener('click', handlePlayerClick);
});

document.addEventListener('DOMContentLoaded', () => {
    resetGame();
});