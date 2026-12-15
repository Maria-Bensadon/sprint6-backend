import IRepository from "./_IRepository.js";
import inscripciones from "../models/inscripcion.js";


class InscripcionRepository extends IRepository {

    // metodo get
    async obtenerTodos() {
        try {
            return await inscripciones.find().populate('alumnoID').populate('cursoID');
        } catch (error) {
            console.error('Error al obtener todas las inscripciones (repo): ', error.message);
            throw error;
        }
    }

    async encontrar(id) {

        try {
            const encontrado = await inscripciones.findById(id).populate('alumnoID').populate('cursoID');
            console.log(`Inscripcion encontrada`);
            return encontrado;

        } catch (error) {
            console.error(`Error: `, error.message);
            throw error;
        }
    }

    async buscarPorAlumno(alumnoID) {

        try {
            return await inscripciones.find({ alumnoID }).populate('cursoID');

        } catch (error) {
            console.error(`Error al buscar inscripciones por alumno (repo): `, error.message);
            throw error;
        }
    }

    async buscarDuplicado(alumnoID, cursoID) {

        try {
            return await inscripciones.findOne({ alumnoID, cursoID });

        } catch (error) {
            console.error(`Error al verificar duplicado (repo): `, error.message);
            throw error;
        }
    }

    // metodo post
    async agregar(datos) {

        try {
            const nueva = await inscripciones.create(datos);
            console.log(`Inscripcion agregada`);
            return nueva;

        } catch (error) {
            console.error(`Error al agregar inscripcion`, error.message);
            throw error;
        }
    }

    // metodo put
    async editar(id, datos) {

        try {
            const editada = await inscripciones.findByIdAndUpdate(id, datos, { new: true });
            console.log(`Actualizacion de inscripcion exitosa`);
            return editada;

        } catch (error) {
            console.error('Error al actualizar inscripcion:', error.message);
            throw error;
        }
    }

    // metodo delete
    async eliminar(id) {

        try {
            const eliminada = await inscripciones.findByIdAndDelete(id);
            console.log(`Eliminacion de inscripcion exitosa`);
            return eliminada;

        } catch (error) {
            console.error('Error al eliminar inscripcion', error.message);
            throw error;
        }
    }

}

export default new InscripcionRepository();
