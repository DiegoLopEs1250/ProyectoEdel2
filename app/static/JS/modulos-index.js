document.addEventListener("DOMContentLoaded", () => {
    cargarModulos();
});

async function cargarModulos() {
    const tbody = document.getElementById("modulosBody");
    tbody.innerHTML = `<tr><td colspan="2" class="text-center">Cargando módulos...</td></tr>`;

    try {
        const response = await fetch(API_MODULOS.listar);
        if (!response.ok) {
            throw new Error("No se pudieron obtener los módulos.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="2" class="text-center">No hay módulos registrados.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";

        data.forEach(modulo => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${modulo.strNombreModulo ?? ""}</td>
                <td class="text-center">
                    <a class="btn btn-sm btn-info me-1" data-accion="detalle" href="/modulos/detalle/${modulo.id}">Detalle</a>
                    <a class="btn btn-sm btn-warning me-1" data-accion="editar" href="/modulos/editar/${modulo.id}">Editar</a>
                    <button class="btn btn-sm btn-danger" data-accion="eliminar" onclick="eliminarModulo(${modulo.id}, '${escapeHtml(modulo.strNombreModulo ?? "")}')">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        aplicarPermisosCRUD(MODULOS_IDS.modulos);

        paginarTabla({
            tbodyId: "modulosBody",
            rowsPorPagina: 5,
            paginationContainerId: "modulosPagination"
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="2" class="text-center text-danger">${error.message}</td></tr>`;
    }
}

async function eliminarModulo(id, nombre) {
    const result = await Swal.fire({
        title: "¿Eliminar módulo?",
        text: `Se eliminará el módulo ${nombre}.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    });

    if (!result.isConfirmed) return;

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

        await Swal.fire({
            title: "Eliminado",
            text: "El módulo fue eliminado correctamente.",
            icon: "success",
            confirmButtonText: "Aceptar"
        });

        cargarModulos();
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