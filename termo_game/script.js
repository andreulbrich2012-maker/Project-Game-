// --- Variáveis de Configuração ---
const WORD_LENGTH = 5; 
const MAX_TRIES = 6;   
// ** SUA LISTA COMPLETA DE 328 PALAVRAS **
const WORD_LIST = [
    "ABRIR", "ACIMA", "ADIAR", "AGRIO", "AGORA", "ALADO", "ALCAR", "ALGAS",
    "ALOES", "ALUNA", "ALUNO", "AMANTE", "AMARE", "AMIDO", "AMIGA", "AMIGO",
    "AMORA", "ANEXO", "ANIMO", "ANJOS", "ANODO", "ANTES", "ANUAR", "APELO",
    "APOIO", "AREIA", "ARIDO", "ARMOU", "ASILO", "ASSAR", "ASTRO", "ATADO",
    "ATEAR", "ATOMO", "ATRAI", "AUDAZ", "BABAR", "BABAS", "BABOU", "BALSA",
    "BANCO", "BANDA", "BARRO", "BASTA", "BEIJO", "BELOS", "BERCO", "BESTA",
    "BICHO", "BIGAS", "BOMBA", "BORDE", "BOTAR", "BOTAS", "BRACO", "BRAVO",
    "BREVE", "BRIGA", "BRISA", "BROCA", "BUQUE", "BUSCA", "CABRA", "CAIXA",
    "CALOR", "CAMPO", "CANAL", "CANOA", "CAPUZ", "CARGA", "CARNE", "CARRO",
    "CASAL", "CAUSA", "CEDRO", "CERTO", "CHAVE", "CHEIO", "CHORO", "CHUTE",
    "CINZA", "CIRCO", "CLARO", "CLIMA", "COBRE", "COLAR", "COMER", "CONTO",
    "COROA", "CORPO", "CORTE", "COISA", "COUVE", "CRIAR", "CRISE", "CURTO",
    "DADOS", "DEIXA", "DENTE", "DEDO", "DESDE", "DEVER", "DIGNO", "DINAR",
    "DISCOS", "DORMIR", "DRAMA", "DRENO", "DUPLO", "EBANO", "EFEITO", "ELITE",
    "EMAIL", "EMOCO", "ENCHER", "ENTRAR", "ENVIO", "EPICO", "EPOCA", "ERRAR",
    "ESPIA", "ESTAO", "ETNIA", "FAZER", "FEIRA", "FELIZ", "FERRO", "FESTA",
    "FIBRA", "FICHA", "FIRME", "FOGO", "FUNDO", "FURTO", "GANHO", "GARRA",
    "GENTE", "GESTO", "GIRAR", "GOLFE", "GOSTO", "GRADE", "GRITO", "GRUPO",
    "GUERRA", "HABITO", "HOMEM", "HONRA", "HORAS", "HORTO", "HOTEL", "HUMOR",
    "IDEAL", "IDOLO", "IMUNE", "INDIO", "ISOLA", "JOVEM", "JUIZ", "JOGOS",
    "LAGOS", "LAPIS", "LARVA", "LAZER", "LENDO", "LENTO", "LEITE", "LIMPA",
    "LIMAO", "LINDO", "LINHA", "LIVRO", "LOCAL", "LOBOS", "LOUCO", "LUTAR",
    "LUTEI", "LUZES", "MACRO", "MAGRO", "MAIOR", "MANGA", "MANTA", "MARCA",
    "MASSA", "MATO", "MELAR", "MENOS", "MENTE", "MERDA", "MESA", "MIOLO",
    "MUNDO", "MUTUO", "NADAR", "NARIZ", "NAVIO", "NINHO", "NOITE", "NORMA",
    "NOTAS", "NOBRE", "ODEIA", "OGIVA", "OLHOS", "OMBRO", "ONDAS", "ONIBUS",
    "ORDEM", "OSSOS", "OUTRO", "OVULO", "PAGAR", "PEITO", "PELOS", "PERAS",
    "PEDRA", "PERNA", "PESO", "PESCA", "POBRE", "PODER", "POEMA", "PONTO",
    "PORTA", "PRATO", "PRETO", "PRIMA", "PRIMO", "PRONTO", "PROVA", "PULSO",
    "QUERO", "QUILO", "RADAR", "RAMPA", "RASGO", "RAZAO", "REINO", "RELES",
    "RENDE", "RESTO", "RITMO", "RODAS", "ROSTO", "ROUBO", "ROUPA", "SABAO",
    "SABOR", "SACO", "SALDO", "SALTO", "SEIVA", "JEITO", "SENHA", "SERIA",
    "SERIO", "SERVE", "SONHO", "SOPRO", "SORTE", "SUAVE", "SUMIR", "SUPER",
    "SUOR", "TACAR", "TARDE", "TEIAS", "TEMPO", "TENDO", "TENSO", "TERIA",
    "TERMO", "TERRA", "TETO", "TIGRE", "TIRO", "TOCHA", "TODAS", "TURVO",
    "TROCA", "TRAVE", "TREVO", "TRIGO", "TRILHO", "TURCO", "UNICO", "UNIAO",
    "URSO", "VALOR", "VARAL", "VASO", "VAZAR", "VELOZ", "VENTO", "VERDE",
    "VERAO", "VERGA", "VERSO", "VEZES", "VICIO", "VIDEO", "VIDRO", "VIGOR",
    "VIRAR", "VIRAM", "VIRUS", "VISAO", "VITAL", "VIVER", "VOCES", "VOLAR",
    "VULGO", "XALE", "XEROX", "XISTO", "ZONAS", "ZUMBI", "ZELAR", "ZEBRA"
];

// --- Variáveis de Estado do Jogo ---
let palavraSecreta = ""; 
let linhaAtual = 0;
let jogoAtivo = false;
let activeTileCol = 0; // Coluna atualmente selecionada (para input livre)
let countdownTimer; // Variável do timer

// --- Elementos do DOM ---
const gridContainer = document.getElementById('grid-container');
const dicaElement = document.getElementById('dica');
const overlay = document.getElementById('resultado-overlay');
const resultadoTitulo = document.getElementById('resultado-titulo');
const resultadoMensagem = document.getElementById('resultado-mensagem');
const resultadoImg = document.getElementById('resultado-img');


// --- Funções Auxiliares ---

function getCurrentTile(col = activeTileCol) {
    return document.getElementById(`tile-${linhaAtual}-${col}`);
}

/**
 * Define o bloco de letra ativo, removendo o destaque dos outros.
 */
function setActiveTile(newCol) {
    if (newCol < 0 || newCol >= WORD_LENGTH) return;
    
    // Remove o destaque do tile anterior
    const prevTile = getCurrentTile();
    if (prevTile) {
        prevTile.classList.remove('current-active');
    }
    
    activeTileCol = newCol;

    // Adiciona o destaque ao novo tile
    const newTile = getCurrentTile();
    if (newTile) {
        newTile.classList.add('current-active');
    }
}

function updateKeyColor(letter, state) {
    const key = document.querySelector(`.key[data-key="${letter}"]`);
    if (key) {
        if (state === 'correct') {
            key.classList.add('correct-key');
        } else if (state === 'present' && !key.classList.contains('correct-key')) {
            key.classList.add('present-key');
        } else if (state === 'absent' && !key.classList.contains('correct-key') && !key.classList.contains('present-key')) {
            key.classList.add('absent-key');
        }
    }
}

// FUNÇÃO PARA ATUALIZAR O CONTADOR REGRESSIVO
function updateCountdown() {
    const now = new Date();
    const midnight = new Date(now);
    
    // Define a próxima meia-noite (00:00:00 de amanhã)
    midnight.setDate(now.getDate() + 1); 
    midnight.setHours(0, 0, 0, 0); 

    const timeRemaining = midnight.getTime() - now.getTime();

    const hours = Math.floor(timeRemaining / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    const format = (unit) => String(unit).padStart(2, '0');
    
    const baseInstruction = "Adivinhe a palavra de 5 letras em 6 tentativas.";

    // Atualiza a exibição no elemento dicaElement
    if (dicaElement) {
        dicaElement.textContent = `${baseInstruction} | Próxima em: ${format(hours)}:${format(minutes)}:${format(seconds)}`;
    }

    if (timeRemaining < 1000) {
        // Se for meia-noite, reinicia o jogo
        clearInterval(countdownTimer);
        iniciarJogo();
    }
}


// --- Funções de Jogo ---

/**
 * Adiciona uma letra ao bloco ativo e move para o próximo bloco vazio.
 */
function adicionarLetra(letter) {
    const tile = getCurrentTile();
    if (!tile) return;
    
    tile.textContent = letter;

    // Tenta mover o foco para o próximo bloco vazio
    let nextCol = activeTileCol;
    do {
        nextCol = (nextCol + 1) % WORD_LENGTH;
        const nextTile = getCurrentTile(nextCol);
        // Se o próximo bloco estiver vazio, move o foco.
        if (nextTile && nextTile.textContent === '' && nextCol !== activeTileCol) {
             setActiveTile(nextCol);
             return;
        }
    } while (nextCol !== activeTileCol);
    
    // Se todos estiverem cheios, move o foco para o último.
    setActiveTile(WORD_LENGTH - 1);
}

/**
 * Remove a letra do bloco ativo e limpa.
 */
function apagarLetra() {
    const tile = getCurrentTile();
    if (!tile) return;

    if (tile.textContent !== '') {
        // Se o tile atual estiver preenchido, limpe-o e mantenha o foco.
        tile.textContent = '';
    } else {
        // Se o tile atual estiver vazio, move o foco para o anterior e limpe-o.
        const prevCol = (activeTileCol - 1 + WORD_LENGTH) % WORD_LENGTH;
        setActiveTile(prevCol);
        
        const prevTile = getCurrentTile(prevCol);
        if (prevTile) {
             prevTile.textContent = '';
        }
    }
}

/**
 * Lê a grade para montar a palavra e verifica se está completa.
 */
function verificarPalavra() {
    let palpiteFinal = '';
    
    // 1. Constrói a palavra lendo o conteúdo dos 5 blocos
    for (let i = 0; i < WORD_LENGTH; i++) {
        const tile = document.getElementById(`tile-${linhaAtual}-${i}`);
        if (!tile || tile.textContent === '') {
            dicaElement.textContent = `Preencha todas as ${WORD_LENGTH} letras antes de verificar!`;
            setTimeout(updateCountdown, 1500); // Restaura o timer após a mensagem temporária
            return;
        }
        palpiteFinal += tile.textContent;
    }
    
    const guess = palpiteFinal;
    const secret = palavraSecreta;
    
    // Restante da lógica de verificação
    const secretLetters = secret.split('');
    const results = Array(WORD_LENGTH).fill('absent');

    // 1. PRIMEIRA PASSAGEM: Encontra as letras 'CORRECT'
    for (let i = 0; i < WORD_LENGTH; i++) {
        const tile = getCurrentTile(i);
        const letter = guess[i];

        if (letter === secret[i]) {
            results[i] = 'correct';
            tile.classList.add('correct');
            updateKeyColor(letter, 'correct');
            secretLetters[i] = null; 
        }
    }

    // 2. SEGUNDA PASSAGEM: Encontra as letras 'PRESENT' e 'ABSENT'
    let isWin = true;
    for (let i = 0; i < WORD_LENGTH; i++) {
        const tile = getCurrentTile(i);
        const letter = guess[i];

        if (results[i] !== 'correct') {
            isWin = false; 

            const secretIndex = secretLetters.findIndex(sl => sl === letter);
            
            if (secretIndex > -1) {
                results[i] = 'present';
                tile.classList.add('present');
                updateKeyColor(letter, 'present');
                secretLetters[secretIndex] = null; 
            } else {
                results[i] = 'absent';
                tile.classList.add('absent');
                updateKeyColor(letter, 'absent');
            }
        }
    }

    finalizarTurno(isWin);
}

function finalizarTurno(isWin) {
    // Remove o destaque do tile ativo atual
    const currentRowTiles = document.querySelectorAll(`#row-${linhaAtual} .letter-tile`);
    currentRowTiles.forEach(tile => tile.classList.remove('current-active'));

    if (isWin) {
        finalizarJogo(true);
    } else {
        linhaAtual++;
        
        if (linhaAtual >= MAX_TRIES) {
            finalizarJogo(false);
        } else {
            // Define o foco inicial na próxima linha (coluna 0)
            activeTileCol = 0; 
            const nextRowTiles = document.querySelectorAll(`#row-${linhaAtual} .letter-tile`);
            nextRowTiles.forEach(tile => {
                tile.classList.add('current');
                // Adiciona o listener de clique para a nova linha
                tile.addEventListener('click', (e) => {
                    const clickedRow = parseInt(e.target.dataset.row);
                    const clickedCol = parseInt(e.target.dataset.col);
                    if (jogoAtivo && clickedRow === linhaAtual) {
                        setActiveTile(clickedCol);
                    }
                });
            });
            
            // Adiciona o destaque de ativo ao primeiro bloco da nova linha
            document.getElementById(`tile-${linhaAtual}-0`).classList.add('current-active');
            dicaElement.textContent = 'Continue a tentativa.';
            updateCountdown(); // O timer deve se sobrepor imediatamente à instrução estática
        }
    }
}

function finalizarJogo(vitoria) {
    jogoAtivo = false;
    clearInterval(countdownTimer); // Para o timer
    
    if (vitoria) {
        resultadoImg.src = './img/wordle_victory.png';
        resultadoTitulo.textContent = 'PARABÉNS!';
        resultadoMensagem.innerHTML = `Você acertou a palavra **${palavraSecreta}** em ${linhaAtual + 1} tentativa(s)!`;
        resultadoTitulo.style.color = '#4CAF50';
    } else {
        resultadoImg.src = './img/wordle_defeat.png';
        resultadoTitulo.textContent = 'FIM DE JOGO!';
        resultadoMensagem.innerHTML = `A palavra secreta era **${palavraSecreta}**. Mais sorte na próxima!`;
        resultadoTitulo.style.color = '#FF5722';
    }

    overlay.style.display = 'flex';
}

function selecionarPalavra() {
    // Lógica para seleção diária
    const startDate = new Date('2024-01-01');
    const today = new Date();
    
    const diffTime = Math.abs(today.getTime() - startDate.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    const wordIndex = diffDays % WORD_LIST.length;

    palavraSecreta = WORD_LIST[wordIndex];
    
    console.log("Palavra Secreta (Dia " + diffDays + ", Índice " + wordIndex + "): " + palavraSecreta); 
}

function reiniciarJogo() {
    iniciarJogo();
}


// --- Funções de Inicialização (Incluindo Listeners de Clique na Grade) ---

function buildGrid() {
    gridContainer.innerHTML = ''; 

    for (let i = 0; i < MAX_TRIES; i++) {
        const row = document.createElement('div');
        row.className = 'letter-row';
        row.id = `row-${i}`;

        for (let j = 0; j < WORD_LENGTH; j++) {
            const tile = document.createElement('div');
            tile.className = 'letter-tile';
            tile.id = `tile-${i}-${j}`;
            tile.dataset.row = i; 
            tile.dataset.col = j; 
            
            if (i === 0) {
                 tile.classList.add('current');
                 // Listener de clique adicionado para input não sequencial
                 tile.addEventListener('click', (e) => {
                    const clickedRow = parseInt(e.target.dataset.row);
                    const clickedCol = parseInt(e.target.dataset.col);
                    if (jogoAtivo && clickedRow === linhaAtual) {
                        setActiveTile(clickedCol);
                    }
                 });
            }
            row.appendChild(tile);
        }
        gridContainer.appendChild(row);
    }
}

function iniciarJogo() {
    buildGrid(); 
    selecionarPalavra(); 
    
    linhaAtual = 0;
    jogoAtivo = true;
    activeTileCol = 0; 
    
    dicaElement.textContent = 'Clique em qualquer bloco vazio na linha atual para começar a digitar.';
    overlay.style.display = 'none';

    // *** INICIALIZAÇÃO DO CONTADOR ***
    if (countdownTimer) {
        clearInterval(countdownTimer);
    }
    updateCountdown(); // Atualiza a instrução/tempo imediatamente
    countdownTimer = setInterval(updateCountdown, 1000); // Inicia o loop
    // **********************************

    document.querySelectorAll('.key').forEach(key => {
        key.className = 'key'; 
        if (key.dataset.key === 'ENTER') key.classList.add('enter');
        if (key.dataset.key === 'DELETE') key.classList.add('delete');
    });

    // Define o destaque no primeiro bloco (coluna 0) ao iniciar
    document.getElementById(`tile-${linhaAtual}-0`).classList.add('current-active');
}


// --- Manipulação de Input / Event Listeners ---

function handleInput(key) {
    if (!jogoAtivo) return;
    
    const letter = key.toUpperCase();

    if (letter === 'ENTER') {
        verificarPalavra();
        return;
    }
    
    if (letter === 'DELETE' || letter === 'BACKSPACE') {
        apagarLetra();
        return;
    }

    if (letter.length === 1 && letter.match(/[A-Z]/)) {
        adicionarLetra(letter);
    }
}

document.addEventListener('keydown', (event) => {
    // Adicionando suporte para navegação por setas (esquerda/direita)
    if (jogoAtivo && linhaAtual === parseInt(getCurrentTile().dataset.row)) {
        if (event.key === 'ArrowRight') {
            setActiveTile((activeTileCol + 1) % WORD_LENGTH);
            return;
        }
        if (event.key === 'ArrowLeft') {
            setActiveTile((activeTileCol - 1 + WORD_LENGTH) % WORD_LENGTH);
            return;
        }
    }
    
    if (event.key.length === 1 && event.key.match(/[a-zA-Z]/) || event.key === 'Enter' || event.key === 'Backspace') {
        handleInput(event.key);
    }
});

document.addEventListener('click', (event) => {
    const target = event.target;
    if (target.classList.contains('key')) {
        handleInput(target.dataset.key);
    }
});


// --- Inicialização ---
document.addEventListener('DOMContentLoaded', iniciarJogo);