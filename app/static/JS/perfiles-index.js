document.addEventListener("DOMContentLoaded", () => {
    cargarPerfiles();
});

async function cargarPerfiles() {
    const tbody = document.getElementById("perfilesBody");
    tbody.innerHTML = `<tr><td colspan="3" class="text-center">Cargando perfiles...</td></tr>`;

    try {
        const response = await fetch(API_PERFILES.listar);
        if (!response.ok) {
            throw new Error("No se pudieron obtener los perfiles.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = `<tr><td colspan="3" class="text-center">No hay perfiles registrados.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";

        data.forEach(perfil => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${perfil.strNombrePerfil ?? ""}</td>
                <td>${perfil.bitAdministrador ? "Sí" : "No"}</td>
                <td class="text-center">
                    <a class="btn btn-sm btn-info me-1" data-accion="detalle" href="/perfiles/detalle/${perfil.id}">Detalle</a>
                    <a class="btn btn-sm btn-warning me-1" data-accion="editar" href="/perfiles/editar/${perfil.id}">Editar</a>
                    <button class="btn btn-sm btn-danger" data-accion="eliminar" onclick="eliminarPerfil(${perfil.id}, '${escapeHtml(perfil.strNombrePerfil ?? "")}')">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        aplicarPermisosCRUD(MODULOS_IDS.perfiles);

        paginarTabla({
            tbodyId: "perfilesBody",
            rowsPorPagina: 5,
            paginationContainerId: "perfilesPagination"
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="3" class="text-center text-danger">${error.message}</td></tr>`;
    }
}

async function eliminarPerfil(id, nombre) {
    const result = await Swal.fire({
        title: "¿Eliminar perfil?",
        text: `Se eliminará el perfil ${nombre}.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    });

    if (!result.isConfirmed) return;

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

        await Swal.fire({
            title: "Eliminado",
            text: "El perfil fue eliminado correctamente.",
            icon: "success",
            confirmButtonText: "Aceptar"
        });

        cargarPerfiles();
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