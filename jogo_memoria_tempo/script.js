// --- Variáveis de Configuração ---

const cardIcons = [
    '⭐', '✨', '⚡', '🤖', '👾', '🚀', '💡', '🔥'
];

const totalPairs = cardIcons.length;
const totalCards = totalPairs * 2;
const GAME_TIME_LIMIT = 60; // Limite de 60 segundos
const PREVIEW_TIME = 5;     // Pré-visualização de 5 segundos

// --- Variáveis de Estado do Jogo (e Elementos do DOM) ---
let cardsArray = [];          
let hasFlippedCard = false;   
let lockBoard = false;        
let firstCard = null;         
let secondCard = null;        
let pairsFound = 0;           
let attempts = 0;             
let timeLeft = GAME_TIME_LIMIT; 
let timerInterval;              
let countdownTimerInterval;     

const gameBoard = document.getElementById('game-board');
const placarPares = document.getElementById('placar-pares');
const placarTentativas = document.getElementById('placar-tentativas');
const placarTempo = document.getElementById('placar-tempo');
const startOverlay = document.getElementById('start-overlay'); 
const overlay = document.getElementById('resultado-overlay');
const resultadoTitulo = document.getElementById('resultado-titulo');
const resultadoMensagem = document.getElementById('resultado-mensagem');


// --- Funções Auxiliares ---

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

/**
 * Inicia o contador regressivo do jogo (60 segundos).
 */
function startCountdown() {
    clearInterval(timerInterval);
    timeLeft = GAME_TIME_LIMIT;
    placarTempo.classList.remove('countdown-timer', 'danger-timer');
    placarTempo.classList.add('flash-text'); 

    timerInterval = setInterval(() => {
        timeLeft--;
        
        const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
        const seconds = String(timeLeft % 60).padStart(2, '0');
        placarTempo.textContent = `${minutes}:${seconds}`;

        // Alerta visual de 10 segundos restantes
        if (timeLeft <= 10) {
            placarTempo.classList.add('danger-timer');
            placarTempo.classList.remove('flash-text');
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame(false); 
        }
    }, 1000);
}


// --- Funções Principais do Jogo ---

function createBoard() {
    gameBoard.innerHTML = '';
    cardsArray = [...cardIcons, ...cardIcons];
    shuffleArray(cardsArray);

    cardsArray.forEach((icon, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.icon = icon; 
        
        const frontFace = document.createElement('div');
        frontFace.classList.add('front-face');
        frontFace.textContent = icon; 
        
        const backFace = document.createElement('div');
        backFace.classList.add('back-face');
        
        card.appendChild(frontFace);
        card.appendChild(backFace);
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

/**
 * Gerencia a pré-visualização de 5 segundos.
 */
function previewCards() {
    lockBoard = true; 
    const allCards = document.querySelectorAll('.memory-card');

    // 1. Vira todas as cartas (FIX: O CSS agora garante que isso revele o ícone)
    allCards.forEach(card => card.classList.add('flip'));
    
    // 2. Inicializa o contador visual de 5 segundos
    let countdown = PREVIEW_TIME;
    placarTempo.classList.remove('flash-text', 'danger-timer'); 
    placarTempo.classList.add('countdown-timer');
    placarTempo.textContent = `00:0${countdown}`;
    
    // Intervalo para o contador regressivo
    countdownTimerInterval = setInterval(() => {
        countdown--;
        placarTempo.textContent = `00:0${countdown}`;

        if (countdown <= 0) {
            clearInterval(countdownTimerInterval);
            
            // 3. Desvira as cartas (FIX: O CSS agora garante que isso esconda o ícone)
            allCards.forEach(card => card.classList.remove('flip'));
            
            // 4. Inicia o jogo principal (60s countdown)
            lockBoard = false;
            startCountdown(); 
        }
    }, 1000); 
}


function flipCard() {
    if (lockBoard) return; 
    if (this === firstCard) return; 

    // FIX: O CSS agora garante que isso revele o ícone
    this.classList.add('flip');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    attempts++;
    placarTentativas.textContent = attempts;
    
    checkForMatch();
}

function checkForMatch() {
    const isMatch = firstCard.dataset.icon === secondCard.dataset.icon;

    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    pairsFound++;
    placarPares.textContent = pairsFound;
    
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    
    resetBoard();

    if (pairsFound === totalPairs) {
        endGame(true); // Vitória!
    }
}

function unflipCards() {
    lockBoard = true; 

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');

        resetBoard();
    }, 1200);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

/**
 * Mostra o overlay de fim de jogo (Vitória ou Derrota).
 */
function endGame(isVictory) {
    clearInterval(timerInterval);
    clearInterval(countdownTimerInterval);
    
    placarTempo.classList.remove('danger-timer', 'flash-text', 'countdown-timer'); 

    if (isVictory) {
        resultadoTitulo.textContent = 'VITÓRIA! DESAFIO CONCLUÍDO!';
        resultadoTitulo.style.color = '#00FFEE';
        resultadoMensagem.innerHTML = `
            Você encontrou os ${totalPairs} pares!<br>
            Tempo Restante: **${placarTempo.textContent}**<br>
            Tentativas: ${attempts}
        `;
    } else {
        // Derrota (Tempo esgotado)
        resultadoTitulo.textContent = 'TEMPO ESGOTADO!';
        resultadoTitulo.style.color = '#FF00FF'; 
        resultadoMensagem.innerHTML = `
            O tempo de ${GAME_TIME_LIMIT} segundos se esgotou. Tente ser mais rápido na próxima rodada!
        `;
    }

    overlay.style.display = 'flex';
}


// --- Inicialização ---

function iniciarJogo() {
    clearInterval(timerInterval);
    clearInterval(countdownTimerInterval); 
    
    startOverlay.style.display = 'none';
    
    pairsFound = 0;
    attempts = 0;
    placarPares.textContent = 0;
    placarTentativas.textContent = 0;
    
    resetBoard();
    overlay.style.display = 'none';

    createBoard();
    previewCards(); 
}

function reiniciarJogo() {
    iniciarJogo();
}


document.addEventListener('DOMContentLoaded', () => {
    createBoard(); 
    placarTempo.textContent = '01:00'; 
});