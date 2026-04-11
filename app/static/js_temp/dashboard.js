document.addEventListener("DOMContentLoaded", () => {
    const authUser = JSON.parse(localStorage.getItem("auth_user") || "{}");

    const nombre = document.getElementById("dashboardNombreUsuario");
    if (nombre) {
        nombre.textContent = authUser.nombreUsuario || "usuario";
    }

    ocultarCardsSinPermiso();
});

function ocultarCardsSinPermiso() {
    const cards = [
        { id: "card-usuarios", moduloId: MODULOS_IDS.usuarios },
        { id: "card-perfiles", moduloId: MODULOS_IDS.perfiles },
        { id: "card-modulos", moduloId: MODULOS_IDS.modulos },
        { id: "card-permisos", moduloId: MODULOS_IDS.permisosPerfil },
        { id: "card-principal11", moduloId: MODULOS_IDS.principal11 },
        { id: "card-principal12", moduloId: MODULOS_IDS.principal12 },
        { id: "card-principal21", moduloId: MODULOS_IDS.principal21 },
        { id: "card-principal22", moduloId: MODULOS_IDS.principal22 }
    ];

    cards.forEach(card => {
        const el = document.getElementById(card.id);
        if (!el) return;

        if (!tieneAccesoModulo(card.moduloId)) {
            el.style.display = "none";
        }
    });
}