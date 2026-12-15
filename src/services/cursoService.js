import CursoRepository from "../repositories/cursoRepository.js";


export async function obtenerTodosLosCursos() {
    
    try {
        return await CursoRepository.obtenerTodos();
    } catch (error) {
        console.error(`Error en obtenerTodosLosCursos(): `, error.message);
    }
};

export async function obtenerPorId(id) {

    try {

        return await CursoRepository.encontrar(id);

    } catch (error) {

        console.error(`Error en obtenerPorId(): `, error.message);
        throw error;
    }

};

export async function agregarCurso(datos) {

    try {
        return await CursoRepository.agregar(datos);
    } catch (error) {
        console.error(`Error en agregarCurso(): `, error.message);
        throw error;
    }
};

export async function editarCurso(id, datos) {
    try {
        return await CursoRepository.editar(id, datos);
    } catch (error) {
        console.error(`Error en editarCurso(): `, error.message);
        throw error;
    }
};

export async function eliminarCurso(id) {
    try {
        return await CursoRepository.eliminar(id);
    } catch (error) {
        console.error(`Error en eliminarCurso(): `, error.message);
        throw error;
    }
};

