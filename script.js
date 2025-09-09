const sentences = [
    "壊すことを、美しく。",
    "問われるのは、想像力",
    "「つくる」ことを極めた会社にしか、つくれないものがあるように、「壊す」ことを極めた会社にしか、壊せないものがあります。",
    "べステラはプラントの解体を突き詰め、独創的な「技」を磨き上げてきた会社。",
    "ただ単に壊すだけではなく、効率を考え、環境のことを考え、人と地球にベストな「技」で応えていく。",
    "道を極めた私たちが可能にするのは、理にかなった美しい解体です。",
    "脱炭素が「壊し」を変えた。",
    "他社に追随を許さないべステラの解体技術",
    "あらゆる現場にベストなシナリオを。",
    "サステナブルな解体を、あたりまえに。"
];

const sentenceDisplay = document.getElementById('sentence-display');
const inputArea = document.getElementById('input-area');
const feedback = document.getElementById('feedback');
const startButton = document.getElementById('start-button');

let currentSentenceIndex = 0;
let gameActive = false;

function startGame() {
    gameActive = true;
    startButton.style.display = 'none';
    inputArea.style.display = 'block';
    inputArea.value = '';
    inputArea.focus();
    feedback.textContent = '';
    currentSentenceIndex = 0;
    loadSentence();
}

function loadSentence() {
    if (currentSentenceIndex >= sentences.length) {
        endGame();
        return;
    }
    sentenceDisplay.textContent = sentences[currentSentenceIndex];
    inputArea.value = '';
}

function checkInput() {
    if (!gameActive) return;

    const currentSentence = sentences[currentSentenceIndex];
    const typedValue = inputArea.value;

    if (typedValue === currentSentence) {
        feedback.textContent = '正解！';
        feedback.className = 'correct';
        currentSentenceIndex++;
        setTimeout(() => {
            feedback.textContent = '';
            loadSentence();
        }, 800);
    } else {
        // Provide real-time feedback by highlighting the correct part
        let correctPart = '';
        for(let i = 0; i < typedValue.length; i++) {
            if (typedValue[i] === currentSentence[i]) {
                correctPart += typedValue[i];
            } else {
                break;
            }
        }
        
        if (typedValue.length > 0 && typedValue !== correctPart) {
             feedback.textContent = '入力ミスがあります';
             feedback.className = 'incorrect';
        } else {
             feedback.textContent = '';
        }
    }
}

function endGame() {
    gameActive = false;
    sentenceDisplay.textContent = 'ゲームクリア！おめでとうございます！';
    inputArea.style.display = 'none';
    startButton.textContent = 'もう一度プレイ';
    startButton.style.display = 'block';
}

startButton.addEventListener('click', startGame);
inputArea.addEventListener('input', checkInput);

// Initially hide the input area
inputArea.style.display = 'none';
