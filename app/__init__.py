from flask import Flask
from config import Config
from app.extensions import db, migrate

def create_app():
    app = Flask(__name__, template_folder="templates", static_folder="static")
    app.config.from_object(Config)

    db.init_app(app)
    migrate.init_app(app, db)

    # importar modelos para que migrate los detecte
    from app.models import Perfil, EstadoUsuario, Modulo, Usuario, PermisoPerfil

    from app.routes.auth_routes import auth_bp
    from app.routes.dashboard_routes import dashboard_bp
    from app.routes.usuario_routes import usuario_bp
    from app.routes.perfil_routes import perfil_bp
    from app.routes.modulo_routes import modulo_bp
    from app.routes.permisos_perfil_routes import permisos_perfil_bp
    from app.routes.principales_routes import principales_bp
    from app.routes.error_routes import error_bp
    from app.routes.recaptcha_routes import recaptcha_bp

    from app.routes.api_estado_routes import api_estado_bp
    from app.routes.api_perfil_routes import api_perfil_bp
    from app.routes.api_modulo_routes import api_modulo_bp
    from app.routes.api_usuario_routes import api_usuario_bp
    from app.routes.api_permiso_routes import api_permiso_bp
    from app.routes.api_auth_routes import api_auth_bp
    
    app.register_blueprint(auth_bp)
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(usuario_bp)
    app.register_blueprint(perfil_bp)
    app.register_blueprint(modulo_bp)
    app.register_blueprint(permisos_perfil_bp)
    app.register_blueprint(principales_bp)
    app.register_blueprint(error_bp)
    app.register_blueprint(recaptcha_bp)
    app.register_blueprint(api_estado_bp)
    app.register_blueprint(api_perfil_bp)
    app.register_blueprint(api_modulo_bp)
    app.register_blueprint(api_usuario_bp)
    app.register_blueprint(api_permiso_bp)
    app.register_blueprint(api_auth_bp)
    return app