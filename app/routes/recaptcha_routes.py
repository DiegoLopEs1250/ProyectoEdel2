import requests
from flask import Blueprint, current_app, jsonify, request

recaptcha_bp = Blueprint("recaptcha_bp", __name__)

@recaptcha_bp.route("/api-local/recaptcha/verify", methods=["POST"])
def verify_recaptcha():
    try:
        data = request.get_json(silent=True) or {}
        token = data.get("token", "").strip()

        if not token:
            return jsonify({
                "success": False,
                "message": "No se recibió el token de reCAPTCHA."
            }), 400

        secret_key = current_app.config.get("RECAPTCHA_SECRET_KEY", "").strip()
        if not secret_key:
            return jsonify({
                "success": False,
                "message": "No está configurada la clave secreta de reCAPTCHA."
            }), 500

        response = requests.post(
            "https://www.google.com/recaptcha/api/siteverify",
            data={
                "secret": secret_key,
                "response": token
            },
            timeout=15
        )

        result = response.json()

        if result.get("success"):
            return jsonify({
                "success": True,
                "message": "reCAPTCHA válido."
            }), 200

        return jsonify({
            "success": False,
            "message": "reCAPTCHA no válido.",
            "errors": result.get("error-codes", [])
        }), 400

    except requests.RequestException as e:
        return jsonify({
            "success": False,
            "message": f"Error al verificar reCAPTCHA: {str(e)}"
        }), 500