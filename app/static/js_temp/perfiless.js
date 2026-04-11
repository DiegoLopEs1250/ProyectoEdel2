let perfilModal = null;
let detallePerfilModal = null;

document.addEventListener("DOMContentLoaded", () => {
    perfilModal = new bootstrap.Modal(document.getElementById("perfilModal"));
    detallePerfilModal = new bootstrap.Modal(document.getElementById("detallePerfilModal"));

    cargarPerfiles();

    document.getElementById("perfilForm").addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarPerfilForm()) return;

        const id = document.getElementById("perfilId").value;

        const payload = {
            strNombrePerfil: document.getElementById("strNombrePerfil").value.trim(),
            bitAdministrador: document.getElementById("bitAdministrador").checked
        };

        try {
            if (id) {
                await actualizarPerfil(id, payload);
                mostrarAlerta("Perfil actualizado correctamente.", "success");
            } else {
                await crearPerfil(payload);
                mostrarAlerta("Perfil creado correctamente.", "success");
            }

            perfilModal.hide();
            document.getElementById("perfilForm").reset();
            cargarPerfiles();
        } catch (error) {
            mostrarAlerta(error.message || "Ocurrió un error al guardar el perfil.", "danger");
        }
    });
});

async function cargarPerfiles() {
    const tbody = document.getElementById("perfilesBody");
    tbody.innerHTML = `<tr><td colspan="4" class="text-center">Cargando perfiles...</td></tr>`;

    try {
        const response = await fetch(API_PERFILES.listar);
        if (!response.ok) {
            throw new Error("No se pudieron obtener los perfiles.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4" class="text-center">No hay perfiles registrados.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";

        data.forEach(perfil => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${perfil.id ?? ""}</td>
                <td>${perfil.strNombrePerfil ?? ""}</td>
                <td>${perfil.bitAdministrador ? "Sí" : "No"}</td>
               <td class="text-center">
                    <button class="btn btn-sm btn-info me-1" data-accion="detalle" onclick="verDetallePerfil(${perfil.id})">Detalle</button>
                    <button class="btn btn-sm btn-warning me-1" data-accion="editar" onclick="editarPerfil(${perfil.id})">Editar</button>
                    <button class="btn btn-sm btn-danger" data-accion="eliminar" onclick="eliminarPerfil(${perfil.id})">Eliminar</button>
               </td>
            `;
            tbody.appendChild(tr);
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center text-danger">${error.message}</td></tr>`;
    }
    aplicarPermisosCRUD(MODULOS_IDS.perfiles);


    paginarTabla({
    tbodyId: "perfilesBody",
    rowsPorPagina: 5,
    paginationContainerId: "perfilesPagination"
    });
}

function abrirModalCrearPerfil() {
    document.getElementById("perfilModalLabel").textContent = "Crear perfil";
    document.getElementById("perfilForm").reset();
    document.getElementById("perfilId").value = "";
    document.getElementById("bitAdministrador").checked = false;
    limpiarErroresFormulario(document.getElementById("perfilForm"));
}

async function crearPerfil(payload) {
    const response = await fetch(API_PERFILES.crear, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensaje = "Error al crear perfil.";
        try {
            const errorData = await response.json();
            mensaje = errorData.message || JSON.stringify(errorData);
        } catch {}
        throw new Error(mensaje);
    }

    return await response.json().catch(() => ({}));
}

async function editarPerfil(id) {
    try {
        const response = await fetch(API_PERFILES.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el perfil.");
        }

        const perfil = await response.json();

        document.getElementById("perfilModalLabel").textContent = "Editar perfil";
        document.getElementById("perfilId").value = perfil.id ?? "";
        document.getElementById("strNombrePerfil").value = perfil.strNombrePerfil ?? "";
        document.getElementById("bitAdministrador").checked = !!perfil.bitAdministrador;

        limpiarErroresFormulario(document.getElementById("perfilForm"));
        perfilModal.show();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

async function actualizarPerfil(id, payload) {
    const response = await fetch(API_PERFILES.actualizar(id), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensaje = "Error al actualizar perfil.";
        try {
            const errorData = await response.json();
            mensaje = errorData.message || JSON.stringify(errorData);
        } catch {}
        throw new Error(mensaje);
    }

    return await response.json().catch(() => ({}));
}

async function eliminarPerfil(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar este perfil?");
    if (!confirmar) return;

    try {
        const response = await fetch(API_PERFILES.eliminar(id), {
            method: "DELETE"
        });

        if (!response.ok) {
            let mensaje = "Error al eliminar perfil.";
            try {
                const errorData = await response.json();
                mensaje = errorData.message || JSON.stringify(errorData);
            } catch {}
            throw new Error(mensaje);
        }

        mostrarAlerta("Perfil eliminado correctamente.", "success");
        cargarPerfiles();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

async function verDetallePerfil(id) {
    try {
        const response = await fetch(API_PERFILES.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el detalle del perfil.");
        }

        const perfil = await response.json();

        document.getElementById("detallePerfilContenido").innerHTML = `
            <p><strong>ID:</strong> ${perfil.id ?? ""}</p>
            <p><strong>Nombre Perfil:</strong> ${perfil.strNombrePerfil ?? ""}</p>
            <p><strong>Administrador:</strong> ${perfil.bitAdministrador ? "Sí" : "No"}</p>
        `;

        detallePerfilModal.show();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}