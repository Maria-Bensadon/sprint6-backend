
import { loginUsuario, registrarUsuario } from '../services/authService.js';

export async function registrarController(req, res) {

    try {

        const datos = req.body;
        const resultado = await registrarUsuario(datos);

        return res.status(201).send({ mensaje: "Usuario Registrado", datos: resultado });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error registrarController()`,
            error: error.message
        });
    }
}

export async function loginController(req, res) {

    try {
        const { email, contrasenia } = req.body;
        
        const resultado = await loginUsuario(email, contrasenia);

        return res.status(200).send({ mensaje: "Sesión iniciada", datos: resultado });

    } catch (error) {

        res.status(401).send({
            mensaje: `Error loginController()`,
            error: error.message
        });

    }
}