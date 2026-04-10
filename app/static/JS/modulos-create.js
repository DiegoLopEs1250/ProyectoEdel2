document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("moduloCreateForm");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarModuloFormularioComun()) return;

        const payload = {
            strNombreModulo: document.getElementById("strNombreModulo").value.trim()
        };

        try {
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

            await Swal.fire({
                title: "Correcto",
                text: "Módulo creado correctamente.",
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

    aplicarPermisosCRUD(MODULOS_IDS.modulos);
});