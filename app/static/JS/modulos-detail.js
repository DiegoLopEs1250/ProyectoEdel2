document.addEventListener("DOMContentLoaded", async () => {
    aplicarPermisosCRUD(MODULOS_IDS.modulos);

    const contenedor = document.getElementById("moduloDetalleData");
    const id = contenedor.dataset.moduloId;

    await cargarDetalleModulo(id);
});

async function cargarDetalleModulo(id) {
    const detalle = document.getElementById("moduloDetalle");

    try {
        const response = await fetch(API_MODULOS.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el detalle del módulo.");
        }

        const modulo = await response.json();

        detalle.innerHTML = `
            <div class="row g-3">
                <div class="col-md-6"><strong>ID:</strong> ${modulo.id ?? ""}</div>
                <div class="col-md-6"><strong>Nombre Módulo:</strong> ${modulo.strNombreModulo ?? ""}</div>
            </div>
        `;
    } catch (error) {
        detalle.innerHTML = `<p class="text-danger">${error.message}</p>`;
    }
}