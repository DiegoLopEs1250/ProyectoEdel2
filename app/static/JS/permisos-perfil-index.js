let listaPerfilesPermisos = [];
let listaModulosPermisos = [];
let listaPermisosCompleta = [];

document.addEventListener("DOMContentLoaded", async () => {
    await cargarCatalogosPermisos();
    llenarFiltroPerfiles();
    await cargarPermisos();

    document.getElementById("btnBuscarFiltro").addEventListener("click", aplicarFiltroPerfil);
    document.getElementById("btnLimpiarFiltro").addEventListener("click", limpiarFiltroPerfil);
});

async function cargarCatalogosPermisos() {
    try {
        const [responsePerfiles, responseModulos] = await Promise.all([
            fetch(API_PERFILES.listar),
            fetch(API_MODULOS.listar)
        ]);

        if (!responsePerfiles.ok) throw new Error("No se pudieron cargar los perfiles.");
        if (!responseModulos.ok) throw new Error("No se pudieron cargar los módulos.");

        listaPerfilesPermisos = await responsePerfiles.json();
        listaModulosPermisos = await responseModulos.json();
    } catch (error) {
        console.error(error);
        Swal.fire({
            title: "Error",
            text: error.message,
            icon: "error",
            confirmButtonText: "Aceptar"
        });
    }
}

function llenarFiltroPerfiles() {
    const select = document.getElementById("filtroPerfil");
    select.innerHTML = `<option value="">Todos los perfiles</option>`;

    listaPerfilesPermisos.forEach(perfil => {
        const option = document.createElement("option");
        option.value = perfil.id;
        option.textContent = perfil.strNombrePerfil;
        select.appendChild(option);
    });
}

async function cargarPermisos() {
    const tbody = document.getElementById("permisosBody");
    tbody.innerHTML = `<tr><td colspan="8" class="text-center">Cargando permisos...</td></tr>`;

    try {
        const response = await fetch(API_PERMISOS_PERFIL.listar);
        if (!response.ok) {
            throw new Error("No se pudieron obtener los permisos.");
        }

        listaPermisosCompleta = await response.json();

        renderizarTablaPermisos(listaPermisosCompleta);
    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center text-danger">${error.message}</td></tr>`;
    }
}

function aplicarFiltroPerfil() {
    const idPerfilSeleccionado = document.getElementById("filtroPerfil").value;

    let permisosFiltrados = listaPermisosCompleta;

    if (idPerfilSeleccionado) {
        permisosFiltrados = listaPermisosCompleta.filter(
            permiso => parseInt(permiso.idPerfil) === parseInt(idPerfilSeleccionado)
        );
    }

    renderizarTablaPermisos(permisosFiltrados);
}

function limpiarFiltroPerfil() {
    document.getElementById("filtroPerfil").value = "";
    renderizarTablaPermisos(listaPermisosCompleta);
}

function renderizarTablaPermisos(data) {
    const tbody = document.getElementById("permisosBody");

    if (!Array.isArray(data) || data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center">No hay permisos registrados.</td></tr>`;
        document.getElementById("permisosPagination").innerHTML = "";
        return;
    }

    tbody.innerHTML = "";

    data.forEach(permiso => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${obtenerNombrePerfilPermiso(permiso.idPerfil)}</td>
            <td>${obtenerNombreModuloPermiso(permiso.idModulo)}</td>
            <td>${permiso.bitAgregar ? "Sí" : "No"}</td>
            <td>${permiso.bitEditar ? "Sí" : "No"}</td>
            <td>${permiso.bitConsulta ? "Sí" : "No"}</td>
            <td>${permiso.bitEliminar ? "Sí" : "No"}</td>
            <td>${permiso.bitDetalle ? "Sí" : "No"}</td>
            <td class="text-center">
                <a class="btn btn-sm btn-info me-1" data-accion="detalle" href="/permisos-perfil/detalle/${permiso.id}">Detalle</a>
                <a class="btn btn-sm btn-warning me-1" data-accion="editar" href="/permisos-perfil/editar/${permiso.id}">Editar</a>
                <button class="btn btn-sm btn-danger" data-accion="eliminar" onclick="eliminarPermiso(${permiso.id})">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    aplicarPermisosCRUD(MODULOS_IDS.permisosPerfil);

    paginarTabla({
        tbodyId: "permisosBody",
        rowsPorPagina: 5,
        paginationContainerId: "permisosPagination"
    });
}

function obtenerNombrePerfilPermiso(idPerfil) {
    const perfil = listaPerfilesPermisos.find(p => parseInt(p.id) === parseInt(idPerfil));
    return perfil ? perfil.strNombrePerfil : idPerfil;
}

function obtenerNombreModuloPermiso(idModulo) {
    const modulo = listaModulosPermisos.find(m => parseInt(m.id) === parseInt(idModulo));
    return modulo ? modulo.strNombreModulo : idModulo;
}

async function eliminarPermiso(id) {
    const result = await Swal.fire({
        title: "¿Eliminar permiso?",
        text: "Se eliminará el registro de permisos.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    });

    if (!result.isConfirmed) return;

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

        await Swal.fire({
            title: "Eliminado",
            text: "El permiso fue eliminado correctamente.",
            icon: "success",
            confirmButtonText: "Aceptar"
        });

        await cargarPermisos();
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: error.message,
            icon: "error",
            confirmButtonText: "Aceptar"
        });
    }
}