// ============================================
// MAIN - Controlador principal del juego
// ============================================

let juego = new JuegoAhorcado();
let rankingActual = [];

// ========== INICIALIZACIÓN ==========

document.addEventListener('DOMContentLoaded', async () => {
    // Crear teclado
    crearTeclado();
    
    // Iniciar partida
    await juego.iniciarPartida();
    
    // Cargar ranking
    await cargarRanking();
    
    // Configurar eventos
    configurarEventos();
    
    // Cargar tema
    cargarTema();
});

// ========== CREAR TECLADO ==========

function crearTeclado() {
    const keyboard = document.getElementById('keyboard');
    const letras = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
    
    keyboard.innerHTML = '';
    letras.forEach(letra => {
        const btn = document.createElement('button');
        btn.className = 'key';
        btn.dataset.letter = letra;
        btn.textContent = letra;
        btn.addEventListener('click', () => {
            juego.procesarLetra(letra);
        });
        keyboard.appendChild(btn);
    });
}

// ========== CONFIGURAR EVENTOS ==========

function configurarEventos() {
    // Nueva partida
    document.getElementById('newGameBtn').addEventListener('click', () => {
        juego.reiniciar();
    });
    
    // Nueva partida desde modal
    document.getElementById('modalNewGameBtn').addEventListener('click', () => {
        juego.reiniciar();
    });
    
    // Pista
    document.getElementById('hintBtn').addEventListener('click', () => {
        juego.darPista();
    });
    
    // Guardar score
    document.getElementById('saveScoreBtn').addEventListener('click', guardarScoreJugador);
    
    // Descargar PDF
    document.getElementById('downloadPdfBtn').addEventListener('click', descargarPDF);
    
    // Toggle tema
    document.getElementById('themeToggle').addEventListener('click', toggleTema);
    
    // Teclado físico
    document.addEventListener('keydown', (e) => {
        const key = e.key.toUpperCase();
        if (key.length === 1 && key >= 'A' && key <= 'Z') {
            juego.procesarLetra(key);
        }
        if (e.key === 'Enter') {
            e.preventDefault();
            if (juego.juegoTerminado) {
                juego.reiniciar();
            }
        }
        if (e.key === 'h' || e.key === 'H') {
            juego.darPista();
        }
    });
}

// ========== GUARDAR SCORE ==========

async function guardarScoreJugador() {
    const nombre = document.getElementById('playerName').value.trim();
    const message = document.getElementById('saveMessage');
    
    if (!nombre) {
        message.className = 'save-message show error';
        message.textContent = '❌ Por favor, ingresa tu nombre';
        return;
    }
    
    if (juego.puntos === 0) {
        message.className = 'save-message show error';
        message.textContent = '❌ No tienes puntos para guardar';
        return;
    }
    
    const btn = document.getElementById('saveScoreBtn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';
    
    try {
        const resultado = await guardarScore(
            nombre,
            juego.puntos,
            juego.tiempoTotal,
            juego.palabra,
            juego.intentos
        );
        
        if (resultado.success) {
            message.className = 'save-message show success';
            message.textContent = `✅ ¡Score guardado! ID: #${resultado.id}`;
            
            // Recargar ranking
            await cargarRanking();
            
            // Limpiar campo
            document.getElementById('playerName').value = '';
        } else {
            message.className = 'save-message show error';
            message.textContent = `❌ Error: ${resultado.error}`;
        }
    } catch (error) {
        message.className = 'save-message show error';
        message.textContent = '❌ Error al guardar el score';
    }
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-save"></i> Guardar';
}

// ========== CARGAR RANKING ==========

async function cargarRanking() {
    const container = document.getElementById('rankingList');
    container.innerHTML = `
        <div class="loading-spinner">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Cargando ranking...</p>
        </div>
    `;
    
    try {
        const data = await obtenerRanking();
        rankingActual = data;
        
        if (data.length === 0) {
            container.innerHTML = `
                <div style="text-align:center; padding:20px; color:var(--text-muted);">
                    <i class="fas fa-trophy" style="font-size:32px;"></i>
                    <p>Sin puntuaciones aún</p>
                    <p style="font-size:13px;">¡Sé el primero en jugar!</p>
                </div>
            `;
            return;
        }
        
        let html = '';
        data.forEach((item, index) => {
            const clase = index === 0 ? 'top1' : index === 1 ? 'top2' : index === 2 ? 'top3' : '';
            const medalla = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`;
            
            html += `
                <div class="ranking-item ${clase}">
                    <span class="position">${medalla}</span>
                    <span class="name">${item.nombre}</span>
                    <span class="points">${item.puntos} pts</span>
                    <span class="time">${item.tiempo}s</span>
                </div>
            `;
        });
        
        container.innerHTML = html;
        
    } catch (error) {
        container.innerHTML = `
            <div style="text-align:center; padding:20px; color:var(--color-danger);">
                <i class="fas fa-exclamation-triangle" style="font-size:32px;"></i>
                <p>Error al cargar el ranking</p>
            </div>
        `;
    }
}

// ========== DESCARGAR PDF ==========

function descargarPDF() {
    if (rankingActual.length === 0) {
        alert('No hay datos para generar el PDF');
        return;
    }
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Título
    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229);
    doc.text('🏆 Ranking del Ahorcado', 20, 30);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Generado: ${new Date().toLocaleString()}`, 20, 40);
    
    // Tabla
    const headers = ['#', 'Jugador', 'Puntos', 'Tiempo', 'Palabra', 'Intentos'];
    const data = rankingActual.map((item, index) => [
        index + 1,
        item.nombre,
        item.puntos,
        `${item.tiempo}s`,
        item.palabra || '-',
        item.intentos || '-'
    ]);
    
    // Encabezados de tabla
    doc.setFontSize(10);
    doc.setTextColor(0);
    let y = 55;
    const colWidths = [12, 50, 30, 25, 40, 25];
    const xStart = 15;
    
    // Dibujar encabezados
    doc.setFillColor(79, 70, 229);
    doc.setTextColor(255);
    doc.rect(xStart, y - 5, 170, 8, 'F');
    
    let x = xStart;
    headers.forEach((h, i) => {
        doc.text(h, x + 2, y + 1);
        x += colWidths[i];
    });
    
    // Dibujar datos
    y += 10;
    doc.setTextColor(0);
    let pageHeight = 280;
    
    data.forEach((row, rowIndex) => {
        if (y > pageHeight) {
            doc.addPage();
            y = 20;
        }
        
        // Color alternativo
        if (rowIndex % 2 === 0) {
            doc.setFillColor(240, 240, 250);
            doc.rect(xStart, y - 5, 170, 8, 'F');
        }
        
        x = xStart;
        row.forEach((cell, i) => {
            doc.text(String(cell), x + 2, y + 1);
            x += colWidths[i];
        });
        
        y += 8;
    });
    
    // Footer
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(
            `Página ${i} de ${totalPages} - El Ahorcado`,
            20,
            doc.internal.pageSize.height - 10
        );
    }
    
    // Guardar PDF
    doc.save('ranking_ahorcado.pdf');
}

// ========== TEMA OSCURO/CLARO ==========

function toggleTema() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    
    const icon = document.querySelector('.theme-toggle i');
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    localStorage.setItem('theme', newTheme);
}

function cargarTema() {
    const saved = localStorage.getItem('theme');
    if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
        const icon = document.querySelector('.theme-toggle i');
        icon.className = saved === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// ========== RECARGAR RANKING CADA 30 SEGUNDOS ==========

setInterval(cargarRanking, 30000);