const MODULOS_IDS = {
    usuarios: 1,
    perfiles: 2,
    modulos: 3,
    permisosPerfil: 5,
    principal11: 7,
    principal12: 8,
    principal21: 9,
    principal22: 10
};

async function cargarPermisosUsuario() {
    const authUser = JSON.parse(localStorage.getItem("auth_user") || "{}");
    const idPerfil = parseInt(authUser.idPerfil);

    if (!idPerfil) {
        localStorage.removeItem("permisos");
        return [];
    }

    const response = await fetch(API_PERMISOS_PERFIL.listar);
    if (!response.ok) {
        throw new Error("No se pudieron cargar los permisos del perfil.");
    }

    const permisos = await response.json();
    const permisosPerfil = Array.isArray(permisos)
        ? permisos.filter(p => parseInt(p.idPerfil) === idPerfil)
        : [];

    localStorage.setItem("permisos", JSON.stringify(permisosPerfil));
    return permisosPerfil;
}

function obtenerPermisosGuardados() {
    return JSON.parse(localStorage.getItem("permisos") || "[]");
}

function obtenerPermisoModulo(idModulo) {
    const permisos = obtenerPermisosGuardados();
    return permisos.find(p => parseInt(p.idModulo) === parseInt(idModulo)) || null;
}

function tieneAccesoModulo(idModulo) {
    const permiso = obtenerPermisoModulo(idModulo);
    if (!permiso) return false;

    return !!(
        permiso.bitAgregar ||
        permiso.bitEditar ||
        permiso.bitConsulta ||
        permiso.bitEliminar ||
        permiso.bitDetalle
    );
}

function tienePermiso(idModulo, accion) {
    const permiso = obtenerPermisoModulo(idModulo);
    if (!permiso) return false;
    return !!permiso[accion];
}

function aplicarPermisosCRUD(idModulo) {
    const ruta = window.location.pathname;
    const rutasPublicas = ["/", "/login", "/no-autorizado", "/acceso-denegado"];

    if (rutasPublicas.includes(ruta)) return;

    const btnNuevo = document.getElementById("btnNuevo");
    const permiso = obtenerPermisoModulo(idModulo);

    if (!permiso || !permiso.bitConsulta) {
        window.location.href = "/acceso-denegado";
        return;
    }

    if (btnNuevo && !permiso.bitAgregar) {
        btnNuevo.style.display = "none";
    }

    document.querySelectorAll("[data-accion='detalle']").forEach(btn => {
        if (!permiso.bitDetalle) btn.style.display = "none";
    });

    document.querySelectorAll("[data-accion='editar']").forEach(btn => {
        if (!permiso.bitEditar) btn.style.display = "none";
    });

    document.querySelectorAll("[data-accion='eliminar']").forEach(btn => {
        if (!permiso.bitEliminar) btn.style.display = "none";
    });
}

function aplicarPermisosMenu() {
    const items = [
        { id: "menu-usuarios", moduloId: MODULOS_IDS.usuarios },
        { id: "menu-perfiles", moduloId: MODULOS_IDS.perfiles },
        { id: "menu-modulos", moduloId: MODULOS_IDS.modulos },
        { id: "menu-permisos", moduloId: MODULOS_IDS.permisosPerfil },
        { id: "menu-principal11", moduloId: MODULOS_IDS.principal11 },
        { id: "menu-principal12", moduloId: MODULOS_IDS.principal12 },
        { id: "menu-principal21", moduloId: MODULOS_IDS.principal21 },
        { id: "menu-principal22", moduloId: MODULOS_IDS.principal22 }
    ];

    items.forEach(item => {
        const el = document.getElementById(item.id);
        if (!el) return;

        if (!tieneAccesoModulo(item.moduloId)) {
            el.style.display = "none";
        }
    });

    const grupoPrincipal1 = document.getElementById("grupo-principal1");
    const grupoPrincipal2 = document.getElementById("grupo-principal2");

    const visiblePrincipal1 =
        tieneAccesoModulo(MODULOS_IDS.principal11) ||
        tieneAccesoModulo(MODULOS_IDS.principal12);

    const visiblePrincipal2 =
        tieneAccesoModulo(MODULOS_IDS.principal21) ||
        tieneAccesoModulo(MODULOS_IDS.principal22);

    if (grupoPrincipal1 && !visiblePrincipal1) {
        grupoPrincipal1.style.display = "none";
    }

    if (grupoPrincipal2 && !visiblePrincipal2) {
        grupoPrincipal2.style.display = "none";
    }
}

async function inicializarPermisosYMenu() {
    const ruta = window.location.pathname;
    const rutasPublicas = ["/", "/login", "/no-autorizado", "/acceso-denegado"];

    if (rutasPublicas.includes(ruta)) return;

    await cargarPermisosUsuario();
    aplicarPermisosMenu();
}