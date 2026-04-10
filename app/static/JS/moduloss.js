let moduloModal = null;
let detalleModuloModal = null;

document.addEventListener("DOMContentLoaded", () => {
    moduloModal = new bootstrap.Modal(document.getElementById("moduloModal"));
    detalleModuloModal = new bootstrap.Modal(document.getElementById("detalleModuloModal"));

    cargarModulos();

    document.getElementById("moduloForm").addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarModuloForm()) return;

        const id = document.getElementById("moduloId").value;

        const payload = {
            strNombreModulo: document.getElementById("strNombreModulo").value.trim()
        };

        try {
            if (id) {
                await actualizarModulo(id, payload);
                mostrarAlerta("Módulo actualizado correctamente.", "success");
            } else {
                await crearModulo(payload);
                mostrarAlerta("Módulo creado correctamente.", "success");
            }

            moduloModal.hide();
            document.getElementById("moduloForm").reset();
            cargarModulos();
        } catch (error) {
            mostrarAlerta(error.message || "Ocurrió un error al guardar el módulo.", "danger");
        }
    });
});

async function cargarModulos() {
    const tbody = document.getElementById("modulosBody");
    tbody.innerHTML = `<tr><td colspan="3" class="text-center">Cargando módulos...</td></tr>`;

    try {
        const response = await fetch(API_MODULOS.listar);
        if (!response.ok) {
            throw new Error("No se pudieron obtener los módulos.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="3" class="text-center">No hay módulos registrados.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";

        data.forEach(modulo => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${modulo.id ?? ""}</td>
                <td>${modulo.strNombreModulo ?? ""}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-info me-1" data-accion="detalle" onclick="verDetalleModulo(${modulo.id})">Detalle</button>
                    <button class="btn btn-sm btn-warning me-1" data-accion="editar" onclick="editarModulo(${modulo.id})">Editar</button>
                    <button class="btn btn-sm btn-danger" data-accion="eliminar" onclick="eliminarModulo(${modulo.id})">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="3" class="text-center text-danger">${error.message}</td></tr>`;
    }
    aplicarPermisosCRUD(MODULOS_IDS.modulos);
    paginarTabla({
    tbodyId: "modulosBody",
    rowsPorPagina: 5,
    paginationContainerId: "modulosPagination"
    });
}

function abrirModalCrearModulo() {
    document.getElementById("moduloModalLabel").textContent = "Crear módulo";
    document.getElementById("moduloForm").reset();
    document.getElementById("moduloId").value = "";
    limpiarErroresFormulario(document.getElementById("moduloForm"));
}

async function crearModulo(payload) {
    const response = await fetch(API_MODULOS.crear, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensaje = "Error al crear módulo.";
        try {
            const errorData = await response.json();
            mensaje = errorData.message || JSON.stringify(errorData);
        } catch {}
        throw new Error(mensaje);
    }

    return await response.json().catch(() => ({}));
}

async function editarModulo(id) {
    try {
        const response = await fetch(API_MODULOS.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el módulo.");
        }

        const modulo = await response.json();

        document.getElementById("moduloModalLabel").textContent = "Editar módulo";
        document.getElementById("moduloId").value = modulo.id ?? "";
        document.getElementById("strNombreModulo").value = modulo.strNombreModulo ?? "";

        limpiarErroresFormulario(document.getElementById("moduloForm"));
        moduloModal.show();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

async function actualizarModulo(id, payload) {
    const response = await fetch(API_MODULOS.actualizar(id), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensaje = "Error al actualizar módulo.";
        try {
            const errorData = await response.json();
            mensaje = errorData.message || JSON.stringify(errorData);
        } catch {}
        throw new Error(mensaje);
    }

    return await response.json().catch(() => ({}));
}

async function eliminarModulo(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar este módulo?");
    if (!confirmar) return;

    try {
        const response = await fetch(API_MODULOS.eliminar(id), {
            method: "DELETE"
        });

        if (!response.ok) {
            let mensaje = "Error al eliminar módulo.";
            try {
                const errorData = await response.json();
                mensaje = errorData.message || JSON.stringify(errorData);
            } catch {}
            throw new Error(mensaje);
        }

        mostrarAlerta("Módulo eliminado correctamente.", "success");
        cargarModulos();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}

async function verDetalleModulo(id) {
    try {
        const response = await fetch(API_MODULOS.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el detalle del módulo.");
        }

        const modulo = await response.json();

        document.getElementById("detalleModuloContenido").innerHTML = `
            <p><strong>ID:</strong> ${modulo.id ?? ""}</p>
            <p><strong>Nombre Módulo:</strong> ${modulo.strNombreModulo ?? ""}</p>
        `;

        detalleModuloModal.show();
    } catch (error) {
        mostrarAlerta(error.message, "danger");
    }
}