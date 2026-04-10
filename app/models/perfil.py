from app.extensions import db

class Perfil(db.Model):
    __tablename__ = "perfil"

    id = db.Column(db.Integer, primary_key=True)
    strNombrePerfil = db.Column(db.String(100), nullable=False)
    bitAdministrador = db.Column(db.Boolean, nullable=False, default=False)