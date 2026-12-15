
class IRepository {

    obtenerTodos() {
        throw new Error("Método 'obtenerTodos()' no implementado");
    }

    encontrar(id) {
        throw new Error("Método 'encontrar()' no implementado");
    }

    crear(datos) {
        throw new Error("Método 'crear()' no implementado");
    }

    editar(id, datos) {
        throw new Error("Método 'editar()' no implementado");
    }

    eliminar(id) {
        throw new Error("Método 'eliminar()' no implementado");
    }

}

export default IRepository;