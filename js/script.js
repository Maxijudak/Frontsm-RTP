function cartel(bienvenida) { alert("Autor: Maximo Judak maxijudak@gmail.com");  }

    const CLAVE_DALTONICO = "modoDaltonico";

const PALETA_DALTONICA = {
    "--profundo":      "#0B2545",  /* texto principal oscuro */
    "--cafe-oscuro":   "#0B3A6B",
    "--cafe":          "#0F4C81",
    "--cafe-medio":    "#1F5F99",
    "--cafe-texto":    "#1B3A57",
    "--arena":         "#9FCBEA",  /* header y franja de cards */
    "--tostado":       "#8FC0E6",  /* footer */
    "--lateral":       "#D6E9F8",  /* aside */
    "--fondo":         "#EAF2F9",  /* fondo de la página */
    "--crema":         "#FFF6E0",
    "--papel":         "#FFFFFF",
    "--yema":          "#F0A202"   /* acento naranja: contrasta fuerte con el azul */
};

function aplicarModoDaltonico(activo) {
    const raiz = document.documentElement;

    Object.keys(PALETA_DALTONICA).forEach(function (variable) {
        if (activo) {
            raiz.style.setProperty(variable, PALETA_DALTONICA[variable]);
        } else {
            raiz.style.removeProperty(variable);   /* vuelve a los colores originales */
        }
    });

    const boton = document.getElementById("btn-daltonico");
    if (boton) {
        boton.setAttribute("aria-pressed", String(activo));
        boton.textContent = activo ? "🎨 Colores originales" : "🎨 Modo daltónico";
    }

    try {
        localStorage.setItem(CLAVE_DALTONICO, activo ? "1" : "0");
    } catch (e) {
   
    }
}

function crearBotonDaltonico() {
    if (document.getElementById("btn-daltonico")) return;

    const boton = document.createElement("button");
    boton.id = "btn-daltonico";
    boton.type = "button";
    boton.setAttribute("aria-pressed", "false");
    boton.textContent = "🎨 Modo daltónico";

    /* botón flotante abajo a la derecha, usa las mismas variables de la paleta */
    boton.style.cssText =
        "position:fixed; right:16px; bottom:16px; z-index:1000;" +
        "min-height:44px; padding:9px 20px; font:inherit; font-weight:bold;" +
        "color:var(--crema); background:var(--profundo);" +
        "border:2px solid var(--yema); border-radius:999px;" +
        "box-shadow:0 6px 18px rgba(0,0,0,.3); cursor:pointer;";

    boton.addEventListener("click", function () {
        const activo = boton.getAttribute("aria-pressed") !== "true";
        aplicarModoDaltonico(activo);
    });

    document.body.appendChild(boton);

    
    let guardado = null;
    try {
        guardado = localStorage.getItem(CLAVE_DALTONICO);
    } catch (e) {}
    aplicarModoDaltonico(guardado === "1");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", crearBotonDaltonico);
} else {
    crearBotonDaltonico();
}