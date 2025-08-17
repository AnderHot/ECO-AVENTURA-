const questionsByCategory = {
    reciclaje: [
        {
            question: "¿Qué debemos hacer con el plástico y el papel?",
            options: ["Botarlo a la basura común", "Reciclarlo", "Quemarlo"],
            answer: "Reciclarlo"
        },
        {
            question: "¿Qué color de contenedor se usa para el vidrio?",
            options: ["Azul", "Amarillo", "Verde"],
            answer: "Verde"
        },
        {
            question: "¿Qué material no se puede reciclar?",
            options: ["El cartón", "Las botellas de plástico", "Los pañales usados"],
            answer: "Los pañales usados"
        },
        {
            question: "El contenedor de color amarillo es para...",
            options: ["Papel y cartón", "Envases de plástico y metal", "Vidrio"],
            answer: "Envases de plástico y metal"
        },
        {
            question: "Antes de reciclar una botella, ¿qué es importante hacer?",
            options: ["Llenarla de agua", "Lavarla y secarla", "Pintarla de colores"],
            answer: "Lavarla y secarla"
        },
        {
            question: "¿Qué tipo de envase va en el contenedor azul?",
            options: ["Botellas de vidrio", "Latas de refresco", "Cajas de cartón y papel"],
            answer: "Cajas de cartón y papel"
        }
    ],
    agua: [
        {
            question: "¿Cómo podemos ahorrar agua en casa?",
            options: ["Dejar el grifo abierto", "Tomar duchas largas", "Cerrar el grifo mientras te lavas los dientes"],
            answer: "Cerrar el grifo mientras te lavas los dientes"
        },
        {
            question: "¿Por qué es importante no contaminar los ríos?",
            options: ["Para que la basura flote", "Para que los animales puedan beber agua limpia", "Para que el agua se ponga de colores"],
            answer: "Para que los animales puedan beber agua limpia"
        },
        {
            question: "¿Cómo se llama el proceso en el que el agua de los ríos sube a las nubes?",
            options: ["Evaporación", "Congelación", "Inundación"],
            answer: "Evaporación"
        },
        {
            question: "Cuando llueve, ¿de dónde viene el agua?",
            options: ["Del mar", "De las nubes", "De los ríos"],
            answer: "De las nubes"
        },
        {
            question: "El 70% de la Tierra está cubierta por agua, pero la mayoría es...",
            options: ["Agua dulce para beber", "Agua salada", "Hielo"],
            answer: "Agua salada"
        }
    ],
    plantas: [
        {
            question: "¿Qué es importante plantar para ayudar al medio ambiente?",
            options: ["Árboles", "Basura", "Plástico"],
            answer: "Árboles"
        },
        {
            question: "¿Qué necesitan las plantas para vivir?",
            options: ["Dulces y refrescos", "Agua y luz del sol", "Juguetes"],
            answer: "Agua y luz del sol"
        },
        {
            question: "¿Qué producen las plantas que nosotros necesitamos para respirar?",
            options: ["Agua", "Comida", "Oxígeno"],
            answer: "Oxígeno"
        },
        {
            question: "¿De dónde toman sus nutrientes las plantas?",
            options: ["Del aire", "Del sol", "De la tierra"],
            answer: "De la tierra"
        },
        {
            question: "¿Qué parte de la planta está debajo de la tierra?",
            options: ["Las hojas", "La raíz", "El tallo"],
            answer: "La raíz"
        }
    ],
    animales: [
        {
            question: "¿Por qué es importante proteger a los animales en peligro de extinción?",
            options: ["Porque son aburridos", "Porque cada uno es importante para el equilibrio del ecosistema", "Porque nos dan miedo"],
            answer: "Porque cada uno es importante para el equilibrio del ecosistema"
        },
        {
            question: "¿Qué animal es un símbolo del peligro para los osos polares?",
            options: ["El calentamiento global", "Los leones", "Los delfines"],
            answer: "El calentamiento global"
        },
        {
            question: "¿Qué no debemos hacer cuando vemos un animal salvaje?",
            options: ["Tomarle una foto desde lejos", "Correr hacia él para tocarlo", "Observarlo en silencio"],
            answer: "Correr hacia él para tocarlo"
        },
        {
            question: "¿Dónde viven los animales marinos?",
            options: ["En la tierra", "En el aire", "En el mar y el océano"],
            answer: "En el mar y el océano"
        },
        {
            question: "Muchos plásticos en el océano son peligrosos para los animales porque...",
            options: ["Se ven feos", "Se los comen o se enredan en ellos", "No los dejan nadar"],
            answer: "Se los comen o se enredan en ellos"
        }
    ],
    energia: [
        {
            question: "¿Cuál es una energía limpia y renovable?",
            options: ["La energía de un coche", "La energía del sol", "La energía de la basura"],
            answer: "La energía del sol"
        },
        {
            question: "¿Qué podemos hacer para ahorrar energía en casa?",
            options: ["Dejar las luces encendidas", "Usar bombillas de bajo consumo", "Dejar la televisión prendida sin verla"],
            answer: "Usar bombillas de bajo consumo"
        },
        {
            question: "La energía que se obtiene del viento se llama...",
            options: ["Energía solar", "Energía eólica", "Energía de vapor"],
            answer: "Energía eólica"
        },
        {
            question: "Un aparato eléctrico que gasta mucha energía es...",
            options: ["Una bombilla LED", "Un cargador de celular", "Un aire acondicionado"],
            answer: "Un aire acondicionado"
        },
        {
            question: "¿Qué tipo de transporte ayuda a cuidar el medio ambiente?",
            options: ["El coche", "El avión", "La bicicleta"],
            answer: "La bicicleta"
        }
    ]
};




const categoryScreen = document.getElementById('category-screen');
const gameScreen = document.getElementById('game-screen');
const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const optionsBtns = document.querySelectorAll('.option-btn');
const scoreEl = document.getElementById('score');
const feedbackEl = document.getElementById('feedback');
const categoryBtns = document.querySelectorAll('.category-btn');
const backBtn = document.getElementById('back-btn');


const hoverAudio = document.getElementById('hover-audio');
const clickAudio = document.getElementById('click-audio');
const correctAudio = document.getElementById('correct-audio');
const wrongAudio = document.getElementById('wrong-audio');
const backgroundMusic = document.getElementById('background-music');


let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let isMusicStarted = false; 


function playSound(audioElement) {
    if (audioElement && typeof audioElement.play === 'function') {
        audioElement.currentTime = 0;
        audioElement.play().catch(error => console.log("Error al reproducir audio:", error));
    }
}


function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startGame(category) {
    categoryScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    currentQuestions = shuffleArray([...questionsByCategory[category]]);
    currentQuestionIndex = 0;
    score = 0;
    scoreEl.textContent = "Puntaje: 0";
    loadQuestion();
}

function goBackToCategories() {
    gameScreen.classList.add('hidden');
    categoryScreen.classList.remove('hidden');
}

function loadQuestion() {
    questionEl.classList.remove('fade-in');
    optionsContainer.classList.remove('fade-in');

    if (currentQuestionIndex < currentQuestions.length) {
        const currentQuestion = currentQuestions[currentQuestionIndex];
        setTimeout(() => {
            questionEl.textContent = currentQuestion.question;
            questionEl.classList.add('fade-in');
            optionsContainer.classList.add('fade-in');

            const shuffledOptions = shuffleArray([...currentQuestion.options]);
            const optionLetters = ['A', 'B', 'C'];

            optionsBtns.forEach((btn, index) => {
                btn.innerHTML = `<span class="option-letter">${optionLetters[index]}</span><span class="option-text">${shuffledOptions[index]}</span>`;
                btn.dataset.answer = shuffledOptions[index];
                btn.disabled = false;
                btn.className = 'option-btn';
                btn.onclick = () => checkAnswer(btn, currentQuestion.answer);
                btn.style.display = 'flex';
            });
            feedbackEl.textContent = '';
        }, 100);
    } else {
        questionEl.textContent = "¡Juego terminado! Tu puntaje final es " + score + ".";
        optionsBtns.forEach(btn => btn.style.display = 'none');
        feedbackEl.textContent = "¡Gracias por jugar! Puedes regresar y elegir otra categoría.";
    }
}

function checkAnswer(selectedButton, correctAnswer) {
    playSound(clickAudio);
    optionsBtns.forEach(btn => btn.disabled = true);
    
    const selectedAnswer = selectedButton.dataset.answer;

    if (selectedAnswer === correctAnswer) {
        playSound(correctAudio);
        score += 10;
        scoreEl.textContent = "Puntaje: " + score;
        feedbackEl.textContent = "¡Correcto! ✅";
        scoreEl.classList.add('score-updated');
        setTimeout(() => scoreEl.classList.remove('score-updated'), 500);
        selectedButton.classList.add('correct');
    } else {
        playSound(wrongAudio);
        feedbackEl.textContent = `Incorrecto. ❌ La respuesta era: ${correctAnswer}`;
        selectedButton.classList.add('wrong');
        const correctBtn = Array.from(optionsBtns).find(btn => btn.dataset.answer === correctAnswer);
        if (correctBtn) {
            correctBtn.classList.add('correct');
        }
    }

    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 2500);
}


categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
       
        if (!isMusicStarted) {
            backgroundMusic.play().catch(error => {
                console.error("La música de fondo no pudo iniciarse:", error);
            });
            isMusicStarted = true;
        }
    

        playSound(clickAudio);
        const category = btn.dataset.category;
        startGame(category);
    });
});

backBtn.addEventListener('click', () => {
    playSound(clickAudio);
    goBackToCategories();
});

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', () => playSound(hoverAudio));
});