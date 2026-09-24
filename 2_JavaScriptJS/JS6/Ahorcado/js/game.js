// ============================================
// GAME - Lógica del juego del ahorcado
// ============================================

class JuegoAhorcado {
    constructor() {
        this.palabra = '';
        this.letrasAdivinadas = [];
        this.letrasIncorrectas = [];
        this.intentosMaximos = 7;
        this.intentos = 0;
        this.juegoTerminado = false;
        this.puntos = 0;
        this.aciertos = 0;
        this.fallos = 0;
        this.tiempoInicio = null;
        this.tiempoTotal = 0;
        this.timerInterval = null;
        this.palabraOriginal = '';
    }

    /**
     * Inicia una nueva partida
     */
    async iniciarPartida() {
        // Resetear estado
        this.letrasAdivinadas = [];
        this.letrasIncorrectas = [];
        this.intentos = 0;
        this.juegoTerminado = false;
        this.puntos = 0;
        this.aciertos = 0;
        this.fallos = 0;
        this.tiempoTotal = 0;
        
        // Obtener palabra de la API
        this.palabraOriginal = await obtenerPalabraAleatoria();
        this.palabra = this.palabraOriginal.toUpperCase();
        
        // Iniciar timer
        this.tiempoInicio = Date.now();
        this.iniciarTimer();
        
        // Actualizar UI
        this.actualizarUI();
        this.habilitarTeclado(true);
        
        return this.palabra;
    }

    /**
     * Inicia el timer
     */
    iniciarTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        this.tiempoInicio = Date.now();
        this.timerInterval = setInterval(() => {
            this.tiempoTotal = Math.floor((Date.now() - this.tiempoInicio) / 1000);
            document.getElementById('currentTime').textContent = `${this.tiempoTotal}s`;
        }, 1000);
    }

    /**
     * Detiene el timer
     */
    detenerTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    /**
     * Procesa una letra seleccionada
     */
    procesarLetra(letra) {
        if (this.juegoTerminado) return;
        if (this.letrasAdivinadas.includes(letra) || this.letrasIncorrectas.includes(letra)) {
            return;
        }

        const esCorrecta = this.palabra.includes(letra);

        if (esCorrecta) {
            this.letrasAdivinadas.push(letra);
            this.aciertos++;
            // Calcular puntos: 10 puntos por acierto + bonus por rapidez
            this.puntos += 10;
            
            // Verificar si ganó
            if (this.verificarVictoria()) {
                this.terminarJuego(true);
            }
        } else {
            this.letrasIncorrectas.push(letra);
            this.intentos++;
            this.fallos++;
            // Restar puntos por error
            this.puntos = Math.max(0, this.puntos - 5);
            
            // Verificar si perdió
            if (this.intentos >= this.intentosMaximos) {
                this.terminarJuego(false);
            }
        }

        this.actualizarUI();
    }

    /**
     * Verifica si el jugador ganó
     */
    verificarVictoria() {
        const letrasUnicas = new Set(this.palabra);
        for (let letra of letrasUnicas) {
            if (!this.letrasAdivinadas.includes(letra)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Termina el juego
     */
    terminarJuego(gano) {
        if (this.juegoTerminado) return;
        
        this.juegoTerminado = true;
        this.detenerTimer();
        this.habilitarTeclado(false);
        
        // Bonus por completar el juego
        if (gano) {
            this.puntos += 50; // Bonus por ganar
            this.puntos += Math.max(0, 30 - this.tiempoTotal); // Bonus por tiempo
        }
        
        // Mostrar modal
        this.mostrarModal(gano);
        this.actualizarUI();
    }

    /**
     * Muestra el modal de fin de juego
     */
    mostrarModal(gano) {
        const modal = document.getElementById('gameOverModal');
        const icon = document.getElementById('modalIcon');
        const title = document.getElementById('modalTitle');
        const message = document.getElementById('modalMessage');
        const word = document.getElementById('modalWord');
        const points = document.getElementById('modalPoints');
        const time = document.getElementById('modalTime');

        if (gano) {
            icon.className = 'modal-icon win';
            icon.innerHTML = '<i class="fas fa-trophy"></i>';
            title.textContent = '¡Ganaste!';
            message.textContent = '¡Felicidades! Has adivinado la palabra correctamente.';
        } else {
            icon.className = 'modal-icon lose';
            icon.innerHTML = '<i class="fas fa-skull"></i>';
            title.textContent = '¡Perdiste!';
            message.textContent = `La palabra era: "${this.palabra}"`;
        }

        word.textContent = this.palabra;
        points.textContent = this.puntos;
        time.textContent = `${this.tiempoTotal}s`;

        modal.classList.add('active');
    }

    /**
     * Actualiza la interfaz de usuario
     */
    actualizarUI() {
        // Actualizar palabra
        this.mostrarPalabra();
        
        // Actualizar letras incorrectas
        document.getElementById('wrongLettersDisplay').textContent = 
            this.letrasIncorrectas.join(' ');
        
        // Actualizar intentos
        document.getElementById('attemptsCount').textContent = this.intentos;
        
        // Actualizar puntuación
        document.getElementById('currentScore').textContent = this.puntos;
        document.getElementById('currentHits').textContent = this.aciertos;
        document.getElementById('currentFails').textContent = this.fallos;
        
        // Actualizar estado
        const badge = document.getElementById('statusBadge');
        if (this.juegoTerminado) {
            if (this.verificarVictoria()) {
                badge.className = 'status-badge won';
                badge.innerHTML = '<i class="fas fa-trophy"></i> ¡Ganaste!';
            } else {
                badge.className = 'status-badge lost';
                badge.innerHTML = '<i class="fas fa-skull"></i> Perdiste';
            }
        } else {
            badge.className = 'status-badge playing';
            badge.innerHTML = '<i class="fas fa-play"></i> En juego';
        }
        
        // Actualizar dibujo del ahorcado
        this.actualizarDibujo();
        
        // Actualizar teclado
        this.actualizarTeclado();
    }

    /**
     * Muestra la palabra con letras ocultas
     */
    mostrarPalabra() {
        const display = document.getElementById('wordDisplay');
        let html = '';
        
        for (let letra of this.palabra) {
            if (letra === ' ') {
                html += '<div class="letter-box space">&nbsp;</div>';
            } else if (this.letrasAdivinadas.includes(letra)) {
                html += `<div class="letter-box revealed">${letra}</div>`;
            } else {
                html += '<div class="letter-box">_</div>';
            }
        }
        
        display.innerHTML = html;
    }

    /**
     * Actualiza el dibujo del ahorcado
     */
    actualizarDibujo() {
        const partes = ['head', 'body', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg'];
        for (let i = 0; i < partes.length; i++) {
            const elemento = document.getElementById(partes[i]);
            if (elemento) {
                elemento.style.display = i < this.intentos ? 'block' : 'none';
            }
        }
    }

    /**
     * Actualiza el teclado
     */
    actualizarTeclado() {
        const teclas = document.querySelectorAll('.key');
        teclas.forEach(key => {
            const letra = key.dataset.letter;
            if (this.letrasAdivinadas.includes(letra)) {
                key.className = 'key used-correct';
                key.disabled = true;
            } else if (this.letrasIncorrectas.includes(letra)) {
                key.className = 'key used-wrong';
                key.disabled = true;
            } else if (this.juegoTerminado) {
                key.disabled = true;
            } else {
                key.className = 'key';
                key.disabled = false;
            }
        });
    }

    /**
     * Habilita o deshabilita el teclado
     */
    habilitarTeclado(habilitado) {
        const teclas = document.querySelectorAll('.key');
        teclas.forEach(key => {
            if (!habilitado) {
                key.disabled = true;
            } else {
                const letra = key.dataset.letter;
                if (!this.letrasAdivinadas.includes(letra) && 
                    !this.letrasIncorrectas.includes(letra)) {
                    key.disabled = false;
                }
            }
        });
    }

    /**
     * Da una pista (revela una letra)
     */
    darPista() {
        if (this.juegoTerminado) return;
        
        const letrasOcultas = [];
        for (let letra of this.palabra) {
            if (letra !== ' ' && !this.letrasAdivinadas.includes(letra) && 
                !letrasOcultas.includes(letra)) {
                letrasOcultas.push(letra);
            }
        }
        
        if (letrasOcultas.length > 0) {
            const letraPista = letrasOcultas[Math.floor(Math.random() * letrasOcultas.length)];
            this.procesarLetra(letraPista);
            this.puntos = Math.max(0, this.puntos - 5); // Costo de la pista
            document.getElementById('currentScore').textContent = this.puntos;
        }
    }

    /**
     * Reinicia el juego
     */
    reiniciar() {
        this.detenerTimer();
        document.getElementById('gameOverModal').classList.remove('active');
        this.iniciarPartida();
    }
}