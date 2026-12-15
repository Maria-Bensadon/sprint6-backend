
import IRepository from "./_IRepository.js";
import usuarios from "../models/usuario.js";


class UsuarioRepository extends IRepository {

    // metodo get
    async obtenerTodos() {
        try {
            // los datos se obtienen de la base de datos
            return await usuarios.find();
        } catch (error) {
            console.error('Error al obtener todos los usuarios (repo): ', error.message);
            throw error;
        }
    }

    async encontrar(id) {

        try {
            const encontrado = await usuarios.findById(id);
            console.log(`Usuario Encontrado`);
            return encontrado;

        } catch (error) {
            console.error(`Error: `, error.message);
            throw error;
        }
    }

    // sirve para la autenticacion
    async buscarEmail(datos) {

        try {
            const { email } = datos;
            const resultado = await usuarios.findOne({ email }, '+contrasenia');
            console.log(`Email Encontrado`);
            return resultado;

        } catch (error) {
            console.error(`Error: `, error.message);
            throw error;
        }
    }

    // metodo post
    async agregar(datos) {

        try {
            const nuevo = await usuarios.create(datos);
            console.log(`Agregado`);
            return nuevo;

        } catch (error) {
            console.error(`Error al agregar usuario`, error.message);
            throw error;
        }
    }

    // metodo put
    async editar(id, datos) {

        try {
            const editado = await usuarios.findByIdAndUpdate(id, datos);
            console.log(`actualización  de usuario exitosa`);
            return editado;
        } catch (error) {
            console.error('Error al actualizar usuario:', error.message);
            throw error;
        }

    }

    // metodo delete
    async eliminar(id) {

        try {
            const eliminado = await usuarios.findByIdAndDelete(id);
            console.log(`eliminación de usuario exitosa`);
            return eliminado;
        } catch (error) {
            console.error('Error al eliminar usuario', error.message);
            throw error;
        }
    }


};

export default new UsuarioRepository(); 