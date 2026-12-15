import jwt from "jsonwebtoken";


export function verificarToken(req, res, next) {
    try {

        // 1. Obtener el encabezado Authorization
        const authHeader = req.headers['authorization'];

        // 2. Separar "Bearer <token>" y quedarse solo con el token (índice 1)
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({ mensaje: "Acceso denegado: token no proporcionado" });
        }

        // 4. Verificar firma y expiración del token con clave secreta
        const datosVerificados = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = datosVerificados; 


        next();

    } catch (error) {

        return res.status(401).json({ mensaje: "Token inválido o expirado" });

    }

}

// MIDDLEWARE 2: Verifica que el usuario logueado tenga rol de administrador
// Debe usarse siempre después de verificarToken, que ya cargó req.usuario
export function esAdmin(req, res, next) {

    if (req.usuario?.rol !== "admin") {
        
        return res.status(403).json({ mensaje: "Acceso denegado: se requiere rol de administrador" });
    }

    next();
}