const contenido = document.getElementById("contenido");

/* ======================= */
/* CAMBIAR CONTENIDO */
/* ======================= */

function mostrar(seccion){

    /* TIEMPO */

    if(seccion === "tiempo"){

        contenido.innerHTML = `

            <h2>Módulo Tiempo</h2>

            <div class="card">

                <p>
                    Fecha actual:
                </p>

                <p>
                    ${new Date().toLocaleString()}
                </p>

            </div>

        `;
    }

    /* CALCULOS */

    if(seccion === "calculo"){

        let suma = 10 + 5;

        let resta = 20 - 8;

        let multiplicacion = 4 * 5;

        contenido.innerHTML = `

            <h2>Módulo Cálculo</h2>

            <div class="card">

                <p>
                    10 + 5 = ${suma}
                </p>

                <p>
                    20 - 8 = ${resta}
                </p>

                <p>
                    4 x 5 = ${multiplicacion}
                </p>

            </div>

        `;
    }

    /* URL */

    if(seccion === "url"){

        contenido.innerHTML = `

            <h2>Módulo URL</h2>

            <div class="card">

                <p>
                    Host: localhost
                </p>

                <p>
                    Path: /inicio
                </p>

                <p>
                    Protocolo: http
                </p>

            </div>

        `;
    }

    /* HTTP + FILE SYSTEM */

    if(seccion === "http"){

        contenido.innerHTML = `

            <h2>Módulo HTTP / FILE SYSTEM</h2>

            <div class="card">

                <p>
                    Archivo HTML cargado correctamente.
                </p>

                <p>
                    El servidor está funcionando correctamente.
                </p>

            </div>

        `;
    }

}


/* ======================= */
/* MODO OSCURO / CLARO */
/* ======================= */

const botonModo =
document.getElementById("modo-btn");

/* EMPIEZA EN OSCURO */

let modoClaro = false;

botonModo.addEventListener("click", ()=>{

    document.body.classList.toggle("light");

    modoClaro = !modoClaro;

    /* CAMBIAR ICONO */

    if(modoClaro){

        botonModo.innerHTML = "🌙";

    }else{

        botonModo.innerHTML = "☀️";
    }

});