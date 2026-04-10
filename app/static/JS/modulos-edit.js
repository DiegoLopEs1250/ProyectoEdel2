document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("moduloEditForm");
    const id = form.dataset.moduloId;

    aplicarPermisosCRUD(MODULOS_IDS.modulos);

    await cargarModulo(id);

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarModuloFormularioComun()) return;

        const payload = {
            strNombreModulo: document.getElementById("strNombreModulo").value.trim()
        };

        try {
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

            await Swal.fire({
                title: "Correcto",
                text: "Módulo actualizado correctamente.",
                icon: "success",
                confirmButtonText: "Aceptar"
            });

            window.location.href = "/modulos";
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: error.message,
                icon: "error",
                confirmButtonText: "Aceptar"
            });
        }
    });
});

async function cargarModulo(id) {
    try {
        const response = await fetch(API_MODULOS.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el módulo.");
        }

        const modulo = await response.json();

        document.getElementById("strNombreModulo").value = modulo.strNombreModulo ?? "";
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: error.message,
            icon: "error",
            confirmButtonText: "Aceptar"
        }).then(() => {
            window.location.href = "/modulos";
        });
    }
}