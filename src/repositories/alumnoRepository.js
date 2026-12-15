import IRepository from "./_IRepository.js";
import alumnos from "../models/alumno.js";

class AlumnoRepository extends IRepository {

    // metodo get
    async obtenerTodos() {
        try {
            return await alumnos.find();
        } catch (error) {
            console.error('Error al obtener todos los alumnos (repo): ', error.message);
            throw error;
        }
    }

    async encontrar(id) {
        try {
            const encontrado = await alumnos.findById(id);
            console.log(`Encontrado`);
            return encontrado;
        } catch (error) {
            console.error(`Error: `, error.message);
            throw error;
        }
    }

    async buscarPorUsuario(datos) {
        try {
            const { usuarioID } = datos;

            const encontrado = await alumnos.findOne({ usuarioID });

            return encontrado;
            
        } catch (error) {
            console.error(`Error al buscar alumno por usuario (repo): `, error.message);
            throw error;
        }
    }

    // metodo post
    async agregar(datos) {
        try {
            const nuevo = await alumnos.create(datos);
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
            const editado = await alumnos.findByIdAndUpdate(id, datos);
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
            const eliminado = await alumnos.findByIdAndDelete(id);
            console.log(`eliminación correcta`);
            return eliminado;
        } catch (error) {
            console.error('Error al eliminar', error.message);
            throw error;
        }
    }

};

export default new AlumnoRepository();