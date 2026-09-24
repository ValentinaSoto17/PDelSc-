const http = require("http");
const fs = require("fs");
const path = require("path");

const calculo = require("./modulos/calculo");
const obtenerHora = require("./modulos/tiempo");

const { upperCase } = require("upper-case");

const server = http.createServer((req, res) => {

    const ruta = new URL(
        req.url,
        `http://${req.headers.host}`
    );

    console.log("===================================");
    console.log("HOST:", ruta.host);
    console.log("PATH:", ruta.pathname);
    console.log("SEARCH:", ruta.search);
    console.log("===================================");

    if(ruta.pathname === "/css/style.css"){

        fs.readFile(
            path.join(__dirname, "public", "css", "style.css"),
            (error, data) => {

                if(error){

                    res.writeHead(404);

                    res.end("CSS no encontrado");

                    return;
                }

                res.writeHead(200, {
                    "Content-Type":"text/css"
                });

                res.end(data);
            }
        );

        return;
    }

    if(ruta.pathname === "/script/script.js"){

        fs.readFile(
            path.join(__dirname, "public", "script", "script.js"),
            (error, data) => {

                if(error){

                    res.writeHead(404);

                    res.end("JS no encontrado");

                    return;
                }

                res.writeHead(200, {
                    "Content-Type":"application/javascript"
                });

                res.end(data);
            }
        );

        return;
    }

    if(ruta.pathname === "/"){

        fs.readFile(
            path.join(__dirname, "paginas", "index.html"),
            (error, data) => {

                if(error){

                    res.writeHead(404);

                    res.end("Pagina no encontrada");

                    return;
                }

                res.writeHead(200, {
                    "Content-Type":"text/html"
                });

                res.end(data);
            }
        );

        return;
    }

    if(ruta.pathname === "/api/calculos"){

        const suma =
            calculo.sumar(10, 5);

        const multi =
            calculo.multiplicar(4, 6);

        const datos = {

            suma:suma,

            multiplicacion:multi
        };

        res.writeHead(200, {
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify(datos));

        return;
    }

    if(ruta.pathname === "/api/tiempo"){

        const hora =
            obtenerHora();

        const datos = {

            hora:hora
        };

        res.writeHead(200, {
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify(datos));

        return;
    }

    if(ruta.pathname === "/api/url"){

        const datos = {

            host:ruta.host,

            path:ruta.pathname,

            search:ruta.search
        };

        res.writeHead(200, {
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify(datos));

        return;
    }

    if(ruta.pathname === "/api/fs"){

        fs.readFile(
            path.join(__dirname, "data", "mensaje.html"),
            "utf-8",
            (error, contenido) => {

                if(error){

                    res.writeHead(404);

                    res.end("Archivo no encontrado");

                    return;
                }

                const datos = {

                    contenido:contenido
                };

                res.writeHead(200, {
                    "Content-Type":"application/json"
                });

                res.end(JSON.stringify(datos));
            }
        );

        return;
    }

    if(ruta.pathname === "/api/npm"){

        const texto = upperCase(
            "modulo instalado desde npm"
        );

        const datos = {

            texto:texto
        };

        res.writeHead(200, {
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify(datos));

        return;
    }

    res.writeHead(404, {
        "Content-Type":"text/html"
    });

    res.end("<h1>404 - Pagina no encontrada</h1>");

});

const PORT = 4000;

server.listen(PORT, () => {
    console.log("SERVIDOR INICIADO");
    console.log(`http://localhost:${PORT}`);
});