document.addEventListener("DOMContentLoaded", async () => {
    aplicarPermisosCRUD(MODULOS_IDS.usuarios);

    const contenedor = document.getElementById("usuarioDetalleData");
    const id = contenedor.dataset.usuarioId;

    await cargarDetalleUsuario(id);
});

async function cargarDetalleUsuario(id) {
    const detalle = document.getElementById("usuarioDetalle");
    const imagen = document.getElementById("detalleImagenUsuario");

    try {
        const response = await fetch(API_USUARIOS.obtenerPorId(id));
        if (!response.ok) {
            throw new Error("No se pudo obtener el detalle del usuario.");
        }

        const usuario = await response.json();

        imagen.src = usuario.strImagen || "/static/img/default-user.png";

        detalle.innerHTML = `
            <div class="row g-3">
                <div class="col-md-6"><strong>ID:</strong> ${usuario.id ?? ""}</div>
                <div class="col-md-6"><strong>Nombre Usuario:</strong> ${usuario.strNombreUsuario ?? ""}</div>
                <div class="col-md-6"><strong>ID Perfil:</strong> ${usuario.idPerfil ?? ""}</div>
                <div class="col-md-6"><strong>Password:</strong> ${usuario.strPwd ?? ""}</div>
                <div class="col-md-6"><strong>Estado:</strong> ${obtenerTextoEstado(usuario.idEstadoUsuario)}</div>
                <div class="col-md-6"><strong>Correo:</strong> ${usuario.strCorreo ?? ""}</div>
                <div class="col-md-6"><strong>Celular:</strong> ${usuario.strNumeroCelular ?? ""}</div>
            </div>
        `;
    } catch (error) {
        detalle.innerHTML = `<p class="text-danger">${error.message}</p>`;
    }
}

function obtenerTextoEstado(idEstado) {
    if (idEstado == 1) return "Activo";
    if (idEstado == 2) return "Inactivo";
    return idEstado ?? "";
}