
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const edad = document.getElementById("edad");
const fecha = document.getElementById("fecha");

nombre.addEventListener("keyup", validarNombre);
email.addEventListener("keyup", validarEmail);
edad.addEventListener("keyup", validarEdad);
fecha.addEventListener("change", validarFecha);

document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    let v1 = validarNombre();
    let v2 = validarEmail();
    let v3 = validarEdad();
    let v4 = validarFecha();

    if (v1 && v2 && v3 && v4) {
        alert("Formulario enviado correctamente");
        this.reset();
        limpiarErrores();
    } else {
        alert("Corrige los errores");
    }
});

// ===== VALIDACIONES =====

function validarNombre() {
    let valor = nombre.value.trim();

    if (valor.length < 10) {
        mostrarError(nombre, "errorNombre", "Mínimo 10 caracteres");
        return false;
    }

    if (/\d/.test(valor)) {
        mostrarError(nombre, "errorNombre", "No debe tener números");
        return false;
    }

    limpiarError(nombre, "errorNombre");
    return true;
}

function validarEmail() {
    let valor = email.value.trim();
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(valor)) {
        mostrarError(email, "errorEmail", "Correo no válido");
        return false;
    }

    limpiarError(email, "errorEmail");
    return true;
}

function validarEdad() {
    let valor = parseInt(edad.value);

    if (isNaN(valor)) {
        mostrarError(edad, "errorEdad", "Ingrese una edad");
        return false;
    }

    if (valor < 18 || valor > 65) {
        mostrarError(edad, "errorEdad", "Edad entre 18 y 65");
        return false;
    }

    limpiarError(edad, "errorEdad");
    return true;
}

function validarFecha() {
    let valor = fecha.value;
    let hoy = new Date();
    let f = new Date(valor);

    hoy.setHours(0,0,0,0);

    if (!valor) {
        mostrarError(fecha, "errorFecha", "Seleccione una fecha");
        return false;
    }

    if (f < hoy) {
        mostrarError(fecha, "errorFecha", "No puede ser fecha pasada");
        return false;
    }

    limpiarError(fecha, "errorFecha");
    return true;
}



function mostrarError(input, idError, mensaje) {
    input.classList.add("error-input");
    document.getElementById(idError).textContent = mensaje;
}

function limpiarError(input, idError) {
    input.classList.remove("error-input");
    document.getElementById(idError).textContent = "";
}

function limpiarErrores() {
    document.querySelectorAll("input").forEach(input => {
        input.classList.remove("error-input");
    });

    document.querySelectorAll(".error").forEach(e => {
        e.textContent = "";
    });
}