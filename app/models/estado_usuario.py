from app.extensions import db

class EstadoUsuario(db.Model):
    __tablename__ = "estadousuario"

    id = db.Column(db.Integer, primary_key=True)
    strDescripcion = db.Column(db.String(50), nullable=False)