import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import usuarioRepository from "../repositories/usuarioRepository.js";


export async function registrarUsuario(datos) {

    try {

        // verificar si existe
        const existe = await usuarioRepository.buscarEmail(datos);

        if (existe) {
            throw new Error(`El email ya esta registrado`);
        }

        // convertir a texto plano
        const encriptado = await bcrypt.hash(datos.contrasenia, 10);

        // nueva instancia
        const nuevoUsuario = await usuarioRepository.agregarUsuario({
            ...datos,
            contrasenia: encriptado
        });

        nuevoUsuario.contrasenia = undefined;

        return nuevoUsuario;

    } catch (error) {

        console.error(`Error en registrarUsuario(): `, error.message);
        throw error;

    }


}

export async function loginUsuario(email, contrasenia) {

    try {

        const usuario = await usuarioRepository.buscarEmail(email);

        if (!usuario) {
            throw new Error(`Credenciales Inválidas`);
        }

        const validacion = await bcrypt.compare(contrasenia, usuario.contrasenia);

        if (!validacion) {
            throw new Error(`Credenciales inválidas`);
        }

        const token = jwt.sign({
            id: usuario._id,
            rol: usuario.rol
        },
            process.env.JWT_SECRET,
            { ex: "24h" }

        );

        usuario.contrasenia = undefined;

        return { usuario, token }

    } catch (error) {

        console.error(`Error en loginUsuario(): `, error.message);
        throw error;

    }
}