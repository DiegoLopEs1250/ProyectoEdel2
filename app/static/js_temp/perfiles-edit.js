document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("perfilEditForm");
    const id = form.dataset.perfilId;

    aplicarPermisosCRUD(MODULOS_IDS.perfiles);

    await cargarPerfil(id);

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarPerfilFormularioComun()) return;

        const payload = {
            strNombrePerfil: document.getElementById("strNombrePerfil").value.trim(),
            bitAdministrador: document.getElementById("bitAdministrador").checked
        };

        try {
            const response = await fetch(API_PERFILES.actualizar(id), {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                let mensaje = "Error al actualizar perfil.";
                try {
                    const errorData = await response.json();
                    mensaje = errorData.message || JSON.stringify(errorData);
                } catch {}
                throw new Error(mensaje);
            }

            await Swal.fire({
                title: "Correcto",
                text: "Perfil actualizado correctamente.",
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
});

async function cargarPerfil(id) {
    try {
        const response = await fetch(API_PERFILES.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el perfil.");
        }

        const perfil = await response.json();

        document.getElementById("strNombrePerfil").value = perfil.strNombrePerfil ?? "";
        document.getElementById("bitAdministrador").checked = !!perfil.bitAdministrador;
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: error.message,
            icon: "error",
            confirmButtonText: "Aceptar"
        }).then(() => {
            window.location.href = "/perfiles";
        });
    }
}