function obtenerHora() {
    const fecha = new Date();
    return `
        ${fecha.getHours()} :
        ${fecha.getMinutes()} :
        ${fecha.getSeconds()}
    `;
}
module.exports = obtenerHora;
