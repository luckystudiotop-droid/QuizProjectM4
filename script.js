// Cкопіюй код з минулого уроку
document.addEventListener('DOMContentLoaded', () => {

    // Завдання 2 - Створи власну базу запитань
    const country_questions = [
    {
        question: "Яка країна має найбільшу кількість населення у світі?",
        answers: ["Індія", "Китай", "США", "Індонезія"],
        correct: 0, // Індія
    },
    {
        question: "В якій країні розташована відома Ейфелева вежа?",
        answers: ["Італія", "Іспанія", "Франція", "Німеччина"],
        correct: 2, // Франція
    },
    {
        question: "Яка країна є батьківщиною піци та пасти?",
        answers: ["Греція", "Італія", "Франція", "Мексика"],
        correct: 1, // Італія
    },
    {
        question: "Яка країна розташована на двох континентах одночасно?",
        answers: ["Єгипет", "Туреччина", "Панама", "Японія"],
        correct: 1, // Туреччина
    },
];

const city_questions = [
    {
        question: "Яке місто є столицею Великої Британії?",
        answers: ["Париж", "Лондон", "Берлін", "Рим"],
        correct: 1, // Лондон
    },
    {
        question: "Столицею якої країни є місто Варшава?",
        answers: ["Польща", "Чехія", "Словаччина", "Литва"],
        correct: 0, // Польща
    },
    {
        question: "Яке місто є столицею Сполучених Штатів Америки?",
        answers: ["Нью-Йорк", "Вашингтон", "Лос-Анджелес", "Чикаго"],
        correct: 1, // Вашингтон
    },
    {
        question: "Столицею якої країни є місто Рим?",
        answers: ["Іспанія", "Греція", "Італія", "Португалія"],
        correct: 2, // Італія
    },
];

const geography_questions = [
    {
        question: "Який океан є найбільшим на планеті?",
        answers: ["Атлантичний", "Індійський", "Тихий", "Північний Льодовитий"],
        correct: 2, // Тихий
    },
    {
        question: "Яка гора є найвищою у світі?",
        answers: ["Кіліманджаро", "Еверест", "Монблан", "Говерла"],
        correct: 1, // Еверест
    },
    {
        question: "На якому материку розташована річка Амазонка?",
        answers: ["Африка", "Південна Америка", "Азія", "Північна Америка"],
        correct: 1, // Південна Америка
    },
    {
        question: "Який континент є найхолоднішим на Землі?",
        answers: ["Антарктида", "Євразія", "Північна Америка", "Австралія"],
        correct: 0, // Антарктида
    },
];
    // Завдання 3 - Створи змінні для роботи
    let questions = []
    let currentTheme = ''
    const startScreen = document.querySelector('#start-screen')
    const quizScreen = document.querySelector('#quiz-screen')
    const resultScreen = document.querySelector("#result-screen")
    const topicButtons = document.querySelectorAll('#topic-btn')
    const restartBtn = document.querySelector('#restart-btn')
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');
    const scoreBar = document.querySelector('#score-display')
    const resultText = document.querySelector('#result-text')
    const timerDisplay = document.querySelector('#timer')
    let questionIndex = 0;
    let score = 0;
    let interval
    let timer = 15

    // Завдання 4 - Відображення запитання - функція showQuestion()
    function showQuestion(question) {
        
        clearInterval(interval)
        startTime()
        answersContainer.innerHTML = '';
        questionText.innerText = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.innerText = question.answers[i];
            button.classList.add('answer-btn');
            // Завдання 5 - Перевірка відповіді
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);

        }
    }
    
    function nextQuestion(){
        questionIndex++
        if (questionIndex < questions.length){
            showQuestion(questions[questionIndex])
        }else{
            showResult()
        }
    }

    // Завдання 5 - Перевірка відповіді
    function checkAnswer(button, i) {
        if (i == questions[questionIndex].correct) {
            score++;
            button.classList.add('correct')
            scoreBar.innerHTML = `Бали ${score}`
        } else {
            button.classList.add('wrong')
        }
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true    
        })
        
        setTimeout(nextQuestion, 1000)
    }
    
    function showResult(){
       const accuracy = Math.round((score / questions.length) * 100)
       quizScreen.classList.add('hide')
       resultScreen.classList.remove('hide')
       resultText.innerText = `Твій результат: ${score} з ${questions.length} (${accuracy}%)`
    }
    topicButtons.forEach(btn => {
        btn.addEventListener('click', () =>{
        const theme = btn.getAttribute('data-topic')
        startGame(theme)
        })
    })
    
    function startGame(theme){
        currentTheme = theme
        if(theme == 'country'){
            questions = country_questions;
        } else if(theme == 'city'){
            questions = city_questions;
        } else if(theme == 'geography'){
            questions = geography_questions 
        }
        startScreen.classList.add('hide')
        resultScreen.classList.add('hide')
        quizScreen.classList.remove('hide')
        score = 0
        scoreBar.innerHTML = `Бали ${score}`
        questionIndex = 0
        showQuestion(questions[questionIndex])
    }
    
    function startTime(){
        timer = 15
        timerDisplay.innerText = `Час: ${timer}`
        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`
            if (timer <= 0){
                clearInterval(interval)
                nextQuestion()
            }
        }, 1000)
    }
    restartBtn.addEventListener('click', () => {
        startGame();
        resultScreen.classList.add('hide')
    })

})