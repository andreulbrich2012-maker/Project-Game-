// --- Jogo: Cyber Shells (Versão Final e Estável) ---

// --- CONFIGURAÇÃO E ESTADO ---
const POSITIONS = [15, 50, 85]; // Posições visuais em %
let level = 1;
let score = 0;
let winningShellIndex = 1; // ID do copo que tem a bola (0, 1 ou 2)

// currentPositions mapeia: Indice do Array = ID do Copo -> Valor = Slot Visual (0, 1, 2)
let currentPositions = [0, 1, 2]; 

// Flags de Estado (State Machine simplificada)
let isShuffling = false;
let inputLocked = false; // Flag para prevenir cliques enquanto o jogo está processando

// --- ELEMENTOS DOM ---
const shells = [
    document.getElementById('shell-0'),
    document.getElementById('shell-1'),
    document.getElementById('shell-2')
];
const ball = document.getElementById('ball');
const message = document.getElementById('message');
const actionButton = document.getElementById('action-button');
const overlay = document.getElementById('resultado-overlay');
const scoreDisplay = document.getElementById('score-display');
const levelDisplay = document.getElementById('level-display');

// --- UTILITIES ---

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Atualiza a posição visual baseada no estado lógico
function updateShellPositions() {
    shells.forEach((shell, idDoCopo) => {
        const slotVisual = currentPositions[idDoCopo];
        shell.style.left = `${POSITIONS[slotVisual]}%`;
        shell.style.transform = 'translateX(-50%)';
    });
}

// CRÍTICO PARA SINCRONIZAÇÃO: Ajusta o CSS para corresponder à velocidade do JS
function setTransitionSpeed(ms) {
    const seconds = ms / 1000;
    shells.forEach(s => {
        // Ajusta a duração da transição 'left'
        s.style.transition = `left ${seconds}s ease-in-out, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)`;
    });
}

// --- LÓGICA DE JOGO ---

async function startGame() {
    if (isShuffling || inputLocked) return;
    
    // Reset visual inicial
    shells.forEach(s => {
        s.classList.remove('lifted', 'correct', 'incorrect', 'interactive');
        // Reseta transição para um valor padrão antes do embaralhamento
        s.style.transition = 'left 0.5s ease-in-out, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
    
    actionButton.disabled = true;
    actionButton.style.display = 'none';

    // 1. Definir Vencedor
    winningShellIndex = Math.floor(Math.random() * 3); 

    console.clear();
    console.log(`--- NOVA RODADA (Nível ${level}) ---`);
    console.log(`ALVO (Segredo): Copo ID ${winningShellIndex}`);
    
    // 2. Mostrar a bola sob o copo vencedor (Apenas visualmente!)
    const visualSlotVencedor = currentPositions[winningShellIndex];
    ball.style.transition = 'none';
    ball.style.opacity = '1'; // A "luzinha" acende
    ball.style.left = `${POSITIONS[visualSlotVencedor]}%`;

    // **MENSAGEM NEUTRA** (Conforme solicitado)
    message.textContent = "Memorize a posição..."; 
    
    // Levantar copo para revelar a bola
    shells[winningShellIndex].classList.add('lifted');
    
    await wait(1500); // Tempo para o jogador memorizar a posição

    // Baixar copo
    shells[winningShellIndex].classList.remove('lifted');
    await wait(500); 

    message.textContent = "Embaralhando...";
    ball.style.opacity = '0'; // Apaga a luz

    // 3. Iniciar Sequência de Embaralhamento
    await shuffleSequence();

    // 4. Liberar para Jogador
    isShuffling = false;
    inputLocked = false;
    message.textContent = "Qual copo esconde a bola?";
    shells.forEach(s => s.classList.add('interactive'));
}

async function shuffleSequence() {
    isShuffling = true;
    inputLocked = true; // Bloqueia cliques durante animação
    
    let moves = 5 + level; 
    // Velocidade: nunca menor que 250ms para permitir renderização suave
    let speed = Math.max(250, 800 - (level * 60)); 
    
    // CRÍTICO: Ajusta CSS para bater com a velocidade do JS
    setTransitionSpeed(speed);

    for (let i = 0; i < moves; i++) {
        await swapTwoShells(speed, i + 1); 
    }

    console.log("--- FIM DO EMBARALHAMENTO ---");
    // Restaura velocidade de transição padrão para o clique do usuário (feedback visual)
    setTransitionSpeed(500);
}

function swapTwoShells(speed, swapNumber) {
    return new Promise(resolve => {
        // Escolhe dois slots visuais distintos (0, 1 ou 2)
        let slotA = Math.floor(Math.random() * 3);
        let slotB = Math.floor(Math.random() * 3);
        while (slotA === slotB) slotB = Math.floor(Math.random() * 3);

        // Encontra quais COPOS (IDs) estão nestes slots
        let cupIdA = currentPositions.findIndex(slot => slot === slotA);
        let cupIdB = currentPositions.findIndex(slot => slot === slotB);

        // Troca lógica
        currentPositions[cupIdA] = slotB;
        currentPositions[cupIdB] = slotA;

        // Atualiza visual
        updateShellPositions();
        
        // O JS espera EXATAMENTE o tempo da animação antes de resolver a Promise
        setTimeout(resolve, speed);
    });
}

function handleShellClick(id) {
    // Conversão segura de tipo (garante que é um número para a comparação)
    const clickedShellId = parseInt(id, 10); 

    // Guardrails: ignora se estiver embaralhando, processando ou não interativo
    if (isShuffling || inputLocked || !shells[clickedShellId].classList.contains('interactive')) return;

    // TRAVA O INPUT IMEDIATAMENTE
    inputLocked = true;
    shells.forEach(s => s.classList.remove('interactive'));

    const visualSlot = currentPositions[winningShellIndex];
    
    console.log(`JOGADA: Clicou ID ${clickedShellId}. Vencedor era ID ${winningShellIndex}`);

    // Revela a bola na posição correta
    ball.style.transition = 'none';
    ball.style.left = `${POSITIONS[visualSlot]}%`;
    ball.style.opacity = 1;
    
    // Animação de levantar o copo clicado
    shells[clickedShellId].classList.add('lifted');

    // VERIFICAÇÃO DE VITÓRIA (comparação estrita)
    if (clickedShellId === winningShellIndex) {
        // --- VITÓRIA ---
        shells[clickedShellId].classList.add('correct');
        message.textContent = "ACERTOU! +10 Pontos";
        score += 10;
        level++;
        updateUI();

        setTimeout(() => {
            shells[clickedShellId].classList.remove('lifted');
            actionButton.style.display = 'inline-block';
            actionButton.disabled = false;
            actionButton.textContent = "PRÓXIMO NÍVEL";
            
            ball.style.opacity = 0;
            inputLocked = false; 
        }, 2000);

    } else {
        // --- DERROTA ---
        shells[clickedShellId].classList.add('incorrect');
        message.textContent = "ERROU!";
        
        // Mostra qual era o correto
        setTimeout(() => {
            shells[winningShellIndex].classList.add('lifted', 'correct');
            message.textContent = `A bola estava aqui!`;
        }, 600);

        setTimeout(() => {
            gameOver();
        }, 3000);
    }
}

function updateUI() {
    scoreDisplay.textContent = score;
    levelDisplay.textContent = level;
}

function gameOver() {
    const resultTitle = document.getElementById('resultado-titulo');
    const resultMessage = document.getElementById('resultado-mensagem');
    
    overlay.style.display = 'flex';
    resultTitle.textContent = "FIM DE JOGO";
    resultTitle.style.color = "#FF0000";
    resultMessage.innerHTML = `Nível alcançado: ${level}<br>Pontuação: ${score}`;
}

function resetGame() {
    level = 1;
    score = 0;
    winningShellIndex = 1;
    isShuffling = false;
    inputLocked = false;

    updateUI();
    overlay.style.display = 'none';
    
    shells.forEach(s => {
        s.classList.remove('lifted', 'correct', 'incorrect', 'interactive');
        s.style.transition = 'left 0.5s ease-in-out';
    });
    
    currentPositions = [0, 1, 2]; // Reseta posições lógicas
    updateShellPositions(); // Reseta posições visuais
    
    actionButton.style.display = 'inline-block';
    actionButton.disabled = false;
    actionButton.textContent = "INICIAR";
    message.textContent = "Prepare-se...";
    
    ball.style.opacity = 0;
    ball.style.left = `${POSITIONS[1]}%`; 
}

// Inicialização segura
document.addEventListener('DOMContentLoaded', () => {
    resetGame();
});