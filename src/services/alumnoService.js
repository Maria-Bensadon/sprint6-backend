import AlumnoRepository from "../repositories/alumnoRepository.js";

export async function obtenerTodosLosAlumnos() {
    try {
        return await AlumnoRepository.obtenerTodos();
    } catch (error) {
        console.error(`Error en obtenerTodosLosAlumnos(): `, error.message);
        throw error;
    }
};

export async function obtenerPorId(id) {
    try {
        return await AlumnoRepository.encontrar(id);
    } catch (error) {
        console.error(`Error en obtenerPorId(): `, error.message);
        throw error;
    }
};

export async function obtenerPorUsuario(datos) {
    try {
        const { usuarioID } = datos;
        return await AlumnoRepository.buscarPorUsuario({ usuarioID });
    } catch (error) {
        console.error(`Error en obtenerPorUsuario(): `, error.message);
        throw error;
    }
};

export async function agregarAlumno(datos) {
    try {
        const { usuarioID, nombre, avatar } = datos;

        const existe = await AlumnoRepository.buscarPorUsuario({ usuarioID });
        if (existe) {
            throw new Error(`El usuario ya tiene una ficha de alumno registrada`);
        }

        return await AlumnoRepository.agregar({
            usuarioID,
            nombre,
            avatar
        });
    } catch (error) {
        console.error(`Error en agregarAlumno(): `, error.message);
        throw error;
    }
};

export async function editarAlumno(id, datos) {
    try {
        const { nombre, avatar, usuarioID, rol } = datos;

        const alumno = await AlumnoRepository.encontrar(id);
        if (!alumno) {
            throw new Error(`Alumno no encontrado`);
        }

        if (rol !== 'admin' && alumno.usuarioID.toString() !== usuarioID) {
            throw new Error(`No tenés permiso para editar esta ficha`);
        }

        return await AlumnoRepository.editar(id, {
            nombre,
            avatar
        });
    } catch (error) {
        console.error(`Error en editarAlumno(): `, error.message);
        throw error;
    }
};

export async function eliminarAlumno(id) {
    try {
        return await AlumnoRepository.eliminar(id);
    } catch (error) {
        console.error(`Error en eliminarAlumno(): `, error.message);
        throw error;
    }
};