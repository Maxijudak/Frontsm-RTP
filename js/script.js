function cartel(info) { alert("Autor: Maximo Judak maxijudak@gmail.com");  }

    const CLAVE_DALTONICO = "modoDaltonico";

const PALETA_DALTONICA = {
   "--profundo":      "#F4F8FF", 
    "--cafe-oscuro":   "#EAF2FF",  
    "--cafe":          "#DCE9FF",  
    "--cafe-medio":    "#C9DCF7",  
    "--cafe-texto":    "#D3E1F5",  
    "--fondo":         "#0B1220",  
    "--papel":         "#15233D",  
    "--lateral":       "#1C2E52",  
    "--arena":         "#24396A", 
    "--tostado":       "#1A2A4D",  
    "--crema":         "#0F1B33",  
    "--yema":          "#00054f" 
};

function aplicarModoDaltonico(activo) {
    const raiz = document.documentElement;

    Object.keys(PALETA_DALTONICA).forEach(function (variable) {
        if (activo) {
            raiz.style.setProperty(variable, PALETA_DALTONICA[variable]);
        } else {
            raiz.style.removeProperty(variable);   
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