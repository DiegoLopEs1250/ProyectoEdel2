function limpiarErroresFormulario(form) {
    const inputs = form.querySelectorAll(".form-control, .form-select");
    inputs.forEach(input => {
        input.classList.remove("is-invalid");
        const feedback = input.parentElement.querySelector(".invalid-feedback");
        if (feedback) {
            feedback.textContent = "";
        }
    });
}

function setError(input, mensaje) {
    input.classList.add("is-invalid");
    const feedback = input.parentElement.querySelector(".invalid-feedback");
    if (feedback) {
        feedback.textContent = mensaje;
    }
}

function validarTexto(valor, min, max) {
    const texto = (valor || "").trim();
    return texto.length >= min && texto.length <= max;
}

function validarTextoSoloLetrasNumerosEspacios(valor, min, max) {
    const texto = (valor || "").trim();
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9 ]+$/;
    return texto.length >= min && texto.length <= max && regex.test(texto);
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test((email || "").trim());
}

function validarCelular(celular) {
    const valor = (celular || "").trim();
    const regex = /^[0-9]{10}$/;
    return regex.test(valor);
}

function validarEnteroPositivo(valor, permitirCero = false) {
    if (valor === null || valor === undefined || valor === "") return false;

    const numero = Number(valor);

    if (!Number.isInteger(numero)) return false;

    return permitirCero ? numero >= 0 : numero > 0;
}

function limitarSoloNumeros(input, maxLength = null) {
    if (!input) return;

    input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "");

        if (maxLength && input.value.length > maxLength) {
            input.value = input.value.slice(0, maxLength);
        }
    });

    input.addEventListener("paste", (e) => {
        e.preventDefault();
        let texto = (e.clipboardData || window.clipboardData).getData("text");
        texto = texto.replace(/\D/g, "");

        if (maxLength) {
            texto = texto.slice(0, maxLength);
        }

        input.value = texto;
        input.dispatchEvent(new Event("input"));
    });
}

function limitarEnterosNoNegativos(input) {
    if (!input) return;

    input.addEventListener("input", () => {
        input.value = input.value.replace(/[^\d]/g, "");

        if (input.value !== "") {
            const numero = parseInt(input.value, 10);
            if (numero < 0 || isNaN(numero)) {
                input.value = "";
            }
        }
    });

    input.addEventListener("paste", (e) => {
        e.preventDefault();
        let texto = (e.clipboardData || window.clipboardData).getData("text");
        texto = texto.replace(/[^\d]/g, "");
        input.value = texto;
        input.dispatchEvent(new Event("input"));
    });
}

function aplicarRestriccionesGenerales() {
    limitarEnterosNoNegativos(document.getElementById("idPerfil"));
    limitarEnterosNoNegativos(document.getElementById("idEstadoUsuario"));
    limitarEnterosNoNegativos(document.getElementById("idPerfilPermiso"));
    limitarEnterosNoNegativos(document.getElementById("idModuloPermiso"));

    limitarSoloNumeros(document.getElementById("strNumeroCelular"), 10);
}

function validarLoginForm() {
    const form = document.getElementById("loginForm");
    limpiarErroresFormulario(form);

    const loginCorreo = document.getElementById("loginCorreo");
    const loginPassword = document.getElementById("loginPassword");

    let valido = true;

    if (!validarEmail(loginCorreo.value.trim())) {
        setError(loginCorreo, "Ingresa un correo válido.");
        valido = false;
    }

    if (!validarTexto(loginPassword.value, 3, 100)) {
        setError(loginPassword, "La contraseña debe tener entre 3 y 100 caracteres.");
        valido = false;
    }

    return valido;
}

function validarUsuarioFormularioComun() {
    const formCreate = document.getElementById("usuarioCreateForm");
    const formEdit = document.getElementById("usuarioEditForm");
    const form = formCreate || formEdit;

    if (!form) return false;

    limpiarErroresFormulario(form);

    const strNombreUsuario = document.getElementById("strNombreUsuario");
    const idPerfil = document.getElementById("idPerfil");
    const strPwd = document.getElementById("strPwd");
    const idEstadoUsuario = document.getElementById("idEstadoUsuario");
    const strCorreo = document.getElementById("strCorreo");
    const strNumeroCelular = document.getElementById("strNumeroCelular");

    let valido = true;

    if (!validarTextoSoloLetrasNumerosEspacios(strNombreUsuario.value, 3, 25)) {
        setError(strNombreUsuario, "El nombre de usuario debe tener entre 3 y 25 caracteres y solo usar letras, números y espacios.");
        valido = false;
    }

    if (!validarEnteroPositivo(idPerfil.value)) {
        setError(idPerfil, "El ID del perfil debe ser un número entero mayor a 0.");
        valido = false;
    }

    if (!validarTexto(strPwd.value, 4, 100)) {
        setError(strPwd, "La contraseña debe tener entre 4 y 100 caracteres.");
        valido = false;
    }

    if (!validarEnteroPositivo(idEstadoUsuario.value)) {
        setError(idEstadoUsuario, "Seleccione un estado válido.");
        valido = false;
    }

    if (!validarEmail(strCorreo.value)) {
        setError(strCorreo, "Ingrese un correo válido.");
        valido = false;
    }

    if (!validarCelular(strNumeroCelular.value)) {
        setError(strNumeroCelular, "El número celular debe tener exactamente 10 dígitos numéricos.");
        valido = false;
    }

    return valido;
}

function validarPerfilFormularioComun() {
    const formCreate = document.getElementById("perfilCreateForm");
    const formEdit = document.getElementById("perfilEditForm");
    const form = formCreate || formEdit;

    if (!form) return false;

    limpiarErroresFormulario(form);

    const strNombrePerfil = document.getElementById("strNombrePerfil");
    let valido = true;

    if (!validarTextoSoloLetrasNumerosEspacios(strNombrePerfil.value, 3, 100)) {
        setError(strNombrePerfil, "El nombre del perfil debe tener entre 3 y 100 caracteres y solo usar letras, números y espacios.");
        valido = false;
    }

    return valido;
}

function validarModuloFormularioComun() {
    const formCreate = document.getElementById("moduloCreateForm");
    const formEdit = document.getElementById("moduloEditForm");
    const form = formCreate || formEdit;

    if (!form) return false;

    limpiarErroresFormulario(form);

    const strNombreModulo = document.getElementById("strNombreModulo");
    let valido = true;

    if (!validarTextoSoloLetrasNumerosEspacios(strNombreModulo.value, 3, 100)) {
        setError(strNombreModulo, "El nombre del módulo debe tener entre 3 y 100 caracteres y solo usar letras, números y espacios.");
        valido = false;
    }

    return valido;
}

function validarPermisoPerfilFormularioComun() {
    const formCreate = document.getElementById("permisoCreateForm");
    const formEdit = document.getElementById("permisoEditForm");
    const form = formCreate || formEdit;

    if (!form) return false;

    limpiarErroresFormulario(form);

    const idPerfilPermiso = document.getElementById("idPerfilPermiso");
    const idModuloPermiso = document.getElementById("idModuloPermiso");

    let valido = true;

    if (!validarEnteroPositivo(idPerfilPermiso.value)) {
        setError(idPerfilPermiso, "Debes seleccionar un perfil válido.");
        valido = false;
    }

    if (!validarEnteroPositivo(idModuloPermiso.value)) {
        setError(idModuloPermiso, "Debes seleccionar un módulo válido.");
        valido = false;
    }

    return valido;
}

function validarImagenUsuario(inputId = "imagenUsuario") {
    const input = document.getElementById(inputId);
    if (!input || !input.files || input.files.length === 0) return true;

    const file = input.files[0];
    const extensionesPermitidas = ["image/png", "image/jpeg", "image/webp"];
    const maxSize = 2 * 1024 * 1024;

    if (!extensionesPermitidas.includes(file.type)) {
        Swal.fire({
            title: "Archivo no válido",
            text: "Solo se permiten imágenes PNG, JPG, JPEG o WEBP.",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
        input.value = "";
        return false;
    }

    if (file.size > maxSize) {
        Swal.fire({
            title: "Imagen demasiado grande",
            text: "La imagen no debe superar los 2 MB.",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
        input.value = "";
        return false;
    }

    return true;
}

document.addEventListener("DOMContentLoaded", () => {
    aplicarRestriccionesGenerales();
});