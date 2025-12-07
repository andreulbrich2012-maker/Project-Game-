// --- Variáveis de Configuração ---

const cardIcons = [
    '⭐', '✨', '⚡', '🤖', '👾', '🚀', '💡', '🔥'
];

const totalPairs = cardIcons.length;
const totalCards = totalPairs * 2;

// --- Variáveis de Estado do Jogo ---

let cardsArray = [];          
let hasFlippedCard = false;   
let lockBoard = false;        
let firstCard = null;         
let secondCard = null;        
let pairsFound = 0;           
let attempts = 0;             
let timer = 0;                
let timerInterval;            
let countdownTimerInterval; // Intervalo para o countdown de 10s

// --- Elementos do DOM ---
const gameBoard = document.getElementById('game-board');
const placarPares = document.getElementById('placar-pares');
const placarTentativas = document.getElementById('placar-tentativas');
const placarTempo = document.getElementById('placar-tempo');
const startOverlay = document.getElementById('start-overlay'); 
const overlay = document.getElementById('resultado-overlay');
const resultadoTitulo = document.getElementById('resultado-titulo');
const resultadoMensagem = document.getElementById('resultado-mensagem');


// --- Funções Auxiliares ---

/**
 * Função para embaralhar um array (Algoritmo Fisher-Yates).
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

/**
 * Inicia ou atualiza o contador de tempo (contagem progressiva do jogo).
 */
function startTimer() {
    clearInterval(timerInterval);
    timer = 0;
    // O placarTempo já teve a classe 'countdown-timer' removida em previewCards()
    placarTempo.textContent = '00:00'; 

    timerInterval = setInterval(() => {
        timer++;
        const minutes = String(Math.floor(timer / 60)).padStart(2, '0');
        const seconds = String(timer % 60).padStart(2, '0');
        placarTempo.textContent = `${minutes}:${seconds}`;
    }, 1000);
}


// --- Funções Principais do Jogo ---

/**
 * Cria o tabuleiro injetando os elementos HTML das cartas.
 */
function createBoard() {
    gameBoard.innerHTML = '';
    
    cardsArray = [...cardIcons, ...cardIcons];
    shuffleArray(cardsArray);

    cardsArray.forEach((icon, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.icon = icon; 
        card.dataset.index = index;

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
 * Mostra todos os cartões por 10 segundos e gerencia a contagem regressiva visual.
 */
function previewCards() {
    lockBoard = true; 
    const allCards = document.querySelectorAll('.memory-card');

    // 1. Vira todas as cartas para mostrar os ícones
    allCards.forEach(card => card.classList.add('flip'));
    
    // 2. Inicializa o contador visual de 10 segundos
    let countdown = 10;
    placarTempo.classList.add('countdown-timer');
    placarTempo.textContent = `00:${String(countdown).padStart(2, '0')}`;
    
    // Intervalo para o contador regressivo
    countdownTimerInterval = setInterval(() => {
        countdown--;
        placarTempo.textContent = `00:${String(countdown).padStart(2, '0')}`;

        if (countdown <= 0) {
            clearInterval(countdownTimerInterval);
            
            // 3. Desvira as cartas
            allCards.forEach(card => card.classList.remove('flip'));
            
            // 4. Inicia o jogo
            lockBoard = false;
            placarTempo.classList.remove('countdown-timer');
            startTimer(); // Inicia o timer de contagem crescente
        }
    }, 1000); 

}


/**
 * Função acionada ao clicar em uma carta.
 */
function flipCard() {
    if (lockBoard) return; 
    if (this === firstCard) return; 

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

/**
 * Checa se as duas cartas viradas são um par.
 */
function checkForMatch() {
    const isMatch = firstCard.dataset.icon === secondCard.dataset.icon;

    isMatch ? disableCards() : unflipCards();
}

/**
 * Se houver um par, remove o listener e atualiza o placar.
 */
function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    pairsFound++;
    placarPares.textContent = pairsFound;
    
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    
    resetBoard();

    if (pairsFound === totalPairs) {
        endGame(true);
    }
}

/**
 * Se não houver par, vira as cartas de volta após um pequeno delay (1200ms).
 */
function unflipCards() {
    lockBoard = true; 

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');

        resetBoard();
    }, 1200);
}

/**
 * Reseta as variáveis de estado de um turno.
 */
function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

/**
 * Mostra o overlay de fim de jogo.
 */
function endGame(isVictory) {
    clearInterval(timerInterval);
    clearInterval(countdownTimerInterval); // Garantir que o countdown pare
    
    resultadoTitulo.textContent = '🎉 JOGO COMPLETO!';
    resultadoTitulo.style.color = '#00BCD4'; 
    resultadoMensagem.innerHTML = `
        Você encontrou todos os **${totalPairs} pares**! <br>
        Tentativas: ${attempts} <br>
        Tempo: ${placarTempo.textContent}
    `;
    overlay.style.display = 'flex';
}


// --- Inicialização ---

/**
 * Função chamada pelo botão "Começar Jogo" ou "Jogar Novamente".
 */
function iniciarJogo() {
    // Garante que qualquer timer antigo seja parado antes de iniciar um novo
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
});