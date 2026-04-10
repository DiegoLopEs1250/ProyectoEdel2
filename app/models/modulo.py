from app.extensions import db

class Modulo(db.Model):
    __tablename__ = "modulo"

    id = db.Column(db.Integer, primary_key=True)
    strNombreModulo = db.Column(db.String(100), nullable=False)