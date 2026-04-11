let usuarioModal = null;
let detalleModal = null;

document.addEventListener("DOMContentLoaded", () => {
    usuarioModal = new bootstrap.Modal(document.getElementById("usuarioModal"));
    detalleModal = new bootstrap.Modal(document.getElementById("detalleModal"));

    cargarUsuarios();

    document.getElementById("usuarioForm").addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarUsuarioForm()) return;

        const id = document.getElementById("usuarioId").value;

        const payload = {
            strNombreUsuario: document.getElementById("strNombreUsuario").value.trim(),
            idPerfil: parseInt(document.getElementById("idPerfil").value),
            strPwd: document.getElementById("strPwd").value.trim(),
            idEstadoUsuario: parseInt(document.getElementById("idEstadoUsuario").value),
            strCorreo: document.getElementById("strCorreo").value.trim(),
            strNumeroCelular: document.getElementById("strNumeroCelular").value.trim()
        };

        try {
            if (id) {
                await actualizarUsuario(id, payload);
                mostrarAlerta("Usuario actualizado correctamente.", "success");
            } else {
                await crearUsuario(payload);
                mostrarAlerta("Usuario creado correctamente.", "success");
            }

            usuarioModal.hide();
            document.getElementById("usuarioForm").reset();
            cargarUsuarios();
        } catch (error) {
            mostrarAlerta(error.message || "Ocurrió un error al guardar.", "danger");
        }
    });
});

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
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${usuario.id ?? ""}</td>
                <td>${usuario.strNombreUsuario ?? ""}</td>
                <td>${usuario.idPerfil ?? ""}</td>
                <td>${usuario.strPwd ?? ""}</td>
                <td>${obtenerTextoEstado(usuario.idEstadoUsuario)}</td>
                <td>${usuario.strCorreo ?? ""}</td>
                <td>${usuario.strNumeroCelular ?? ""}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-info me-1" data-accion="detalle" onclick="verDetalle(${usuario.id})">Detalle</button>
                    <button class="btn btn-sm btn-warning me-1" data-accion="editar" onclick="editarUsuario(${usuario.id})">Editar</button>
                    <button class="btn btn-sm btn-danger" data-accion="eliminar" onclick="eliminarUsuario(${usuario.id})">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center text-danger">${error.message}</td></tr>`;
    }
    aplicarPermisosCRUD(MODULOS_IDS.usuarios);
    paginarTabla({
    tbodyId: "usuariosBody",
    rowsPorPagina: 5,
    paginationContainerId: "usuariosPagination"
});
}

function obtenerTextoEstado(idEstado) {
    if (idEstado == 1) return "Activo";
    if (idEstado == 2) return "Inactivo";
    return idEstado ?? "";
}

function abrirModalCrear() {
    document.getElementById("usuarioModalLabel").textContent = "Crear usuario";
    document.getElementById("usuarioForm").reset();
    document.getElementById("usuarioId").value = "";
    limpiarErroresFormulario(document.getElementById("usuarioForm"));
}

async function crearUsuario(payload) {
    const response = await fetch(API_USUARIOS.crear, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensaje = "Error al crear usuario.";
        try {
            const errorData = await response.json();
            mensaje = errorData.message || JSON.stringify(errorData);
        } catch {}
        throw new Error(mensaje);
    }

    return await response.json().catch(() => ({}));
}

async function editarUsuario(id) {
    try {
        const response = await fetch(API_USUARIOS.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el usuario.");
        }

        const usuario = await response.json();

        document.getElementById("usuarioModalLabel").textContent = "Editar usuario";
        document.getElementById("usuarioId").value = usuario.id ?? "";
        document.getElementById("strNombreUsuario").value = usuario.strNombreUsuario ?? "";
        document.getElementById("idPerfil").value = usuario.idPerfil ?? "";
        document.getElementById("strPwd").value = usuario.strPwd ?? "";
        document.getElementById("idEstadoUsuario").value = usuario.idEstadoUsuario ?? "";
        document.getElementById("strCorreo").value = usuario.strCorreo ?? "";
        document.getElementById("strNumeroCelular").value = usuario.strNumeroCelular ?? "";

        limpiarErroresFormulario(document.getElementById("usuarioForm"));
        usuarioModal.show();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

async function actualizarUsuario(id, payload) {
    const response = await fetch(API_USUARIOS.actualizar(id), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensaje = "Error al actualizar usuario.";
        try {
            const errorData = await response.json();
            mensaje = errorData.message || JSON.stringify(errorData);
        } catch {}
        throw new Error(mensaje);
    }

    return await response.json().catch(() => ({}));
}

async function eliminarUsuario(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar este usuario?");
    if (!confirmar) return;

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

        mostrarAlerta("Usuario eliminado correctamente.", "success");
        cargarUsuarios();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

async function verDetalle(id) {
    try {
        const response = await fetch(API_USUARIOS.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el detalle del usuario.");
        }

        const usuario = await response.json();

        document.getElementById("detalleContenido").innerHTML = `
            <p><strong>ID:</strong> ${usuario.id ?? ""}</p>
            <p><strong>Nombre Usuario:</strong> ${usuario.strNombreUsuario ?? ""}</p>
            <p><strong>ID Perfil:</strong> ${usuario.idPerfil ?? ""}</p>
            <p><strong>Password:</strong> ${usuario.strPwd ?? ""}</p>
            <p><strong>Estado:</strong> ${obtenerTextoEstado(usuario.idEstadoUsuario)}</p>
            <p><strong>Correo:</strong> ${usuario.strCorreo ?? ""}</p>
            <p><strong>Celular:</strong> ${usuario.strNumeroCelular ?? ""}</p>
        `;

        detalleModal.show();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}