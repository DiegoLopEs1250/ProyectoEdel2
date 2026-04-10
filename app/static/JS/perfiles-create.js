document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("perfilCreateForm");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarPerfilFormularioComun()) return;

        const payload = {
            strNombrePerfil: document.getElementById("strNombrePerfil").value.trim(),
            bitAdministrador: document.getElementById("bitAdministrador").checked
        };

        try {
            const response = await fetch(API_PERFILES.crear, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                let mensaje = "Error al crear perfil.";
                try {
                    const errorData = await response.json();
                    mensaje = errorData.message || JSON.stringify(errorData);
                } catch {}
                throw new Error(mensaje);
            }

            await Swal.fire({
                title: "Correcto",
                text: "Perfil creado correctamente.",
                icon: "success",
                confirmButtonText: "Aceptar"
            });

            window.location.href = "/perfiles";
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: error.message,
                icon: "error",
                confirmButtonText: "Aceptar"
            });
        }
    });

    aplicarPermisosCRUD(MODULOS_IDS.perfiles);
});