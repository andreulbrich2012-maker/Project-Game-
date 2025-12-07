// --- Jogo 9: Quiz de Emojis de Filmes e Séries (Com Dificuldade e Vidas) ---

// 1. Array de 50 Perguntas (MANTIDO)
const quizQuestions = [
    { id: 1, question: "🎈🤡🏠🎈", answers: ["Corra!", "It — A Coisa", "O Chamado", "Pânico"], correctAnswer: "It — A Coisa" },
    { id: 2, question: "🧙‍♂️🧝‍♂️💍🔥", answers: ["Nárnia", "Senhor dos Anéis", "Harry Potter", "The Witcher"], correctAnswer: "Senhor dos Anéis" },
    { id: 3, question: "🦖🏃‍♂️🌴🔬", answers: ["Godzilla", "Jurassic Park", "King Kong", "Predador"], correctAnswer: "Jurassic Park" },
    { id: 4, question: "🧹⚡🧙‍♀️📚", answers: ["Percy Jackson", "Harry Potter", "Matilda", "O Mágico de Oz"], correctAnswer: "Harry Potter" },
    { id: 5, question: "🦸‍♂️🛡🇺🇸", answers: ["Homem de Ferro", "Thor", "Capitão América", "Hulk"], correctAnswer: "Capitão América" },
    { id: 6, question: "🚗🔥⚡🕒", answers: ["Velozes e Furiosos", "De Volta Para o Futuro", "Carros", "Transformers"], correctAnswer: "De Volta Para o Futuro" },
    { id: 7, question: "👽🔦🚲🌕", answers: ["Alien", "ET", "A Chegada", "Stranger Things"], correctAnswer: "ET" },
    { id: 8, question: "🧟‍♂️🔫🏃‍♂️🩸", answers: ["Zumbilândia", "Guerra Mundial Z", "The Walking Dead", "Resident Evil"], correctAnswer: "The Walking Dead" },
    { id: 9, question: "🦇🦹‍♂️🌃🤵", answers: ["Coringa", "Batman: O Cavaleiro das Trevas", "Venom", "Blade"], correctAnswer: "Batman: O Cavaleiro das Trevas" },
    { id: 10, question: "🚌🇲🇽🎸💀", answers: ["Moana", "Viva – A Vida é uma Festa", "Luca", "Up"], correctAnswer: "Viva – A Vida é uma Festa" },
    { id: 11, question: "🧜‍♀️🌊🦀🎤", answers: ["Moana", "A Pequena Sereia", "Aquaman", "As Aventuras de Pi"], correctAnswer: "A Pequena Sereia" },
    { id: 12, question: "🟦👦🐟🌊", answers: ["Rio", "Luca", "Procurando Nemo", "Atlantis"], correctAnswer: "Procurando Nemo" },
    { id: 13, question: "👹🚪😱👧", answers: ["Shrek", "Monstros S.A.", "Coraline", "Hotel Transilvânia"], correctAnswer: "Monstros S.A." },
    { id: 14, question: "👨‍🚀🌑🚀🔥", answers: ["Interstellar", "Perdido em Marte", "Gravidade", "Apollo 13"], correctAnswer: "Interstellar" },
    { id: 15, question: "🧛‍♂️🦇💉🌙", answers: ["Drácula", "Morbius", "Crepúsculo", "Blade"], correctAnswer: "Drácula" },
    { id: 16, question: "🕷🧑‍🎤🏙🧵", answers: ["Venom", "Homem-Aranha", "Superman", "Flash"], correctAnswer: "Homem-Aranha" },
    { id: 17, question: "🧙‍♂️👶🏰✨", answers: ["O Hobbit", "Harry Potter", "Encanto", "A Bússola de Ouro"], correctAnswer: "Harry Potter" },
    { id: 18, question: "❄️⛄👭👑", answers: ["Tangled", "Frozen", "Valente", "Moana"], correctAnswer: "Frozen" },
    { id: 19, question: "🧟‍♀️🏹🧒🏙", answers: ["Jogos Vorazes", "Maze Runner", "The Last of Us", "Divergente"], correctAnswer: "The Last of Us" },
    { id: 20, question: "👨‍🍳🐀🍲🇫🇷", answers: ["Ratatouille", "Bolt", "Luca", "Wall-E"], correctAnswer: "Ratatouille" },
    { id: 21, question: "🤖🌍🗑❤️", answers: ["Big Hero", "Transformers", "Wall-E", "Matrix"], correctAnswer: "Wall-E" },
    { id: 22, question: "🐼🥋🐉👊", answers: ["Mulan", "Kung Fu Panda", "Shrek", "Zootopia"], correctAnswer: "Kung Fu Panda" },
    { id: 23, question: "🐒⚰️🏺🌴", answers: ["Rei Leão", "Tarzan", "Jumanji", "Planeta dos Macacos"], correctAnswer: "Tarzan" },
    { id: 24, question: "🧔⚒️🏔️🧝‍♀️", answers: ["O Hobbit", "Avatar", "Valhalla", "Vikings"], correctAnswer: "O Hobbit" },
    { id: 25, question: "👨‍👩‍👧‍👦🚗🏡🌦", answers: ["Divertidamente", "Os Incríveis", "Viva", "Os Simpsons"], correctAnswer: "Os Incríveis" },
    { id: 26, question: "🎤💔🎸👨‍🎤", answers: ["Elvis", "Bohemian Rhapsody", "Rocketman", "Yesterday"], correctAnswer: "Bohemian Rhapsody" },
    { id: 27, question: "🦖⚔️🏙🛡", answers: ["King Kong", "Godzilla", "Pacific Rim", "Predador"], correctAnswer: "Godzilla" },
    { id: 28, question: "🏹👧🔥🕊", answers: ["Divergente", "Jogos Vorazes", "Maze Runner", "Tomb Raider"], correctAnswer: "Jogos Vorazes" },
    { id: 29, question: "👶💪🏋️‍♂️👨", answers: ["Shrek 2", "Os Incríveis 2", "Up", "Meu Malvado Favorito"], correctAnswer: "Os Incríveis 2" },
    { id: 30, question: "🧑‍🏫📚🐍🔮", answers: ["Harry Potter", "Matrix", "Stranger Things", "O Exorcista"], correctAnswer: "Harry Potter" },
    { id: 31, question: "🧛🧛‍♀️🌲❤️", answers: ["Sobrenatural", "Crepúsculo", "Drácula", "The Vampire Diaries"], correctAnswer: "Crepúsculo" },
    { id: 32, question: "🚢❄️😭❤️", answers: ["Moana", "Titanic", "Piratas do Caribe", "A Forma da Água"], correctAnswer: "Titanic" },
    { id: 33, question: "🤢👻⚰️🎤", answers: ["Os Caça-Fantasmas", "Beetlejuice", "A Família Addams", "Coraline"], correctAnswer: "Beetlejuice" },
    { id: 34, question: "🐍🏺🌵🔫", answers: ["Indiana Jones", "Tomb Raider", "Jumanji", "Red Notice"], correctAnswer: "Indiana Jones" },
    { id: 35, question: "👽👦🔵🧪", answers: ["Lilo & Stitch", "Monstros S.A.", "Ben 10", "ET"], correctAnswer: "Ben 10" },
    { id: 36, question: "🧪👨‍🔬😡💥", answers: ["Hulk", "Flash", "X-Men", "Deadpool"], correctAnswer: "Hulk" },
    { id: 37, question: "🧛‍♂️🧒🦇🏫", answers: ["Hotel Transilvânia", "Coraline", "Luca", "Shrek"], correctAnswer: "Hotel Transilvânia" },
    { id: 38, question: "🏴‍☠️⚓🍾🌊", answers: ["Titanic", "Piratas do Caribe", "Moana", "O Náufrago"], correctAnswer: "Piratas do Caribe" },
    { id: 39, question: "🎭😈🔥😱", answers: ["Pânico", "Corra!", "Fragmentado", "O Máskara"], correctAnswer: "O Máskara" },
    { id: 40, question: "🧑‍⚖️⚖️🔫👩‍⚖️", answers: ["La Casa de Papel", "Suits", "O Justiceiro", "How to Get Away with Murder"], correctAnswer: "How to Get Away with Murder" },
    { id: 41, question: "🚀🌌🔫🤖", answers: ["Star Wars", "Star Trek", "Duna", "Alien"], correctAnswer: "Star Wars" },
    { id: 42, question: "🍔👨‍🍳😂🎥", answers: ["The Bear", "Bob’s Burgers", "A Viagem de Chihiro", "Chef"], correctAnswer: "Chef" },
    { id: 43, question: "🧒🚪🌙✨", answers: ["Coraline", "Stranger Things", "A Viagem de Chihiro", "Onde Vivem os Monstros"], correctAnswer: "Coraline" },
    { id: 44, question: "🐘🎪👠🎭", answers: ["Dumbo", "Encanto", "Sing", "O Rei Leão"], correctAnswer: "Dumbo" },
    { id: 45, question: "🍫🏭👦🎩", answers: ["Madagascar", "A Fantástica Fábrica de Chocolate", "Pinóquio", "Shrek"], correctAnswer: "A Fantástica Fábrica de Chocolate" },
    { id: 46, question: "👽🇺🇸📡🛸", answers: ["Independence Day", "Alien", "Contato", "Arrival"], correctAnswer: "Independence Day" },
    { id: 47, question: "🧙‍♂️🎩🐇✨", answers: ["Animais Fantásticos", "O Ilusionista", "Truque de Mestre", "Harry Potter"], correctAnswer: "Truque de Mestre" },
    { id: 48, question: "🎸🏫🎤🎶", answers: ["High School Musical", "As Branquelas", "Escola do Rock", "Barbie Rockstar"], correctAnswer: "Escola do Rock" },
    { id: 49, question: "🦁👑🐗🐦", answers: ["As Aventuras de Pi", "Tarzan", "Rei Leão", "Madagascar"], correctAnswer: "Rei Leão" },
    { id: 50, question: "🧛‍♂️😂🏨🧟‍♂️", answers: ["Sexta-Feira 13", "Hotel Transilvânia", "Monster High", "A Morte Te Dá Parabéns"], correctAnswer: "Hotel Transilvânia" }
];

// 2. Variáveis de Estado
let currentQuestionIndex = 0;
let score = 0;
let lives = null; 
let isAnswered = false; 
let difficulty = ''; // Para saber qual nível foi escolhido
const totalQuestions = quizQuestions.length;

// 3. Elementos da Interface
const questionNumberDisplay = document.getElementById('question-number');
const scoreDisplay = document.getElementById('score-display');
const livesDisplay = document.getElementById('lives-display'); // Novo
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const difficultySelection = document.getElementById('difficulty-selection'); // Novo
const nextButton = document.getElementById('next-button');
const resultOverlay = document.getElementById('result-overlay');
const restartButton = document.getElementById('restart-button');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');


// 4. Funções de Controle de UI
function updateUI() {
    questionNumberDisplay.textContent = `${Math.min(currentQuestionIndex, totalQuestions)} / ${totalQuestions}`;
    scoreDisplay.textContent = score;
    // Exibe '∞' para vidas infinitas
    livesDisplay.textContent = (lives === Infinity) ? '∞' : lives;
}

// 5. Lógica Principal do Jogo

window.selectDifficulty = function(level) {
    difficulty = level;
    if (level === 'hardcore') {
        lives = 1;
    } else if (level === 'medium') {
        lives = 3;
    } else { // easy
        lives = Infinity;
    }

    // Esconde a seleção e inicia o jogo
    difficultySelection.classList.add('hidden');
    
    startGame();
}

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    isAnswered = false;
    
    // Reseta as vidas com base na dificuldade escolhida (necessário para o restart)
    if (difficulty === 'hardcore') lives = 1;
    else if (difficulty === 'medium') lives = 3;
    // lives = Infinity não precisa de reset

    resultOverlay.classList.add('hidden');
    nextButton.classList.add('hidden');

    updateUI();
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= totalQuestions) {
        gameOver(true); // Fim de jogo por completar
        return;
    }

    const question = quizQuestions[currentQuestionIndex];
    questionText.textContent = question.question;
    
    questionNumberDisplay.textContent = `${currentQuestionIndex + 1} / ${totalQuestions}`;
    answersContainer.innerHTML = ''; 
    isAnswered = false;
    nextButton.classList.add('hidden');
    
    const shuffledAnswers = [...question.answers].sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer;
        button.classList.add('answer-button');
        
        button.onclick = () => checkAnswer(answer, question, button); 
        answersContainer.appendChild(button);
    });
}

function checkAnswer(selectedAnswer, question, clickedButton) {
    if (isAnswered) return;
    isAnswered = true;

    Array.from(answersContainer.children).forEach(btn => btn.disabled = true);

    const isCorrect = (selectedAnswer === question.correctAnswer);

    if (isCorrect) {
        score++;
        clickedButton.classList.add('correct-feedback');
        
    } else {
        clickedButton.classList.add('incorrect-feedback');
        
        // Destaca a resposta correta
        Array.from(answersContainer.children).forEach(btn => {
            if (btn.textContent === question.correctAnswer) {
                btn.classList.add('correct-feedback');
            }
        });

        // Lógica de perda de vida
        if (lives !== Infinity) {
            lives--;
        }
    }

    updateUI();

    // Checa game over por vidas
    if (lives === 0) {
        setTimeout(() => gameOver(false), 800); 
    } else {
        nextButton.classList.remove('hidden');
    }
}

function goToNextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

function gameOver(isVictory) {
    answersContainer.innerHTML = ''; 
    nextButton.classList.add('hidden');
    questionText.textContent = isVictory ? "QUIZ CONCLUÍDO!" : "FIM DE JOGO!";

    // Atualiza mensagens baseadas na vitória ou perda de vida
    if (isVictory) {
        resultTitle.textContent = "VITÓRIA! GÊNIO DO CINEMA!";
        resultMessage.innerHTML = `Você acertou **${score}** de **${totalQuestions}** perguntas!`;
    } else {
        resultTitle.textContent = "FIM DE JOGO! TENTE NOVAMENTE.";
        resultMessage.innerHTML = `Você perdeu todas as vidas. Pontuação final: **${score}**`;
    }
    
    // Exibe o overlay de resultado
    resultOverlay.classList.remove('hidden');
}


// 6. Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    // Garante que a seleção de dificuldade está visível no início
    livesDisplay.textContent = '--';
    questionNumberDisplay.textContent = '0 / 50';
    
    // O start agora é feito pelos botões de dificuldade (onclick no HTML)
    nextButton.addEventListener('click', goToNextQuestion);
    
    restartButton.addEventListener('click', () => {
        // Ao clicar em Jogar Novamente, volta para a tela de seleção
        resultOverlay.classList.add('hidden');
        questionText.textContent = "Selecione um nível de dificuldade para começar!";
        difficultySelection.classList.remove('hidden');
        livesDisplay.textContent = '--';
        questionNumberDisplay.textContent = '0 / 50';
        scoreDisplay.textContent = '0';
    });
});