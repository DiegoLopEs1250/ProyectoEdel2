from app import create_app
from app.extensions import db
from app.models import EstadoUsuario, Perfil, Modulo

app = create_app()

with app.app_context():
    # Estados de usuario
    if not EstadoUsuario.query.first():
        db.session.add_all([
            EstadoUsuario(id=1, strDescripcion="Activo"),
            EstadoUsuario(id=2, strDescripcion="Inactivo")
        ])

    # Perfiles base
    if not Perfil.query.first():
        db.session.add_all([
            Perfil(strNombrePerfil="Administrador", bitAdministrador=True),
            Perfil(strNombrePerfil="Usuario", bitAdministrador=False)
        ])

    # Módulos base
    if not Modulo.query.first():
        db.session.add_all([
            Modulo(id=1, strNombreModulo="Usuario"),
            Modulo(id=2, strNombreModulo="Perfil"),
            Modulo(id=3, strNombreModulo="Modulo"),
            Modulo(id=5, strNombreModulo="Permisos"),
            Modulo(id=7, strNombreModulo="Principal 1.1"),
            Modulo(id=8, strNombreModulo="Principal 1.2"),
            Modulo(id=9, strNombreModulo="Principal 2.1"),
            Modulo(id=10, strNombreModulo="Principal 2.2"),
        ])

    db.session.commit()
    print("Datos base insertados correctamente.")