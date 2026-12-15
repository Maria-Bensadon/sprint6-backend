import bcrypt from "bcryptjs";
import UsuarioRepository from "../repositories/usuarioRepository.js";


export async function obtenerTodos() {
    try {
        return await UsuarioRepository.obtenerTodos();
    } catch (error) {
        console.error(`Error en obtenerTodos(): `, error.message);
    }
};

export async function obtenerPorId(id) {
    try {
        return await UsuarioRepository.encontrar(id);
    } catch (error) {
        console.error(`Error en obtenerPorId()`, error.message);
        throw error;
    }

};

export async function agregarUsuario(datos) {

    try {

        const { email, contrasenia, rol } = datos;

        // 1. Verificar si ya existe el email
        const existe = await UsuarioRepository.buscarEmail(email);

        if (existe) {
            throw new Error(`El email ya esta registrado`);
        }

        // 2. Convertir a texto plano
        const encriptado = await bcrypt.hash(contrasenia, 10);

        // 3. Nueva instancia
        const nuevoUsuario = await UsuarioRepository.agregar({
            email,
            contrasenia: encriptado,
            rol 
        });

        // 4. Sobreescribir la contraseña
        nuevoUsuario.contrasenia = undefined;

        return nuevoUsuario;


    } catch (error) {

        console.error(`Error en agregarUsuario(): `, error.message);
        throw error;
    }
};

export async function editarUsuario(id, datos) {
    try {

        // Si viene contraseña, encriptarla antes de guardar
        if (datos.contrasenia) {
            datos.contrasenia = await bcrypt.hash(datos.contrasenia, 10);
        }

        return await UsuarioRepository.editar(id, datos);

    } catch (error) {
        console.error(`Error en editarUsuario(): `, error.message);
        throw error;
    }
};

export async function eliminarUsuario(id) {
    try {
        return await UsuarioRepository.eliminar(id);
    } catch (error) {
        console.error(`Error en eliminarUsuario(): `, error.message);
        throw error;
    }
};


