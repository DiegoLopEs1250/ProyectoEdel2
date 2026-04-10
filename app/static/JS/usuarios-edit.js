let imagenActualUsuario = null;

document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("usuarioEditForm");
    const id = form.dataset.usuarioId;
    const inputImagen = document.getElementById("imagenUsuario");
    const preview = document.getElementById("previewImagenUsuario");

    aplicarPermisosCRUD(MODULOS_IDS.usuarios);

    await cargarPerfilesUsuario();
    await cargarEstadosUsuario();
    await cargarUsuario(id);

    inputImagen.addEventListener("change", async () => {
        if (!validarImagenUsuario("imagenUsuario")) return;

        const file = inputImagen.files[0];
        if (file) {
            preview.src = await convertirArchivoABase64(file);
        }
    });

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarUsuarioFormularioComun()) return;
        if (!validarImagenUsuario("imagenUsuario")) return;

        let strImagen = imagenActualUsuario;

        if (inputImagen.files.length > 0) {
            strImagen = await convertirArchivoABase64(inputImagen.files[0], true);
        }

        const payload = {
            strNombreUsuario: document.getElementById("strNombreUsuario").value.trim(),
            idPerfil: parseInt(document.getElementById("idPerfil").value),
            strPwd: document.getElementById("strPwd").value.trim(),
            idEstadoUsuario: parseInt(document.getElementById("idEstadoUsuario").value),
            strCorreo: document.getElementById("strCorreo").value.trim(),
            strNumeroCelular: document.getElementById("strNumeroCelular").value.trim(),
            strImagen: strImagen
        };

        try {
            const response = await fetch(API_USUARIOS.actualizar(id), {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Error al actualizar usuario.");
            }

            await Swal.fire({
                title: "Correcto",
                text: data.message || "Usuario actualizado correctamente.",
                icon: "success",
                confirmButtonText: "Aceptar"
            });

            window.location.href = "/usuarios";
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: error.message,
                icon: "error",
                confirmButtonText: "Aceptar"
            });
        }
    });
});

async function cargarPerfilesUsuario() {
    const response = await fetch(API_PERFILES.listar);
    const perfiles = await response.json();

    const select = document.getElementById("idPerfil");
    select.innerHTML = `<option value="">Seleccione un perfil...</option>`;

    perfiles.forEach(perfil => {
        const option = document.createElement("option");
        option.value = perfil.id;
        option.textContent = perfil.strNombrePerfil;
        select.appendChild(option);
    });
}

async function cargarEstadosUsuario() {
    const response = await fetch(API_ESTADOS_USUARIO.listar);
    const estados = await response.json();

    const select = document.getElementById("idEstadoUsuario");
    select.innerHTML = `<option value="">Seleccione...</option>`;

    estados.forEach(estado => {
        const option = document.createElement("option");
        option.value = estado.id;
        option.textContent = estado.strDescripcion;
        select.appendChild(option);
    });
}

async function cargarUsuario(id) {
    try {
        const response = await fetch(API_USUARIOS.obtenerPorId(id));
        const usuario = await response.json();

        if (!response.ok) {
            throw new Error(usuario.message || "No se pudo obtener el usuario.");
        }

        document.getElementById("strNombreUsuario").value = usuario.strNombreUsuario ?? "";
        document.getElementById("idPerfil").value = usuario.idPerfil ?? "";
        document.getElementById("strPwd").value = usuario.strPwd ?? "";
        document.getElementById("idEstadoUsuario").value = usuario.idEstadoUsuario ?? "";
        document.getElementById("strCorreo").value = usuario.strCorreo ?? "";
        document.getElementById("strNumeroCelular").value = usuario.strNumeroCelular ?? "";

        imagenActualUsuario = usuario.strImagen || null;
        document.getElementById("previewImagenUsuario").src = usuario.strImagen
            ? `data:image/webp;base64,${usuario.strImagen}`
            : "/static/img/default-user.png";
    } catch (error) {
        Swal.fire("Error", error.message, "error").then(() => {
            window.location.href = "/usuarios";
        });
    }
}

function convertirArchivoABase64(file, soloContenido = false) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const resultado = reader.result;
            if (soloContenido) {
                resolve(resultado.split(",")[1]);
            } else {
                resolve(resultado);
            }
        };
        reader.onerror = error => reject(error);
    });
}