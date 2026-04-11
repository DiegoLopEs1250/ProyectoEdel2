let perfilesCreatePermisos = [];
let modulosCreatePermisos = [];

document.addEventListener("DOMContentLoaded", async () => {
    aplicarPermisosCRUD(MODULOS_IDS.permisosPerfil);

    await cargarCombosCreatePermisos();

    const form = document.getElementById("permisoCreateForm");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarPermisoPerfilFormularioComun()) return;

        const payload = {
            idModulo: parseInt(document.getElementById("idModuloPermiso").value),
            idPerfil: parseInt(document.getElementById("idPerfilPermiso").value),
            bitAgregar: document.getElementById("bitAgregar").checked,
            bitEditar: document.getElementById("bitEditar").checked,
            bitConsulta: document.getElementById("bitConsulta").checked,
            bitEliminar: document.getElementById("bitEliminar").checked,
            bitDetalle: document.getElementById("bitDetalle").checked
        };

        try {
            const response = await fetch(API_PERMISOS_PERFIL.crear, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                let mensaje = "Error al crear permiso.";
                try {
                    const errorData = await response.json();
                    mensaje = errorData.message || JSON.stringify(errorData);
                } catch {}
                throw new Error(mensaje);
            }

            await Swal.fire({
                title: "Correcto",
                text: "Permiso creado correctamente.",
                icon: "success",
                confirmButtonText: "Aceptar"
            });

            window.location.href = "/permisos-perfil";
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

async function cargarCombosCreatePermisos() {
    try {
        const [responsePerfiles, responseModulos] = await Promise.all([
            fetch(API_PERFILES.listar),
            fetch(API_MODULOS.listar)
        ]);

        if (!responsePerfiles.ok) throw new Error("No se pudieron cargar los perfiles.");
        if (!responseModulos.ok) throw new Error("No se pudieron cargar los módulos.");

        perfilesCreatePermisos = await responsePerfiles.json();
        modulosCreatePermisos = await responseModulos.json();

        llenarSelectCreatePermisos("idPerfilPermiso", perfilesCreatePermisos, "strNombrePerfil");
        llenarSelectCreatePermisos("idModuloPermiso", modulosCreatePermisos, "strNombreModulo");
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: error.message,
            icon: "error",
            confirmButtonText: "Aceptar"
        });
    }
}

function llenarSelectCreatePermisos(idSelect, items, campoTexto) {
    const select = document.getElementById(idSelect);
    select.innerHTML = `<option value="">Seleccione...</option>`;

    items.forEach(item => {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = item[campoTexto];
        select.appendChild(option);
    });
}