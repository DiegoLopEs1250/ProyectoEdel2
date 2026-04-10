from app.extensions import db

class Usuario(db.Model):
    __tablename__ = "usuario"

    id = db.Column(db.Integer, primary_key=True)
    strNombreUsuario = db.Column(db.String(100), nullable=False)
    idPerfil = db.Column(db.Integer, db.ForeignKey("perfil.id"), nullable=False)
    strPwd = db.Column(db.String(255), nullable=False)
    idEstadoUsuario = db.Column(db.Integer, db.ForeignKey("estadousuario.id"), nullable=False)
    strCorreo = db.Column(db.String(150), nullable=False, unique=True)
    strNumeroCelular = db.Column(db.String(10), nullable=False)
    strImagen = db.Column(db.Text, nullable=True)

    perfil = db.relationship("Perfil", backref="usuarios")
    estado = db.relationship("EstadoUsuario", backref="usuarios")