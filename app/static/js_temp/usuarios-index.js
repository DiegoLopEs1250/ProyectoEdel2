let listaPerfilesUsuarios = [];

document.addEventListener("DOMContentLoaded", async () => {
    await cargarPerfilesUsuarios();
    cargarUsuarios();
});

async function cargarPerfilesUsuarios() {
    try {
        const response = await fetch(API_PERFILES.listar);
        if (!response.ok) {
            throw new Error("No se pudieron cargar los perfiles.");
        }

        listaPerfilesUsuarios = await response.json();
    } catch (error) {
        console.error(error);
        listaPerfilesUsuarios = [];
    }
}

function obtenerNombrePerfilUsuario(idPerfil) {
    const perfil = listaPerfilesUsuarios.find(p => parseInt(p.id) === parseInt(idPerfil));
    return perfil ? perfil.strNombrePerfil : idPerfil;
}

async function cargarUsuarios() {
    const tbody = document.getElementById("usuariosBody");
    tbody.innerHTML = `<tr><td colspan="8" class="text-center">Cargando usuarios...</td></tr>`;

    try {
        const response = await fetch(API_USUARIOS.listar);
        if (!response.ok) {
            throw new Error("No se pudieron obtener los usuarios.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" class="text-center">No hay usuarios registrados.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";

        data.forEach(usuario => {
            const imagenSrc = usuario.strImagen
                ? (usuario.strImagen.startsWith("data:image") ? usuario.strImagen : `data:image/webp;base64,${usuario.strImagen}`)
                : "/static/img/default-user.png";

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>
                    <img src="${imagenSrc}"
                         alt="Usuario"
                         class="rounded-circle"
                         style="width: 50px; height: 50px; object-fit: cover;">
                </td>
                <td>${usuario.strNombreUsuario ?? ""}</td>
                <td>${obtenerNombrePerfilUsuario(usuario.idPerfil)}</td>
                <td>${usuario.strPwd ?? ""}</td>
                <td>${obtenerTextoEstado(usuario.idEstadoUsuario)}</td>
                <td>${usuario.strCorreo ?? ""}</td>
                <td>${usuario.strNumeroCelular ?? ""}</td>
                <td class="text-center">
                    <a class="btn btn-sm btn-info me-1" data-accion="detalle" href="/usuarios/detalle/${usuario.id}">Detalle</a>
                    <a class="btn btn-sm btn-warning me-1" data-accion="editar" href="/usuarios/editar/${usuario.id}">Editar</a>
                    <button class="btn btn-sm btn-danger" data-accion="eliminar" onclick="eliminarUsuario(${usuario.id}, '${escapeHtml(usuario.strNombreUsuario ?? "")}')">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        aplicarPermisosCRUD(MODULOS_IDS.usuarios);

        paginarTabla({
            tbodyId: "usuariosBody",
            rowsPorPagina: 5,
            paginationContainerId: "usuariosPagination"
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center text-danger">${error.message}</td></tr>`;
    }
}

function obtenerTextoEstado(idEstado) {
    if (idEstado == 1) return "Activo";
    if (idEstado == 2) return "Inactivo";
    return idEstado ?? "";
}

async function eliminarUsuario(id, nombre) {
    const result = await Swal.fire({
        title: "¿Eliminar usuario?",
        text: `Se eliminará el usuario ${nombre}.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    });

    if (!result.isConfirmed) return;

    try {
        const response = await fetch(API_USUARIOS.eliminar(id), {
            method: "DELETE"
        });

        if (!response.ok) {
            let mensaje = "Error al eliminar usuario.";
            try {
                const errorData = await response.json();
                mensaje = errorData.message || JSON.stringify(errorData);
            } catch {}
            throw new Error(mensaje);
        }

        await Swal.fire({
            title: "Eliminado",
            text: "El usuario fue eliminado correctamente.",
            icon: "success",
            confirmButtonText: "Aceptar"
        });

        cargarUsuarios();
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: error.message,
            icon: "error",
            confirmButtonText: "Aceptar"
        });
    }
}

function escapeHtml(texto) {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}