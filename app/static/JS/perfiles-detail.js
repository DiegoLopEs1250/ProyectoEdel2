document.addEventListener("DOMContentLoaded", async () => {
    aplicarPermisosCRUD(MODULOS_IDS.perfiles);

    const contenedor = document.getElementById("perfilDetalleData");
    const id = contenedor.dataset.perfilId;

    await cargarDetallePerfil(id);
});

async function cargarDetallePerfil(id) {
    const detalle = document.getElementById("perfilDetalle");

    try {
        const response = await fetch(API_PERFILES.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el detalle del perfil.");
        }

        const perfil = await response.json();

        detalle.innerHTML = `
            <div class="row g-3">
                <div class="col-md-6"><strong>ID:</strong> ${perfil.id ?? ""}</div>
                <div class="col-md-6"><strong>Nombre Perfil:</strong> ${perfil.strNombrePerfil ?? ""}</div>
                <div class="col-md-6"><strong>Administrador:</strong> ${perfil.bitAdministrador ? "Sí" : "No"}</div>
            </div>
        `;
    } catch (error) {
        detalle.innerHTML = `<p class="text-danger">${error.message}</p>`;
    }
}