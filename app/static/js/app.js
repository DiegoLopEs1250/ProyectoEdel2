function mostrarAlerta(mensaje, tipo = "success") {
    const contenedor = document.getElementById("alert-container");
    if (!contenedor) return;

    contenedor.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
            ${mensaje}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
        </div>
    `;
}

(function protegerVista() {
    const ruta = window.location.pathname;
    const rutasPublicas = ["/", "/login", "/no-autorizado", "/acceso-denegado"];

    if (rutasPublicas.includes(ruta)) {
        return;
    }

    const token = localStorage.getItem("token");
    const authUser = JSON.parse(localStorage.getItem("auth_user") || "{}");

    if (!token || !authUser.exp) {
        window.location.href = "/no-autorizado";
        return;
    }

    const ahora = Math.floor(Date.now() / 1000);

    if (authUser.exp <= ahora) {
        localStorage.removeItem("token");
        localStorage.removeItem("auth_user");
        localStorage.removeItem("permisos");
        window.location.href = "/no-autorizado";
    }
})();