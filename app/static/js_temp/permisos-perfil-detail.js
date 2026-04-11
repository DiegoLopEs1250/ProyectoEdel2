let perfilesDetallePermisos = [];
let modulosDetallePermisos = [];

document.addEventListener("DOMContentLoaded", async () => {
    aplicarPermisosCRUD(MODULOS_IDS.permisosPerfil);

    const contenedor = document.getElementById("permisoDetalleData");
    const id = contenedor.dataset.permisoId;

    await cargarCatalogosDetallePermisos();
    await cargarDetallePermiso(id);
});

async function cargarCatalogosDetallePermisos() {
    try {
        const [responsePerfiles, responseModulos] = await Promise.all([
            fetch(API_PERFILES.listar),
            fetch(API_MODULOS.listar)
        ]);

        if (responsePerfiles.ok) {
            perfilesDetallePermisos = await responsePerfiles.json();
        }

        if (responseModulos.ok) {
            modulosDetallePermisos = await responseModulos.json();
        }
    } catch (error) {
        console.error(error);
    }
}

async function cargarDetallePermiso(id) {
    const detalle = document.getElementById("permisoDetalle");

    try {
        const response = await fetch(API_PERMISOS_PERFIL.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el detalle del permiso.");
        }

        const permiso = await response.json();

        detalle.innerHTML = `
            <div class="row g-3">
                <div class="col-md-6"><strong>ID:</strong> ${permiso.id ?? ""}</div>
                <div class="col-md-6"><strong>Perfil:</strong> ${obtenerNombrePerfilDetalle(permiso.idPerfil)}</div>
                <div class="col-md-6"><strong>Módulo:</strong> ${obtenerNombreModuloDetalle(permiso.idModulo)}</div>
                <div class="col-md-6"><strong>Agregar:</strong> ${permiso.bitAgregar ? "Sí" : "No"}</div>
                <div class="col-md-6"><strong>Editar:</strong> ${permiso.bitEditar ? "Sí" : "No"}</div>
                <div class="col-md-6"><strong>Consultar:</strong> ${permiso.bitConsulta ? "Sí" : "No"}</div>
                <div class="col-md-6"><strong>Eliminar:</strong> ${permiso.bitEliminar ? "Sí" : "No"}</div>
                <div class="col-md-6"><strong>Detalle:</strong> ${permiso.bitDetalle ? "Sí" : "No"}</div>
            </div>
        `;
    } catch (error) {
        detalle.innerHTML = `<p class="text-danger">${error.message}</p>`;
    }
}

function obtenerNombrePerfilDetalle(idPerfil) {
    const perfil = perfilesDetallePermisos.find(p => parseInt(p.id) === parseInt(idPerfil));
    return perfil ? perfil.strNombrePerfil : idPerfil;
}

function obtenerNombreModuloDetalle(idModulo) {
    const modulo = modulosDetallePermisos.find(m => parseInt(m.id) === parseInt(idModulo));
    return modulo ? modulo.strNombreModulo : idModulo;
}