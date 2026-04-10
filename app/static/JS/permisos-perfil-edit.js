let perfilesEditPermisos = [];
let modulosEditPermisos = [];

document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("permisoEditForm");
    const id = form.dataset.permisoId;

    aplicarPermisosCRUD(MODULOS_IDS.permisosPerfil);

    await cargarCombosEditPermisos();
    await cargarPermiso(id);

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
            const response = await fetch(API_PERMISOS_PERFIL.actualizar(id), {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                let mensaje = "Error al actualizar permiso.";
                try {
                    const errorData = await response.json();
                    mensaje = errorData.message || JSON.stringify(errorData);
                } catch {}
                throw new Error(mensaje);
            }

            await Swal.fire({
                title: "Correcto",
                text: "Permiso actualizado correctamente.",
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

async function cargarCombosEditPermisos() {
    try {
        const [responsePerfiles, responseModulos] = await Promise.all([
            fetch(API_PERFILES.listar),
            fetch(API_MODULOS.listar)
        ]);

        if (!responsePerfiles.ok) throw new Error("No se pudieron cargar los perfiles.");
        if (!responseModulos.ok) throw new Error("No se pudieron cargar los módulos.");

        perfilesEditPermisos = await responsePerfiles.json();
        modulosEditPermisos = await responseModulos.json();

        llenarSelectEditPermisos("idPerfilPermiso", perfilesEditPermisos, "strNombrePerfil");
        llenarSelectEditPermisos("idModuloPermiso", modulosEditPermisos, "strNombreModulo");
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: error.message,
            icon: "error",
            confirmButtonText: "Aceptar"
        });
    }
}

function llenarSelectEditPermisos(idSelect, items, campoTexto) {
    const select = document.getElementById(idSelect);
    select.innerHTML = `<option value="">Seleccione...</option>`;

    items.forEach(item => {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = item[campoTexto];
        select.appendChild(option);
    });
}

async function cargarPermiso(id) {
    try {
        const response = await fetch(API_PERMISOS_PERFIL.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el permiso.");
        }

        const permiso = await response.json();

        document.getElementById("idPerfilPermiso").value = permiso.idPerfil ?? "";
        document.getElementById("idModuloPermiso").value = permiso.idModulo ?? "";
        document.getElementById("bitAgregar").checked = !!permiso.bitAgregar;
        document.getElementById("bitEditar").checked = !!permiso.bitEditar;
        document.getElementById("bitConsulta").checked = !!permiso.bitConsulta;
        document.getElementById("bitEliminar").checked = !!permiso.bitEliminar;
        document.getElementById("bitDetalle").checked = !!permiso.bitDetalle;
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: error.message,
            icon: "error",
            confirmButtonText: "Aceptar"
        }).then(() => {
            window.location.href = "/permisos-perfil";
        });
    }
}