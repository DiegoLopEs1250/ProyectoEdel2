document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");

    if (!loginForm) return;

    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validarLoginForm()) return;

        const recaptchaToken =
            typeof grecaptcha !== "undefined" ? grecaptcha.getResponse() : "";

        if (!recaptchaToken || recaptchaToken.trim() === "") {
            mostrarAlerta("Debes completar el reCAPTCHA.", "warning");
            return;
        }

        try {
            const recaptchaResponse = await fetch("/api-local/recaptcha/verify", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    token: recaptchaToken
                })
            });

            const recaptchaData = await recaptchaResponse.json();

            if (!recaptchaResponse.ok || !recaptchaData.success) {
                throw new Error(recaptchaData.message || "No se pudo validar el reCAPTCHA.");
            }

            const payload = {
                strCorreo: document.getElementById("loginCorreo").value.trim(),
                strPwd: document.getElementById("loginPassword").value.trim()
            };

            const response = await fetch(API_AUTH.login, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                let mensaje = "No se pudo iniciar sesión.";

                try {
                    const errorData = await response.json();
                    mensaje = errorData.message || mensaje;
                } catch {}

                throw new Error(mensaje);
            }

            const data = await response.json();

            if (!data.token) {
                throw new Error("La API no devolvió un token válido.");
            }

            const usuarioToken = parseJwt(data.token);

            localStorage.setItem("token", data.token);
            localStorage.setItem("auth_user", JSON.stringify(usuarioToken));

            window.location.href = "/dashboard";
        } catch (error) {
            if (typeof grecaptcha !== "undefined") {
                grecaptcha.reset();
            }

            mostrarAlerta(error.message || "No se pudo iniciar sesión.", "danger");
        }
    });
});

function parseJwt(token) {
    try {
        const base64Url = token.split(".")[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split("")
                .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                .join("")
        );

        const payload = JSON.parse(jsonPayload);

        return {
            idUsuario: payload.unique_name || "",
            nombreUsuario: payload.NombreUsuario || "",
            idPerfil: payload.IdPerfil || "",
            exp: payload.exp || 0
        };
    } catch (e) {
        return {};
    }
}

function estaAutenticado() {
    const token = localStorage.getItem("token");
    if (!token) return false;

    const usuario = JSON.parse(localStorage.getItem("auth_user") || "{}");
    if (!usuario.exp) return false;

    const ahora = Math.floor(Date.now() / 1000);
    return usuario.exp > ahora;
}

function cerrarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("permisos");
    window.location.href = "/login";
}