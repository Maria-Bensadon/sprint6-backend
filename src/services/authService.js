
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import usuarioRepository from "../repositories/usuarioRepository.js";
import { agregarAlumno } from "./alumnoService.js";


export async function registrarUsuario(datos, rol) {

    try {


        const { email, contrasenia, nombre, avatar } = datos;

        // 1. Verificar que no sea admin
        if ((rol !== "admin") && (!nombre)) {
            
            throw new Error(`Falta el nombre`); 
        }

        // 2. Verificar si ya existe el email
        const existe = await usuarioRepository.buscarEmail({ email });

        if (existe) {
            throw new Error(`El email ya esta registrado`);
        }

        // 3. Convertir a texto plano
        const encriptado = await bcrypt.hash(contrasenia, 10);

        // 4. Nueva instancia
        const nuevoUsuario = await usuarioRepository.agregar({
            email,
            contrasenia: encriptado
        });

        if (nuevoUsuario.rol !== "admin") {
            await agregarAlumno(
                {
                    usuarioID: nuevoUsuario._id,
                    nombre, 
                    avatar
                }
            );
        }


        // 4. Sobreescribir la contraseña
        nuevoUsuario.contrasenia = undefined;

        return nuevoUsuario;

    } catch (error) {

        console.error(`Error en registrarUsuario(): `, error.message);
        throw error;

    }


}

export async function loginUsuario(email, contrasenia) {

    try {

        
        const usuario = await usuarioRepository.buscarEmail({email});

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
            { expiresIn: "24h" }
        );

        usuario.contrasenia = undefined;

        return { usuario, token }

    } catch (error) {

        console.error(`Error en loginUsuario(): `, error.message);
        throw error;

    }
}