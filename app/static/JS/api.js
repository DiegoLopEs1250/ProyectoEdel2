const API_USUARIOS = {
    listar: "/api/usuarios",
    obtenerPorId: (id) => `/api/usuarios/${id}`,
    crear: "/api/usuarios",
    actualizar: (id) => `/api/usuarios/${id}`,
    eliminar: (id) => `/api/usuarios/${id}`
};

const API_PERFILES = {
    listar: "/api/perfiles",
    obtenerPorId: (id) => `/api/perfiles/${id}`,
    crear: "/api/perfiles",
    actualizar: (id) => `/api/perfiles/${id}`,
    eliminar: (id) => `/api/perfiles/${id}`
};

const API_MODULOS = {
    listar: "/api/modulos",
    obtenerPorId: (id) => `/api/modulos/${id}`,
    crear: "/api/modulos",
    actualizar: (id) => `/api/modulos/${id}`,
    eliminar: (id) => `/api/modulos/${id}`
};

const API_ESTADOS_USUARIO = {
    listar: "/api/estados-usuario"
};

const API_PERMISOS_PERFIL = {
    listar: "/api/permisos-perfil",
    obtenerPorId: (id) => `/api/permisos-perfil/${id}`,
    crear: "/api/permisos-perfil",
    actualizar: (id) => `/api/permisos-perfil/${id}`,
    eliminar: (id) => `/api/permisos-perfil/${id}`
};

const API_AUTH = {
    login: "/api/auth/login"
};