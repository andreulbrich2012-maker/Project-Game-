// Variáveis Globais
let numeroSecreto;
let tentativas = 0;
let maxTentativas = 10;
let jogoAtivo = false;
let palpitesAnteriores = [];

// Variáveis do MODO TEMPO
let modoTempo = false;
let tempoRestante = 30; // 30 segundos
let timerInterval;

// Elementos do DOM
const input = document.getElementById('chuteInput');
const botaoChute = document.getElementById('botaoChute');
const dicaElement = document.getElementById('dica');
const tentativasElement = document.getElementById('tentativas');
const overlay = document.getElementById('resultado-overlay');
const resultadoTitulo = document.getElementById('resultado-titulo');
const resultadoMensagem = document.getElementById('resultado-mensagem');
const resultadoImg = document.getElementById('resultado-img');
const timeDisplay = document.getElementById('timeDisplay');
const timeValue = document.getElementById('timeValue');
const toggleTimeButton = document.getElementById('toggleTime');

// --- Funções do Modo Tempo ---

function toggleModoTempo() {
    // Inverte o estado
    modoTempo = !modoTempo;
    
    // Atualiza o botão baseado no novo modoTempo
    if (modoTempo) {
        toggleTimeButton.textContent = 'Modo Tempo: ON';
        toggleTimeButton.style.backgroundColor = '#FF5722';
    } else {
        toggleTimeButton.textContent = 'Modo Tempo: OFF';
        toggleTimeButton.style.backgroundColor = 'transparent';
    }
    
    // Reinicia o jogo para aplicar a mudança (oculta/mostra o display)
    iniciarJogo();
}

function iniciarTimer() {
    // A função é chamada apenas pelo verificarChute() na 1ª tentativa
    if (!modoTempo || timerInterval) return;

    timeDisplay.classList.remove('hidden');
    timeValue.textContent = tempoRestante;
    
    timerInterval = setInterval(() => {
        tempoRestante--;
        timeValue.textContent = tempoRestante;
        
        // Alerta visual quando o tempo está acabando
        if (tempoRestante <= 10) {
            timeDisplay.style.color = '#FF5722';
        } else {
            timeDisplay.style.color = '#1a1a1a';
        }

        if (tempoRestante <= 0) {
            pararTimer();
            finalizarJogo(false, "O tempo esgotou!");
        }
    }, 1000);
}

function pararTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

// --- Funções de Inicialização e Lógica do Jogo ---

function gerarNumeroSecreto() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    console.log("Número secreto gerado: " + numeroSecreto);
}

function iniciarJogo() {
    gerarNumeroSecreto();
    tentativas = 0;
    palpitesAnteriores = [];
    jogoAtivo = true;
    tempoRestante = 30; 
    
    // Reseta o estilo e o estado do timer
    pararTimer(); 
    timeValue.textContent = tempoRestante;
    timeDisplay.style.color = '#1a1a1a'; 
    
    // Apenas mostra/oculta o display se o modo estiver ON/OFF, mas NÃO inicia a contagem.
    if (modoTempo) {
        timeDisplay.classList.remove('hidden');
    } else {
        timeDisplay.classList.add('hidden');
    }

    // Reseta o estado visual
    input.value = '';
    input.disabled = false;
    botaoChute.disabled = false;
    dicaElement.textContent = 'Adivinhe o número (1-100).';
    tentativasElement.textContent = `Tentativas: ${tentativas} (Máximo: ${maxTentativas})`;
    overlay.style.display = 'none';

    // Garante que o evento de tecla ENTER funcione
    input.removeEventListener('keypress', handleKeyPress);
    input.addEventListener('keypress', handleKeyPress);
}

function verificarChute() {
    if (!jogoAtivo) return;

    const chute = parseInt(input.value);

    // ... (Validações básicas) ...
    if (isNaN(chute) || chute < 1 || chute > 100) {
        dicaElement.textContent = 'Por favor, digite um número válido entre 1 e 100.';
        input.value = '';
        return;
    }

    if (palpitesAnteriores.includes(chute)) {
        dicaElement.textContent = `Você já tentou o número ${chute}. Tente outro.`;
        input.value = '';
        return;
    }

    // Adiciona o palpite e incrementa tentativas
    palpitesAnteriores.push(chute);
    tentativas++;
    tentativasElement.textContent = `Tentativas: ${tentativas} (Máximo: ${maxTentativas})`;

    // NOVO: INICIA O TIMER NO PRIMEIRO CHUTE (se o modo estiver ON)
    if (modoTempo && tentativas === 1) {
        iniciarTimer();
    }

    // Lógica do Jogo
    if (chute === numeroSecreto) {
        finalizarJogo(true);
    } else if (tentativas >= maxTentativas) {
        finalizarJogo(false, "Limite de tentativas atingido!");
    } else if (chute > numeroSecreto) {
        dicaElement.textContent = `O número secreto é MENOR que ${chute}.`;
    } else {
        dicaElement.textContent = `O número secreto é MAIOR que ${chute}.`;
    }

    input.value = '';
    input.focus();
}

function finalizarJogo(vitoria, motivo = "") {
    jogoAtivo = false;
    pararTimer(); 

    input.disabled = true;
    botaoChute.disabled = true;
    input.removeEventListener('keypress', handleKeyPress);
    
    // ... (Lógica de exibição do resultado) ...
    
    if (vitoria) {
        resultadoImg.src = './img/victory.png';
        resultadoTitulo.textContent = 'PARABÉNS! VOCÊ ACERTOU!';
        resultadoMensagem.innerHTML = `Você descobriu o número ${numeroSecreto} em **${tentativas} tentativas**${modoTempo ? ` e com **${tempoRestante}s** sobrando` : ''}!`;
        resultadoTitulo.style.color = '#FFEB3B';
    } else {
        resultadoImg.src = './img/game_over.png';
        resultadoTitulo.textContent = 'FIM DE JOGO!';
        resultadoMensagem.innerHTML = `${motivo} O número secreto era **${numeroSecreto}**.`;
        resultadoTitulo.style.color = '#FF5722';
    }

    overlay.style.display = 'flex';
}

function reiniciarJogo() {
    // NOVO: DESLIGA O MODO TEMPO ao reiniciar
    if (modoTempo) {
        modoTempo = false;
        toggleTimeButton.textContent = 'Modo Tempo: OFF';
        toggleTimeButton.style.backgroundColor = 'transparent';
    }
    iniciarJogo();
}

// Handler para tecla ENTER no input
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        verificarChute();
    }
}

// --- Inicialização ---
document.addEventListener('DOMContentLoaded', iniciarJogo);