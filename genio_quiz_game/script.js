// --- Jogo 8: Inteligente ou Desinteligente - LÓGICA FINAL (PEGADINHA COM ?) ---

// 1. Array de 50 Perguntas (Texto das especiais restaurado/melhorado)
const quizQuestions = [
    // 1. Normal
    { id: 1, question: "Qual planeta é conhecido como “Planeta Vermelho”?", answers: ["Vênus", "Marte", "Júpiter", "Saturno"], correctAnswer: "Marte" },
    // 2. Normal
    { id: 2, question: "Quanto é 9 × 7?", answers: ["56", "64", "63", "72"], correctAnswer: "63" },
    // 3. ESPECIAL (Texto atualizado)
    { id: 3, question: "Qual é o número desta questão?", answers: ["10", "3", "33", "300"], correctAnswer: "3", type: 'special' },
    // 4. Normal
    { id: 4, question: "Qual é o maior oceano do mundo?", answers: ["Índico", "Atlântico", "Pacífico", "Ártico"], correctAnswer: "Pacífico" },
    // 5. Normal
    { id: 5, question: "Qual país venceu a Copa de 2002?", answers: ["Alemanha", "Brasil", "França", "Argentina"], correctAnswer: "Brasil" },
    // 6. Normal
    { id: 6, question: "Qual é o metal líquido em temperatura ambiente?", answers: ["Ferro", "Mercúrio", "Alumínio", "Prata"], correctAnswer: "Mercúrio" },
    // 7. Normal
    { id: 7, question: "Quem pintou “Mona Lisa”?", answers: ["Michelangelo", "Leonardo da Vinci", "Van Gogh", "Picasso"], correctAnswer: "Leonardo da Vinci" },
    // 8. Normal
    { id: 8, question: "Qual é a capital da Espanha?", answers: ["Madri", "Lisboa", "Barcelona", "Roma"], correctAnswer: "Madri" },
    // 9. Normal
    { id: 9, question: "Qual é a fórmula da água?", answers: ["CO₂", "H₂O", "O₂", "H₂"], correctAnswer: "H₂O" },
    // 10. Normal
    { id: 10, question: "Quanto é √144?", answers: ["10", "12", "14", "16"], correctAnswer: "12" },
    // 11. ESPECIAL (Texto atualizado)
    { id: 11, question: "Qual é o número desta questão?", answers: ["1", "11", "111", "110"], correctAnswer: "11", type: 'special' },
    // 12. Normal
    { id: 12, question: "Qual país é conhecido como “Terra do Sol Nascente”?", answers: ["China", "Japão", "Índia", "Coreia"], correctAnswer: "Japão" },
    // 13. Normal
    { id: 13, question: "Quanto é 5! (fatorial)?", answers: ["120", "24", "60", "100"], correctAnswer: "120" },
    // 14. Normal
    { id: 14, question: "O que os vegetais produzem na fotossíntese?", answers: ["Ferro", "Oxigênio", "Petróleo", "Nitrogênio"], correctAnswer: "Oxigênio" },
    // 15. Normal
    { id: 15, question: "Qual o menor país do mundo?", answers: ["Mônaco", "Vaticano", "Malta", "Andorra"], correctAnswer: "Vaticano" },
    // 16. Normal
    { id: 16, question: "Qual é o idioma mais falado no mundo?", answers: ["Inglês", "Hindi", "Mandarim", "Espanhol"], correctAnswer: "Mandarim" },
    // 17. Normal
    { id: 17, question: "Em que continente fica o Egito?", answers: ["Europa", "Oceania", "África", "América"], correctAnswer: "África" },
    // 18. Normal
    { id: 18, question: "Quantos segundos tem uma hora?", answers: ["3600", "3200", "3000", "3650"], correctAnswer: "3600" },
    // 19. Normal
    { id: 19, question: "Que animal é símbolo da WWF?", answers: ["Tigre", "Panda", "Golfinho", "Águia"], correctAnswer: "Panda" },
    // 20. Normal
    { id: 20, question: "Quem escreveu “Dom Quixote”?", answers: ["Shakespeare", "Cervantes", "Fernando Pessoa", "José de Alencar"], correctAnswer: "Cervantes" },
    // 21. Normal
    { id: 21, question: "Qual é o maior animal do planeta?", answers: ["Elefante", "Baleia-Azul", "Tubarão-Branco", "Girafa"], correctAnswer: "Baleia-Azul" },
    // 22. ESPECIAL (Texto atualizado)
    { id: 22, question: "Qual é o número desta questão?", answers: ["22", "2", "202", "220"], correctAnswer: "22", type: 'special' },
    // 23. Normal
    { id: 23, question: "Qual gás os seres humanos exalam?", answers: ["Oxigênio", "Hidrogênio", "CO₂", "Hélio"], correctAnswer: "CO₂" },
    // 24. Normal
    { id: 24, question: "Qual é o maior deserto do mundo?", answers: ["Saara", "Gobi", "Antártida", "Kalahari"], correctAnswer: "Antártida" },
    // 25. Normal
    { id: 25, question: "Qual é o símbolo químico do ouro?", answers: ["Ag", "Au", "Fe", "Hg"], correctAnswer: "Au" },
    // 26. Normal
    { id: 26, question: "Qual é o maior mamífero terrestre?", answers: ["Elefante", "Hipopótamo", "Rinoceronte", "Búfalo"], correctAnswer: "Elefante" },
    // 27. Normal
    { id: 27, question: "Quem criou o personagem Mickey?", answers: ["Stan Lee", "Walt Disney", "Jim Henson", "Matt Groening"], correctAnswer: "Walt Disney" },
    // 28. Normal
    { id: 28, question: "Quanto é 2³?", answers: ["6", "8", "10", "12"], correctAnswer: "8" },
    // 29. Normal
    { id: 29, question: "Qual é o maior estado do Brasil?", answers: ["Amazonas", "Pará", "Mato Grosso", "Bahia"], correctAnswer: "Amazonas" },
    // 30. Normal
    { id: 30, question: "Qual é o idioma oficial do Egito?", answers: ["Árabe", "Inglês", "Egípcio", "Persa"], correctAnswer: "Árabe" },
    // 31. Normal
    { id: 31, question: "Qual é o país mais populoso da Terra?", answers: ["China", "Índia", "EUA", "Indonésia"], correctAnswer: "Índia" },
    // 32. Normal
    { id: 32, question: "Quanto é 15 × 4?", answers: ["50", "60", "55", "45"], correctAnswer: "60" },
    // 33. Normal
    { id: 33, question: "A sigla “CPU” significa?", answers: ["Central Processing Unit", "Computer Print Unit", "Control Program Utility", "Core Programming Unit"], correctAnswer: "Central Processing Unit" },
    // 34. Normal
    { id: 34, question: "Qual destes animais bota ovos?", answers: ["Baleia", "Ornitorrinco", "Golfinho", "Elefante"], correctAnswer: "Ornitorrinco" },
    // 35. Normal
    { id: 35, question: "Qual desses é um continente?", answers: ["Índia", "Europa", "México", "Chile"], correctAnswer: "Europa" },
    // 36. Normal
    { id: 36, question: "Em que ano começou a 2ª Guerra Mundial?", answers: ["1914", "1939", "1945", "1960"], correctAnswer: "1939" },
    // 37. ESPECIAL (Texto atualizado)
    { id: 37, question: "Qual é o número desta questão?", answers: ["3", "37", "333", "73"], correctAnswer: "37", type: 'special' },
    // 38. Normal
    { id: 38, question: "Quanto é 100 ÷ 4?", answers: ["20", "25", "30", "15"], correctAnswer: "25" },
    // 39. Normal
    { id: 39, question: "Qual gás compõe a maior parte da atmosfera?", answers: ["Oxigênio", "Nitrogênio", "Argônio", "Hélio"], correctAnswer: "Nitrogênio" },
    // 40. Normal
    { id: 40, question: "Qual é a montanha mais alta da Terra?", answers: ["K2", "Everest", "Kilimanjaro", "Makalu"], correctAnswer: "Everest" },
    // 41. Normal
    { id: 41, question: "Qual é o maior planeta do Sistema Solar?", answers: ["Terra", "Júpiter", "Marte", "Urano"], correctAnswer: "Júpiter" },
    // 42. Normal
    { id: 42, question: "Qual destes animais é um réptil?", answers: ["Salamandra", "Tartaruga", "Golfinho", "Rã"], correctAnswer: "Tartaruga" },
    // 43. Normal
    { id: 43, question: "Qual é o resultado de 11 × 11?", answers: ["111", "132", "121", "101"], correctAnswer: "121" },
    // 44. Normal
    { id: 44, question: "Quem descobriu o Brasil?", answers: ["Cabral", "Colombo", "Américo Vespúcio", "Vasco da Gama"], correctAnswer: "Cabral" },
    // 45. Normal
    { id: 45, question: "O que mede a temperatura?", answers: ["Régua", "Termômetro", "Bússola", "Wattímetro"], correctAnswer: "Termômetro" },
    // 46. Normal
    { id: 46, question: "Qual é a capital do Canadá?", answers: ["Toronto", "Montreal", "Vancouver", "Ottawa"], correctAnswer: "Ottawa" },
    // 47. Normal
    { id: 47, question: "Que país inventou o sushi?", answers: ["Japão", "China", "Coreia", "Vietnã"], correctAnswer: "Japão" },
    // 48. Normal
    { id: 48, question: "O que produz som?", answers: ["Trepidação", "Silêncio", "Vibração", "Inércia"], correctAnswer: "Vibração" },
    // 49. ESPECIAL (Texto atualizado)
    { id: 49, question: "Qual é o número desta questão?", answers: ["94", "49", "490", "9"], correctAnswer: "49", type: 'special' },
    // 50. Normal
    { id: 50, question: "Qual é o único satélite natural da Terra?", answers: ["Fobos", "Lua", "Io", "Europa"], correctAnswer: "Lua" }
];

// 2. Variáveis de Estado
let currentQuestionIndex = 0;
let lives = 1; 
let isGameActive = false;
let score = 0;

// 3. Elementos da Interface (MANTIDOS)
const questionNumberDisplay = document.getElementById('question-number');
const livesDisplay = document.getElementById('lives-display');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const startButton = document.getElementById('start-button');
const resultOverlay = document.getElementById('result-overlay');
const restartButton = document.getElementById('restart-button');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');


// 4. Funções de Controle de UI (MANTIDAS)
function updateUI() {
    // Apenas atualiza as vidas, pois a numeração da questão será controlada em loadQuestion
    livesDisplay.textContent = lives;
    if (lives <= 0 && isGameActive) {
        gameOver(false);
    }
}

// 5. Lógica Principal do Jogo
function startGame() {
    isGameActive = true;
    currentQuestionIndex = 0;
    lives = 1; 
    score = 0;
    resultOverlay.classList.add('hidden');
    startButton.style.display = 'none';

    updateUI();
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
        gameOver(true); 
        return;
    }

    const question = quizQuestions[currentQuestionIndex];
    const isSpecial = question.type === 'special'; // Checa se é questão especial

    questionText.textContent = question.question;
    
    // NOVIDADE: Lógica para esconder o número da questão no contador
    if (isSpecial) {
        questionNumberDisplay.textContent = `? / ${quizQuestions.length}`;
    } else {
        questionNumberDisplay.textContent = `${currentQuestionIndex + 1} / ${quizQuestions.length}`;
    }

    answersContainer.innerHTML = ''; 
    
    const shuffledAnswers = [...question.answers].sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer;
        button.classList.add('answer-button');
        
        // Mantido sem destaque para a pegadinha
        
        button.onclick = () => checkAnswer(answer, question); 
        answersContainer.appendChild(button);
    });
}

function checkAnswer(selectedAnswer, question) {
    if (!isGameActive) return;

    let isCorrect = false;

    // Lógica da Pegadinha: se for especial, a resposta é o ID
    if (question.type === 'special') {
        isCorrect = (selectedAnswer === String(question.id));
    } else {
        isCorrect = (selectedAnswer === question.correctAnswer);
    }

    if (isCorrect) {
        score++;
        currentQuestionIndex++;
        
        questionText.classList.add('correct-feedback');
        setTimeout(() => {
            questionText.classList.remove('correct-feedback');
            loadQuestion();
        }, 300); 
        
    } else {
        lives--;
        
        questionText.classList.add('incorrect-feedback');
        setTimeout(() => {
            questionText.classList.remove('incorrect-feedback');
            updateUI(); 
        }, 500);
    }
}

function gameOver(isVictory) {
    isGameActive = false;
    answersContainer.innerHTML = ''; 
    questionText.textContent = isVictory ? "TESTE CONCLUÍDO!" : "FIM DE JOGO!";
    
    if (isVictory) {
        resultTitle.textContent = "PARABÉNS! VOCÊ É INTELIGENTE!";
        resultMessage.innerHTML = `Você passou em ${score} de ${quizQuestions.length} questões!`;
        resultTitle.style.color = '#00ffc8'; 
        restartButton.textContent = "TENTAR NOVAMENTE";
    } else {
        resultTitle.textContent = "FIM DE JOGO! VOCÊ É DESINTELIGENTE...";
        resultMessage.innerHTML = `Muito Ruim! Você acertou ${score} questões.`;
        resultTitle.style.color = '#ff3366'; 
        restartButton.textContent = "COMEÇAR DENOVO";
    }

    resultOverlay.classList.remove('hidden');
}


// 6. Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
});

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);