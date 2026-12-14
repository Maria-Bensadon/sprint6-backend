import jwt from "jsonwebtoken";

// MIDDLEWARE 1: Verifica que el usuario envíe un token válido
export function verificarToken(req, res, next) {
    try {
        // 1. Obtener el encabezado Authorization
        const authHeader = req.headers['authorization'];

        // 2. Separar "Bearer <token>" y quedarse solo con el token (índice 1)
        const token = authHeader && authHeader.split(' ')[1];

        // 3. Si no llegó token, cortar con error 401
        if (!token) {
            return res.status(401).json({ mensaje: "Acceso denegado: token no proporcionado" });
        }

        // 4. Verificar firma y expiración del token con la clave secreta
        const datosVerificados = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = datosVerificados; 

        // 5. Si el token es válido, continuar al siguiente middleware o controlador
        next();
    } catch (error) {
        return res.status(401).json({ mensaje: "Token inválido o expirado" });
    }
}

// MIDDLEWARE 2: Verifica que el usuario logueado tenga rol de administrador
export function esAdmin(req, res, next) {
    try {
        // 1. Obtener el encabezado Authorization
        const authHeader = req.headers['authorization'];

        // 2. Extraer el token
        const token = authHeader && authHeader.split(' ')[1];

        // 3. Si no llegó token, cortar con error 401
        if (!token) {
            return res.status(401).json({ mensaje: "Acceso denegado: token no proporcionado" });
        }

        // 4. Decodificar el token en una variable local (sin tocar req)
        const datosToken = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Verificar si el rol guardado en el token es "admin"
        if (datosToken.rol !== "admin") {
            return res.status(403).json({ mensaje: "Acceso denegado: se requiere rol de administrador" });
        }

        // 6. Si es admin, continuar al controlador
        next();
    } catch (error) {
        return res.status(401).json({ mensaje: "Token inválido o expirado" });
    }
}