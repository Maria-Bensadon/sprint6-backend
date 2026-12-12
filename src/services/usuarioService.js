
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
        return await UsuarioRepository.agregar(datos);
    } catch (error) {
        console.error(`Error en agregarUsuario(): `, error.message);
        throw error;
    }
};

export async function editarUsuario(id, datos) {
    try {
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


