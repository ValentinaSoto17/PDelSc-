import http from 'http';
import { sumar, restar, multiplicar, dividir } from './calculos.js';
const PORT = 3000;

// Se calculan los datos dinámicamente usando el módulo del ejercicio 4
const resultados = [
    { operacion: "Suma", expresion: "5 + 3", resultado: sumar(5, 3) },
    { operacion: "Resta", expresion: "8 - 6", resultado: restar(8, 6) },
    { operacion: "Multiplicación", expresion: "3 * 11", resultado: multiplicar(3, 11) },
    { operacion: "División", expresion: "30 / 5", resultado: dividir(30, 5) }
];

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    // Se generan las filas de la tabla dinámicamente
    const tableRows = resultados.map(r => `
        <tr class="border-b border-gray-100 hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-medium text-gray-900">${r.operacion}</td>
            <td class="px-6 py-4 text-gray-600 font-mono bg-gray-50/50">${r.expresion}</td>
            <td class="px-6 py-4 text-right font-bold text-indigo-600 font-mono">${r.resultado}</td>
        </tr>
    `).join('');

    // Estructura HTML con diseño responsivo usando Tailwind CSS
    const html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Resultados de Cálculos</title>
        <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-slate-900 min-h-screen flex items-center justify-center p-4 sm:p-6 antialiased">
        
        <div class="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transform transition-all">
            <div class="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-8 sm:px-8 text-center sm:text-left">
                <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Panel de Control Matemático</h1>
                <p class="text-indigo-100 mt-2 text-sm sm:text-base">Resultados procesados dinámicamente desde Node.js</p>
            </div>

            <div class="p-4 sm:p-8">
                <div class="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-50 border-b border-gray-200 text-xs font-bold uppercase tracking-wider text-slate-700">
                                <th class="px-6 py-4">Operación</th>
                                <th class="px-6 py-4">Expresión</th>
                                <th class="px-6 py-4 text-right">Resultado</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 text-sm">
                            ${tableRows}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="bg-slate-50 px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
                <span>Servidor local activo</span>
                <span class="font-mono bg-indigo-50 text-indigo-700 px-2 py-1 rounded">http://localhost:${PORT}</span>
            </div>
        </div>

    </body>
    </html>
    `;

    res.end(html);
});

server.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo con estilo en: http://localhost:${PORT}`);
});