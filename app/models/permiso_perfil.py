from app.extensions import db

class PermisoPerfil(db.Model):
    __tablename__ = "permisoperfil"

    id = db.Column(db.Integer, primary_key=True)
    idModulo = db.Column(db.Integer, db.ForeignKey("modulo.id"), nullable=False)
    idPerfil = db.Column(db.Integer, db.ForeignKey("perfil.id"), nullable=False)
    bitAgregar = db.Column(db.Boolean, nullable=False, default=False)
    bitEditar = db.Column(db.Boolean, nullable=False, default=False)
    bitConsulta = db.Column(db.Boolean, nullable=False, default=False)
    bitEliminar = db.Column(db.Boolean, nullable=False, default=False)
    bitDetalle = db.Column(db.Boolean, nullable=False, default=False)

    modulo = db.relationship("Modulo", backref="permisos")
    perfil = db.relationship("Perfil", backref="permisos")

    __table_args__ = (
        db.UniqueConstraint("idModulo", "idPerfil", name="uq_modulo_perfil"),
    )