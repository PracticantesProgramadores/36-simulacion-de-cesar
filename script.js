// Funciones para el modal personalizado
function showModal(title, message) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMessage').textContent = message;
    document.getElementById('customModal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('customModal').classList.add('hidden');
}

// Base de datos de palabras por grado
const palabrasPorGrado = {
    1: {
        palabras: ['sol', 'casa', 'gato', 'mesa', 'mama', 'agua', 'escuela', 'arbol', 'nino', 'perro', 'pan', 'cama'],
        categorias: {
            'sol': 'Naturaleza',
            'casa': 'Hogar',
            'gato': 'Animales',
            'mesa': 'Muebles',
            'mama': 'Familia',
            'agua': 'Naturaleza',
            'escuela': 'Educacion',
            'arbol': 'Naturaleza',
            'nino': 'Personas',
            'perro': 'Animales',
            'pan': 'Alimentos',
            'cama': 'Muebles'
        }
    },
    2: {
        palabras: ['planeta', 'numero', 'lectura', 'libro', 'matematica', 'animal', 'planta', 'color', 'musica', 'deporte', 'amigo', 'hora'],
        categorias: {
            'planeta': 'Ciencias',
            'numero': 'Matematicas',
            'lectura': 'Lenguaje',
            'libro': 'Literatura',
            'matematica': 'Matematicas',
            'animal': 'Ciencias',
            'planta': 'Naturaleza',
            'color': 'Arte',
            'musica': 'Arte',
            'deporte': 'Educacion Fisica',
            'amigo': 'Relaciones',
            'hora': 'Tiempo'
        }
    },
    3: {
        palabras: ['dinosaurio', 'volcan', 'oceano', 'montana', 'continente', 'tecnologia', 'computadora', 'escritor', 'pintor', 'medico', 'agricultor', 'ingeniero'],
        categorias: {
            'dinosaurio': 'Ciencias',
            'volcan': 'Geografia',
            'oceano': 'Geografia',
            'montana': 'Geografia',
            'continente': 'Geografia',
            'tecnologia': 'Tecnologia',
            'computadora': 'Tecnologia',
            'escritor': 'Profesiones',
            'pintor': 'Profesiones',
            'medico': 'Profesiones',
            'agricultor': 'Profesiones',
            'ingeniero': 'Profesiones'
        }
    },
    4: {
        palabras: ['fraccion', 'mapa', 'rio', 'historia', 'cultura', 'tradicion', 'economia', 'comercio', 'agricultura', 'manufactura', 'reciclar', 'energia'],
        categorias: {
            'fraccion': 'Matematicas',
            'mapa': 'Geografia',
            'rio': 'Geografia',
            'historia': 'Sociales',
            'cultura': 'Sociales',
            'tradicion': 'Cultura',
            'economia': 'Sociales',
            'comercio': 'Economia',
            'agricultura': 'Economia',
            'manufactura': 'Economia',
            'reciclar': 'Ecologia',
            'energia': 'Fisica'
        }
    },
    5: {
        palabras: ['democracia', 'ecosistema', 'ecuacion', 'independencia', 'celula', 'geografia', 'meridiano', 'latitud', 'longitud', 'colonizacion', 'imperialismo', 'revolucion'],
        categorias: {
            'democracia': 'Politica',
            'ecosistema': 'Biologia',
            'ecuacion': 'Matematicas',
            'independencia': 'Historia',
            'celula': 'Biologia',
            'geografia': 'Geografia',
            'meridiano': 'Geografia',
            'latitud': 'Geografia',
            'longitud': 'Geografia',
            'colonizacion': 'Historia',
            'imperialismo': 'Historia',
            'revolucion': 'Historia'
        }
    },
    6: {
        palabras: ['fotosintesis', 'respiracion', 'mitocondria', 'ribosoma', 'mitosis', 'osmosis', 'homeostasis', 'metabolismo', 'evolucion', 'adaptacion', 'biodiversidad', 'sostenible'],
        categorias: {
            'fotosintesis': 'Biologia',
            'respiracion': 'Biologia',
            'mitocondria': 'Celula',
            'ribosoma': 'Celula',
            'mitosis': 'Genetica',
            'osmosis': 'Quimica',
            'homeostasis': 'Fisiologia',
            'metabolismo': 'Bioquimica',
            'evolucion': 'Biologia',
            'adaptacion': 'Ecologia',
            'biodiversidad': 'Ecologia',
            'sostenible': 'Ecologia'
        }
    },
    7: {
        palabras: ['trigonometria', 'angulo', 'geometria', 'perimetro', 'circunferencia', 'densidad', 'presion', 'velocidad', 'aceleracion', 'gravedad', 'magnitud', 'vector'],
        categorias: {
            'trigonometria': 'Matematicas',
            'angulo': 'Geometria',
            'geometria': 'Matematicas',
            'perimetro': 'Geometria',
            'circunferencia': 'Geometria',
            'densidad': 'Fisica',
            'presion': 'Fisica',
            'velocidad': 'Fisica',
            'aceleracion': 'Fisica',
            'gravedad': 'Fisica',
            'magnitud': 'Fisica',
            'vector': 'Matematicas'
        }
    },
    8: {
        palabras: ['movimiento', 'fuerza', 'energia', 'trabajo', 'potencia', 'calor', 'temperatura', 'electricidad', 'magnetismo', 'onda', 'frecuencia', 'amplitud'],
        categorias: {
            'movimiento': 'Fisica',
            'fuerza': 'Fisica',
            'energia': 'Fisica',
            'trabajo': 'Fisica',
            'potencia': 'Fisica',
            'calor': 'Termodinamica',
            'temperatura': 'Termodinamica',
            'electricidad': 'Fisica',
            'magnetismo': 'Fisica',
            'onda': 'Fisica',
            'frecuencia': 'Fisica',
            'amplitud': 'Fisica'
        }
    },
    9: {
        palabras: ['constitucion', 'ciudadania', 'derechos', 'deberes', 'sufragio', 'representacion', 'monarquia', 'republica', 'federalismo', 'centralismo', 'autonomia', 'soberania'],
        categorias: {
            'constitucion': 'Derecho',
            'ciudadania': 'Civismo',
            'derechos': 'Civismo',
            'deberes': 'Civismo',
            'sufragio': 'Politica',
            'representacion': 'Politica',
            'monarquia': 'Gobierno',
            'republica': 'Gobierno',
            'federalismo': 'Politica',
            'centralismo': 'Politica',
            'autonomia': 'Derecho',
            'soberania': 'Derecho'
        }
    },
    10: {
        palabras: ['fotosintesis', 'constitucion', 'trigonometria', 'metabolismo', 'probabilidad', 'estadistica', 'variable', 'logaritmo', 'exponencial', 'derivada', 'integral', 'relatividad'],
        categorias: {
            'fotosintesis': 'Biologia',
            'constitucion': 'Derecho',
            'trigonometria': 'Matematicas',
            'metabolismo': 'Biologia',
            'probabilidad': 'Estadistica',
            'estadistica': 'Matematicas',
            'variable': 'Matematicas',
            'logaritmo': 'Matematicas',
            'exponencial': 'Matematicas',
            'derivada': 'Calculo',
            'integral': 'Calculo',
            'relatividad': 'Fisica'
        }
    },
    11: {
        palabras: ['entropia', 'cuantica', 'dualidad', 'superposicion', 'interferencia', 'espacio-tiempo', 'radiacion', 'gravitacion', 'acelerador', 'antimateria', 'singularidad', 'horizonte'],
        categorias: {
            'entropia': 'Termodinamica',
            'cuantica': 'Fisica',
            'dualidad': 'Fisica',
            'superposicion': 'Mecanica Cuantica',
            'interferencia': 'Ondas',
            'espacio-tiempo': 'Relatividad',
            'radiacion': 'Fisica',
            'gravitacion': 'Fisica',
            'acelerador': 'Fisica',
            'antimateria': 'Particulas',
            'singularidad': 'Astrofisica',
            'horizonte': 'Astrofisica'
        }
    }
};

// Variables globales del juego
let gameState = {
    currentGrade: null,
    secretWord: '',
    guessedLetters: [],
    wrongLetters: [],
    errors: 0,
    maxErrors: 6,
    points: 0,
    gameOver: false,
    won: false,
    hintsUsed: {
        category: false,
        letter: false
    }
};

// Sistema de progresión de niveles
let progressionState = {
    unlockedGrades: [1],
    gradeHistory: {}, // {grado: {won: true/false, points: 100, attempts: 2}}
    totalPoints: 0,
    currentAttempts: 0
};

// Elementos del DOM
const gradeSelector = document.getElementById('gradeSelector');
const gameScreen = document.getElementById('gameScreen');
const wordDisplay = document.getElementById('wordDisplay');
const category = document.getElementById('category');
const lettersContainer = document.getElementById('lettersContainer');
const currentGradeSpan = document.getElementById('currentGrade');
const pointsSpan = document.getElementById('points');
const errorsSpan = document.getElementById('errors');
const resultMessage = document.getElementById('resultMessage');
const hangmanParts = ['head', 'body', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg'];

// Iniciar el juego
function startGame(grade) {
    // Verificar si el grado está desbloqueado
    if (!progressionState.unlockedGrades.includes(grade)) {
        showModal('🔒 Grado Bloqueado', 'Debes completar el nivel anterior primero para desbloquear este grado');
        return;
    }
    
    // Incrementar intentos para este grado
    if (!progressionState.gradeHistory[grade]) {
        progressionState.currentAttempts = 0;
    } else {
        progressionState.currentAttempts = progressionState.gradeHistory[grade].attempts || 0;
    }
    progressionState.currentAttempts++;
    
    gameState.currentGrade = grade;
    gameState.points = 0;
    gameState.gameOver = false;
    gameState.won = false;
    
    gradeSelector.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    newGame();
}

// Nueva palabra
function newGame() {
    // Verificar si se ha seleccionado alguna letra
    if (gameState.guessedLetters.length > 0) {
        showModal('⚠️ Juego en Progreso', 'No puedes iniciar una nueva palabra mientras estés jugando. Termina la palabra actual primero.');
        return;
    }
    
    const palabrasDisponibles = palabrasPorGrado[gameState.currentGrade].palabras;
    gameState.secretWord = palabrasDisponibles[Math.floor(Math.random() * palabrasDisponibles.length)].toUpperCase();
    gameState.guessedLetters = [];
    gameState.wrongLetters = [];
    gameState.errors = 0;
    gameState.gameOver = false;
    gameState.won = false;
    gameState.hintsUsed = { category: false, letter: false };
    
    currentGradeSpan.textContent = gameState.currentGrade + '°';
    pointsSpan.textContent = gameState.points;
    errorsSpan.textContent = '0/6';
    
    // Limpiar partes del ahorcado
    hangmanParts.forEach(part => {
        document.getElementById(part).classList.add('hidden');
    });
    
    resultMessage.classList.add('hidden');
    
    // Mostrar categoría
    const categoriasPorGrado = palabrasPorGrado[gameState.currentGrade].categorias;
    category.textContent = `Categoría: ${categoriasPorGrado[gameState.secretWord.toLowerCase()]}`;
    
    // Actualizar display
    updateWordDisplay();
    createLettersButtons();
    
    // Habilitar botones de ayuda
    document.getElementById('btnHintCategory').disabled = false;
    document.getElementById('btnHintLetter').disabled = false;
}

// Crear botones de letras
function createLettersButtons() {
    lettersContainer.innerHTML = '';
    const alphabet = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
    
    alphabet.forEach(letter => {
        const btn = document.createElement('button');
        btn.textContent = letter;
        btn.className = 'letter-btn';
        btn.onclick = () => guessLetter(letter, btn);
        btn.disabled = false;
        lettersContainer.appendChild(btn);
    });
}

// Actualizar botones de grados según desbloqueados
function updateGradeButtons() {
    const gradeButtons = document.querySelectorAll('.btn-grade');
    gradeButtons.forEach((btn, index) => {
        const grade = index + 1;
        const isUnlocked = progressionState.unlockedGrades.includes(grade);
        btn.disabled = !isUnlocked;
        
        if (!isUnlocked) {
            btn.style.opacity = '0.5';
            btn.style.cursor = 'not-allowed';
        } else {
            btn.style.opacity = '1';
            btn.style.cursor = 'pointer';
        }
    });
}

// Adivinar letra
function guessLetter(letter, button) {
    if (gameState.gameOver || gameState.guessedLetters.includes(letter) || gameState.wrongLetters.includes(letter)) {
        return;
    }
    
    button.disabled = true;
    
    if (gameState.secretWord.includes(letter)) {
        // Letra correcta
        gameState.guessedLetters.push(letter);
        button.classList.add('correct');
        gameState.points += 1;
    } else {
        // Letra incorrecta
        gameState.wrongLetters.push(letter);
        gameState.errors++;
        button.classList.add('incorrect');
        drawHangman();
    }
    
    pointsSpan.textContent = gameState.points;
    errorsSpan.textContent = gameState.errors + '/6';
    
    updateWordDisplay();
    checkGameStatus();
}

// Actualizar display de la palabra
function updateWordDisplay() {
    const displayWord = gameState.secretWord
        .split('')
        .map(letter => gameState.guessedLetters.includes(letter) ? letter : '_')
        .join(' ');
    
    wordDisplay.textContent = displayWord;
}

// Dibujar el ahorcado
function drawHangman() {
    if (gameState.errors > 0) {
        document.getElementById(hangmanParts[gameState.errors - 1]).classList.remove('hidden');
    }
}

// Sistema de ayudas
function showHint(type) {
    if (type === 'category') {
        if (gameState.hintsUsed.category) {
            showModal('⚠️ Pista Usada', 'Ya usaste la pista de categoría');
            return;
        }
        gameState.hintsUsed.category = true;
        document.getElementById('btnHintCategory').disabled = true;
        const categoriasPorGrado = palabrasPorGrado[gameState.currentGrade].categorias;
        showModal('💡 Pista de Categoría', `La categoría es: ${categoriasPorGrado[gameState.secretWord.toLowerCase()]}`);
    } else if (type === 'letter') {
        if (gameState.hintsUsed.letter) {
            showModal('⚠️ Pista Usada', 'Ya usaste la pista de revelar letra');
            return;
        }
        gameState.hintsUsed.letter = true;
        document.getElementById('btnHintLetter').disabled = true;
        
        // Encontrar una letra no adivinada
        const letrasNoAdivinadas = gameState.secretWord
            .split('')
            .filter(l => !gameState.guessedLetters.includes(l));
        
        if (letrasNoAdivinadas.length > 0) {
            const letraAleatoria = letrasNoAdivinadas[Math.floor(Math.random() * letrasNoAdivinadas.length)];
            gameState.guessedLetters.push(letraAleatoria);
            gameState.points -= 2;
            pointsSpan.textContent = gameState.points;
            
            // Marcar letra como utilizada
            const allButtons = document.querySelectorAll('.letter-btn');
            allButtons.forEach(btn => {
                if (btn.textContent === letraAleatoria) {
                    btn.disabled = true;
                    btn.classList.add('correct');
                }
            });
            
            updateWordDisplay();
            checkGameStatus();
        }
    }
}

// Verificar estado del juego
function checkGameStatus() {
    const isWordComplete = gameState.secretWord.split('').every(letter => gameState.guessedLetters.includes(letter));
    
    if (isWordComplete) {
        // Ganó
        gameState.gameOver = true;
        gameState.won = true;
        
        // Calcular puntos basado en intentos
        let basePoints = 10;
        let bonusPoints = 0;
        
        if (progressionState.currentAttempts === 1) {
            bonusPoints = 5; // Maximo bonus en 1 intento
        } else if (progressionState.currentAttempts === 2) {
            bonusPoints = 3;
        } else if (progressionState.currentAttempts === 3) {
            bonusPoints = 1;
        }
        // 4+ intentos no tienen bonus
        
        gameState.points = basePoints + bonusPoints;
        pointsSpan.textContent = gameState.points;
        
        showResult('win', `¡🎉 ¡GANASTE! La palabra era: ${gameState.secretWord}`);
        disableAllLetters();
        
        // Guardar resultado y desbloquear siguiente grado
        saveGradeResult(gameState.currentGrade, true, gameState.points);
        
        // Limpiar estado para permitir nueva palabra inmediatamente
        gameState.guessedLetters = [];
        
        // Volver al inicio después de 3 segundos
        setTimeout(() => {
            backToGrades();
        }, 3000);
    } else if (gameState.errors >= gameState.maxErrors) {
        // Perdió
        gameState.gameOver = true;
        gameState.won = false;
        gameState.points = 0;
        pointsSpan.textContent = gameState.points;
        
        showResult('lose', `😢 PERDISTE. La palabra era: ${gameState.secretWord}`);
        disableAllLetters();
        
        // Revelar la palabra
        gameState.guessedLetters = gameState.secretWord.split('');
        updateWordDisplay();
        
        // Guardar resultado (no desbloquea siguiente grado)
        saveGradeResult(gameState.currentGrade, false, gameState.points);
        
        // Limpiar letras después de 2 segundos para permitir nueva palabra
        setTimeout(() => {
            gameState.guessedLetters = [];
        }, 2000);
    }
}

// Mostrar resultado
function showResult(type, message) {
    resultMessage.className = `result-message ${type}`;
    resultMessage.textContent = message;
    resultMessage.classList.remove('hidden');
}

// Deshabilitar todos los botones
function disableAllLetters() {
    const allButtons = document.querySelectorAll('.letter-btn');
    allButtons.forEach(btn => btn.disabled = true);
}

// Volver a selección de grados
function backToGrades() {
    gameScreen.classList.add('hidden');
    gradeSelector.classList.remove('hidden');
    updateGradeButtons();
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    updateGradeButtons();
});

// Guardar resultado del grado
function saveGradeResult(grade, won, points) {
    progressionState.gradeHistory[grade] = {
        won: won,
        points: points,
        attempts: progressionState.currentAttempts
    };
    
    if (won) {
        progressionState.totalPoints += points;
        
        // Desbloquear siguiente grado
        if (grade < 11 && !progressionState.unlockedGrades.includes(grade + 1)) {
            progressionState.unlockedGrades.push(grade + 1);
        }
        
        // Si completó el grado 11, mostrar resumen
        if (grade === 11) {
            setTimeout(() => {
                showFinalSummary();
            }, 3000);
        }
    }
}

// Mostrar resumen final
function showFinalSummary() {
    let summaryHTML = '<div style="background: white; padding: 25px; border-radius: 15px; text-align: center; max-width: 500px;">';
    summaryHTML += '<h2 style="font-family: Condiment, cursive; color: #667eea; font-size: 1.8em; margin-bottom: 15px;">🎓 FELICITACIONES 🎓</h2>';
    summaryHTML += '<p style="font-family: Condiment, cursive; font-size: 1.1em; color: #666; margin-bottom: 15px;">Completaste todos los grados</p>';
    summaryHTML += '<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 15px; border-radius: 10px; color: white; margin-bottom: 15px;">';
    summaryHTML += '<h3 style="font-family: Condiment, cursive; font-size: 1.3em; margin: 0;">Puntuacion Total: ' + progressionState.totalPoints + ' puntos</h3>';
    summaryHTML += '</div>';
    
    summaryHTML += '<div style="text-align: left; background: #f0f0f0; padding: 15px; border-radius: 10px; margin-bottom: 15px;">';
    summaryHTML += '<h4 style="font-family: Condiment, cursive; color: #667eea; margin-bottom: 10px; margin-top: 0;">Historial por Grado:</h4>';
    
    for (let grade = 1; grade <= 11; grade++) {
        const result = progressionState.gradeHistory[grade];
        const status = result && result.won ? '✅ GANASTE' : '❌ PERDISTE';
        const points = result ? result.points : 0;
        const attempts = result ? result.attempts : 0;
        const attemptText = attempts === 1 ? 'intento' : 'intentos';
        summaryHTML += '<p style="font-family: Condiment, cursive; margin: 6px 0; font-size: 0.95em;">';
        summaryHTML += `Grado ${grade}°: ${status} - ${points} pts - ${attempts} ${attemptText}`;
        summaryHTML += '</p>';
    }
    
    summaryHTML += '</div>';
    summaryHTML += '</div>';
    
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); display: flex; justify-content: center; align-items: center; z-index: 1000;';
    overlay.innerHTML = summaryHTML;
    
    document.body.appendChild(overlay);
    
    // Cerrar resumen después de 10 segundos o al hacer clic
    setTimeout(() => {
        resetGame();
    }, 10000);
    
    overlay.addEventListener('click', () => {
        overlay.remove();
        resetGame();
    });
}

// Reiniciar el juego completamente
function resetGame() {
    progressionState = {
        unlockedGrades: [1],
        gradeHistory: {},
        totalPoints: 0,
        currentAttempts: 0
    };
    
    gameScreen.classList.add('hidden');
    gradeSelector.classList.remove('hidden');
    updateGradeButtons();
}
