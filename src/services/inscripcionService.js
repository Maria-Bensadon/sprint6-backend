import InscripcionRepository from "../repositories/inscripcionRepository.js";
import CursoRepository from "../repositories/cursoRepository.js";
import AlumnoRepository from "../repositories/alumnoRepository.js";


export async function obtenerTodasLasInscripciones() {
    try {

        return await InscripcionRepository.obtenerTodos();

    } catch (error) {
        console.error(`Error en obtenerTodasLasInscripciones(): `, error.message);
        throw error;
    }
}

export async function obtenerPorId(id) {
    try {

        return await InscripcionRepository.encontrar(id);

    } catch (error) {
        console.error(`Error en obtenerPorId(): `, error.message);
        throw error;
    }
}

export async function obtenerPorAlumno(alumnoID) {
    try {

        return await InscripcionRepository.buscarPorAlumno(alumnoID);

    } catch (error) {
        console.error(`Error en obtenerPorAlumno(): `, error.message);
        throw error;
    }
}

export async function agregarInscripcion(datos) {
    try {

        const { usuarioID, cursoID } = datos;

        if (!usuarioID || !cursoID) {
            throw new Error(`Faltan datos obligatorios`);
        }

        // Buscar el alumno asociado al usuario logueado
        const alumno = await AlumnoRepository.buscarPorUsuario({ usuarioID });

        if (!alumno) {
            throw new Error(`No se encontró un perfil de alumno para este usuario`);
        }

        const alumnoID = alumno._id;

        // Verificar que el curso exista y obtener su nivel
        const curso = await CursoRepository.encontrar(cursoID);

        if (!curso) {
            throw new Error(`El curso no existe`);
        }

        // Verificar que no esté ya inscripto en ese curso
        const duplicado = await InscripcionRepository.buscarDuplicado(alumnoID, cursoID);

        if (duplicado) {
            throw new Error(`El alumno ya está inscripto en ese curso`);
        }

        return await InscripcionRepository.agregar({ alumnoID, cursoID, nivel: curso.nivel });

    } catch (error) {
        console.error(`Error en agregarInscripcion(): `, error.message);
        throw error;
    }
}

export async function editarInscripcion(id, datos) {
    try {

        const inscripcion = await InscripcionRepository.encontrar(id);

        if (!inscripcion) {
            throw new Error(`Inscripcion no encontrada`);
        }

        return await InscripcionRepository.editar(id, datos);

    } catch (error) {
        console.error(`Error en editarInscripcion(): `, error.message);
        throw error;
    }
}

export async function eliminarInscripcion(id) {
    try {

        return await InscripcionRepository.eliminar(id);

    } catch (error) {
        console.error(`Error en eliminarInscripcion(): `, error.message);
        throw error;
    }
}
