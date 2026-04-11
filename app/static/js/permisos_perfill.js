let permisoModal = null;
let detallePermisoModal = null;

let listaPerfiles = [];
let listaModulos = [];

document.addEventListener("DOMContentLoaded", async () => {
    permisoModal = new bootstrap.Modal(document.getElementById("permisoModal"));
    detallePermisoModal = new bootstrap.Modal(document.getElementById("detallePermisoModal"));

    await cargarCombosPermisos();
    await cargarPermisos();

    document.getElementById("permisoForm").addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarPermisoPerfilForm()) return;

        const id = document.getElementById("permisoId").value;

        const payload = {
            idModulo: parseInt(document.getElementById("idModuloPermiso").value),
            idPerfil: parseInt(document.getElementById("idPerfilPermiso").value),
            bitAgregar: document.getElementById("bitAgregar").checked,
            bitEditar: document.getElementById("bitEditar").checked,
            bitConsulta: document.getElementById("bitConsulta").checked,
            bitEliminar: document.getElementById("bitEliminar").checked,
            bitDetalle: document.getElementById("bitDetalle").checked
        };

        try {
            if (id) {
                await actualizarPermiso(id, payload);
                mostrarAlerta("Permiso actualizado correctamente.", "success");
            } else {
                await crearPermiso(payload);
                mostrarAlerta("Permiso creado correctamente.", "success");
            }

            permisoModal.hide();
            document.getElementById("permisoForm").reset();
            await cargarCombosPermisos();
            await cargarPermisos();
        } catch (error) {
            mostrarAlerta(error.message || "Ocurrió un error al guardar el permiso.", "danger");
        }
    });
});

async function cargarCombosPermisos() {
    try {
        const [responsePerfiles, responseModulos] = await Promise.all([
            fetch(API_PERFILES.listar),
            fetch(API_MODULOS.listar)
        ]);

        if (!responsePerfiles.ok) {
            throw new Error("No se pudieron cargar los perfiles.");
        }

        if (!responseModulos.ok) {
            throw new Error("No se pudieron cargar los módulos.");
        }

        listaPerfiles = await responsePerfiles.json();
        listaModulos = await responseModulos.json();

        llenarSelectPerfiles();
        llenarSelectModulos();

    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

function llenarSelectPerfiles() {
    const select = document.getElementById("idPerfilPermiso");
    select.innerHTML = `<option value="">Seleccione un perfil...</option>`;

    listaPerfiles.forEach(perfil => {
        const option = document.createElement("option");
        option.value = perfil.id;
        option.textContent = perfil.strNombrePerfil;
        select.appendChild(option);
    });
}

function llenarSelectModulos() {
    const select = document.getElementById("idModuloPermiso");
    select.innerHTML = `<option value="">Seleccione un módulo...</option>`;

    listaModulos.forEach(modulo => {
        const option = document.createElement("option");
        option.value = modulo.id;
        option.textContent = modulo.strNombreModulo;
        select.appendChild(option);
    });
}

async function cargarPermisos() {
    const tbody = document.getElementById("permisosBody");
    tbody.innerHTML = `<tr><td colspan="9" class="text-center">Cargando permisos...</td></tr>`;

    try {
        const response = await fetch(API_PERMISOS_PERFIL.listar);
        if (!response.ok) {
            throw new Error("No se pudieron obtener los permisos.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="9" class="text-center">No hay permisos registrados.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";

        data.forEach(permiso => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${permiso.id ?? ""}</td>
                <td>${obtenerNombrePerfil(permiso.idPerfil)}</td>
                <td>${obtenerNombreModulo(permiso.idModulo)}</td>
                <td>${permiso.bitAgregar ? "Sí" : "No"}</td>
                <td>${permiso.bitEditar ? "Sí" : "No"}</td>
                <td>${permiso.bitConsulta ? "Sí" : "No"}</td>
                <td>${permiso.bitEliminar ? "Sí" : "No"}</td>
                <td>${permiso.bitDetalle ? "Sí" : "No"}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-info me-1" data-accion="detalle" onclick="verDetallePermiso(${permiso.id})">Detalle</button>
                    <button class="btn btn-sm btn-warning me-1" data-accion="editar" onclick="editarPermiso(${permiso.id})">Editar</button>
                    <button class="btn btn-sm btn-danger" data-accion="eliminar" onclick="eliminarPermiso(${permiso.id})">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="9" class="text-center text-danger">${error.message}</td></tr>`;
    }
    aplicarPermisosCRUD(MODULOS_IDS.permisosPerfil);

    paginarTabla({
    tbodyId: "permisosBody",
    rowsPorPagina: 5,
    paginationContainerId: "permisosPagination"
    });
}

function obtenerNombrePerfil(idPerfil) {
    const perfil = listaPerfiles.find(p => p.id == idPerfil);
    return perfil ? perfil.strNombrePerfil : idPerfil;
}

function obtenerNombreModulo(idModulo) {
    const modulo = listaModulos.find(m => m.id == idModulo);
    return modulo ? modulo.strNombreModulo : idModulo;
}

function abrirModalCrearPermiso() {
    document.getElementById("permisoModalLabel").textContent = "Crear permiso";
    document.getElementById("permisoForm").reset();
    document.getElementById("permisoId").value = "";

    document.getElementById("bitAgregar").checked = false;
    document.getElementById("bitEditar").checked = false;
    document.getElementById("bitConsulta").checked = false;
    document.getElementById("bitEliminar").checked = false;
    document.getElementById("bitDetalle").checked = false;

    limpiarErroresFormulario(document.getElementById("permisoForm"));
}

async function crearPermiso(payload) {
    const response = await fetch(API_PERMISOS_PERFIL.crear, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensaje = "Error al crear permiso.";
        try {
            const errorData = await response.json();
            mensaje = errorData.message || JSON.stringify(errorData);
        } catch {}
        throw new Error(mensaje);
    }

    return await response.json().catch(() => ({}));
}

async function editarPermiso(id) {
    try {
        const response = await fetch(API_PERMISOS_PERFIL.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el permiso.");
        }

        const permiso = await response.json();

        document.getElementById("permisoModalLabel").textContent = "Editar permiso";
        document.getElementById("permisoId").value = permiso.id ?? "";
        document.getElementById("idPerfilPermiso").value = permiso.idPerfil ?? "";
        document.getElementById("idModuloPermiso").value = permiso.idModulo ?? "";
        document.getElementById("bitAgregar").checked = !!permiso.bitAgregar;
        document.getElementById("bitEditar").checked = !!permiso.bitEditar;
        document.getElementById("bitConsulta").checked = !!permiso.bitConsulta;
        document.getElementById("bitEliminar").checked = !!permiso.bitEliminar;
        document.getElementById("bitDetalle").checked = !!permiso.bitDetalle;

        limpiarErroresFormulario(document.getElementById("permisoForm"));
        permisoModal.show();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

async function actualizarPermiso(id, payload) {
    const response = await fetch(API_PERMISOS_PERFIL.actualizar(id), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensaje = "Error al actualizar permiso.";
        try {
            const errorData = await response.json();
            mensaje = errorData.message || JSON.stringify(errorData);
        } catch {}
        throw new Error(mensaje);
    }

    return await response.json().catch(() => ({}));
}

async function eliminarPermiso(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar este permiso?");
    if (!confirmar) return;

    try {
        const response = await fetch(API_PERMISOS_PERFIL.eliminar(id), {
            method: "DELETE"
        });

        if (!response.ok) {
            let mensaje = "Error al eliminar permiso.";
            try {
                const errorData = await response.json();
                mensaje = errorData.message || JSON.stringify(errorData);
            } catch {}
            throw new Error(mensaje);
        }

        mostrarAlerta("Permiso eliminado correctamente.", "success");
        await cargarPermisos();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

async function verDetallePermiso(id) {
    try {
        const response = await fetch(API_PERMISOS_PERFIL.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el detalle del permiso.");
        }

        const permiso = await response.json();

        document.getElementById("detallePermisoContenido").innerHTML = `
            <p><strong>ID:</strong> ${permiso.id ?? ""}</p>
            <p><strong>Perfil:</strong> ${obtenerNombrePerfil(permiso.idPerfil)}</p>
            <p><strong>Módulo:</strong> ${obtenerNombreModulo(permiso.idModulo)}</p>
            <p><strong>Agregar:</strong> ${permiso.bitAgregar ? "Sí" : "No"}</p>
            <p><strong>Editar:</strong> ${permiso.bitEditar ? "Sí" : "No"}</p>
            <p><strong>Consultar:</strong> ${permiso.bitConsulta ? "Sí" : "No"}</p>
            <p><strong>Eliminar:</strong> ${permiso.bitEliminar ? "Sí" : "No"}</p>
            <p><strong>Detalle:</strong> ${permiso.bitDetalle ? "Sí" : "No"}</p>
        `;

        detallePermisoModal.show();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}