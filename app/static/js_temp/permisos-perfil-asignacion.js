let perfilesAsignacion = [];
let modulosAsignacion = [];
let permisosExistentes = [];

document.addEventListener("DOMContentLoaded", async () => {
    await cargarPerfiles();
    await cargarModulos();

    document.getElementById("btnCargarPermisos").addEventListener("click", cargarTablaPermisosPerfil);
    document.getElementById("btnGuardarPermisos").addEventListener("click", guardarPermisosMasivos);
});

async function cargarPerfiles() {
    try {
        const response = await fetch(API_PERFILES.listar);
        if (!response.ok) throw new Error("No se pudieron cargar los perfiles.");

        perfilesAsignacion = await response.json();

        const select = document.getElementById("perfilSeleccionado");
        select.innerHTML = `<option value="">Seleccione un perfil...</option>`;

        perfilesAsignacion.forEach(perfil => {
            const option = document.createElement("option");
            option.value = perfil.id;
            option.textContent = perfil.strNombrePerfil;
            select.appendChild(option);
        });
    } catch (error) {
        Swal.fire("Error", error.message, "error");
    }
}

async function cargarModulos() {
    try {
        const response = await fetch(API_MODULOS.listar);
        if (!response.ok) throw new Error("No se pudieron cargar los módulos.");

        modulosAsignacion = await response.json();
    } catch (error) {
        Swal.fire("Error", error.message, "error");
    }
}

async function cargarTablaPermisosPerfil() {
    const idPerfil = document.getElementById("perfilSeleccionado").value;
    const tbody = document.getElementById("asignacionPermisosBody");

    if (!idPerfil) {
        Swal.fire("Atención", "Debes seleccionar un perfil.", "warning");
        return;
    }

    try {
        const response = await fetch(API_PERMISOS_PERFIL.listar);
        if (!response.ok) throw new Error("No se pudieron cargar los permisos.");

        permisosExistentes = await response.json();

        const permisosPerfil = permisosExistentes.filter(p => parseInt(p.idPerfil) === parseInt(idPerfil));

        tbody.innerHTML = "";

        modulosAsignacion.forEach(modulo => {
            const permiso = permisosPerfil.find(p => parseInt(p.idModulo) === parseInt(modulo.id));

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>
                    ${modulo.strNombreModulo}
                    <input type="hidden" class="modulo-id" value="${modulo.id}">
                    <input type="hidden" class="permiso-id" value="${permiso ? permiso.id : ''}">
                </td>
                <td class="text-center"><input type="checkbox" class="permiso-consulta" ${permiso?.bitConsulta ? "checked" : ""}></td>
                <td class="text-center"><input type="checkbox" class="permiso-detalle" ${permiso?.bitDetalle ? "checked" : ""}></td>
                <td class="text-center"><input type="checkbox" class="permiso-agregar" ${permiso?.bitAgregar ? "checked" : ""}></td>
                <td class="text-center"><input type="checkbox" class="permiso-editar" ${permiso?.bitEditar ? "checked" : ""}></td>
                <td class="text-center"><input type="checkbox" class="permiso-eliminar" ${permiso?.bitEliminar ? "checked" : ""}></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        Swal.fire("Error", error.message, "error");
    }
}

async function guardarPermisosMasivos() {
    const idPerfil = document.getElementById("perfilSeleccionado").value;
    const filas = document.querySelectorAll("#asignacionPermisosBody tr");

    if (!idPerfil) {
        Swal.fire("Atención", "Debes seleccionar un perfil.", "warning");
        return;
    }

    const confirmacion = await Swal.fire({
        title: "¿Guardar permisos?",
        text: "Se actualizarán los permisos del perfil seleccionado.",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí, guardar",
        cancelButtonText: "Cancelar"
    });

    if (!confirmacion.isConfirmed) return;

    try {
        for (const fila of filas) {
            const idModulo = parseInt(fila.querySelector(".modulo-id").value);
            const permisoId = fila.querySelector(".permiso-id").value;

            const payload = {
                idModulo: idModulo,
                idPerfil: parseInt(idPerfil),
                bitConsulta: fila.querySelector(".permiso-consulta").checked,
                bitDetalle: fila.querySelector(".permiso-detalle").checked,
                bitAgregar: fila.querySelector(".permiso-agregar").checked,
                bitEditar: fila.querySelector(".permiso-editar").checked,
                bitEliminar: fila.querySelector(".permiso-eliminar").checked
            };

            if (permisoId) {
                await fetch(API_PERMISOS_PERFIL.actualizar(permisoId), {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
            } else {
                await fetch(API_PERMISOS_PERFIL.crear, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
            }
        }

        await Swal.fire("Correcto", "Los permisos se guardaron correctamente.", "success");
        await cargarTablaPermisosPerfil();
    } catch (error) {
        Swal.fire("Error", "Ocurrió un problema al guardar los permisos.", "error");
    }
}