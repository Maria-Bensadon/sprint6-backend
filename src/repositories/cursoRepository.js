
import IRepository from "./_IRepository.js";
import cursos from "../models/curso.js";


class CursoRepository extends IRepository {

    // metodo get
    async obtenerTodos() {
        try {
            // los datos se obtienen de la base de datos
            return await cursos.find();
        } catch (error) {
            console.error('Error al obtener todos los cursos (repo): ', error.message);
            throw error;
        }
    }

    async encontrar(id) {

        try {
            const encontrado = await cursos.findById(id);
            console.log(`Encontrado`);
            return encontrado;

        } catch (error) {
            console.error(`Error: `, error.message);
            throw error;
        }
    }

    // metodo post
    async agregar(datos) {

        try {
            const nuevo = await cursos.create(datos);
            console.log(`Agregado`);
            return nuevo;
        } catch (error) {
            console.error(`Error al agregar`, error.message);
            throw error;
        }
    }

    // metodo put
    async editar(id, datos) {

        try {
            const editado = await cursos.findByIdAndUpdate(id, datos);
            console.log(`actualización correcta`);
            return editado;
        } catch (error) {
            console.error('Error al actualizar:', error.message);
            throw error;
        }

    }

    // metodo delete
    async eliminar(id) {

        try {
            const eliminado = await cursos.findByIdAndDelete(id);
            console.log(`eliminación correcta`);
            return eliminado;
        } catch (error) {
            console.error('Error al eliminar', error.message);
            throw error;
        }
    }


}; 

export default new CursoRepository(); 