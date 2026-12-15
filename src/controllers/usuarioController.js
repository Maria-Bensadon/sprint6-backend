import {
    obtenerTodos, obtenerPorId,
    agregarUsuario,
    editarUsuario,
    eliminarUsuario
}
    from '../services/usuarioService.js';


// metodo get
export async function obtenerTodosController(req, res) {

    try {
        const usuarios = await obtenerTodos();

        if (!usuarios) {
            return res.status(404).send({ mensaje: `No se pudieron recuperar los usuarios` });
        }

        return res.status(200).send({ mensaje: "Usuarios recuperados", datos: usuarios });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error obtenerTodosController()`,
            error: error.message
        });
    }
}

export async function obtenerPorIdController(req, res) {

    try {

        const id = req.params.id;
        const usuario = await obtenerPorId(id);

        if (!usuario) {
            return res.status(404).send({
                mensaje: `Error 404 en obtenerPorIdController()`
            });
        }

        return res.status(200).send({ mensaje: "usuario recuperado", datos: usuario });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: obtenerPorIdController()`,
            error: error.message
        });
    }
}

// metodo post
export async function agregarUsuarioController(req, res) {

    try {

        const datos = req.body;
        const usuario = await agregarUsuario(datos);

        if (!usuario) {
            return res.status(400).send({
                mensaje: `Error 400 en agregarUsuarioController()`
            });
        }

        return res.status(201).send({ mensaje: "usuario agregado", datos: usuario });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: agregarUsuarioController()`,
            error: error.message
        });
    }
}


// metodo put
export async function editarUsuarioController(req, res) {

    try {

        const id = req.params.id;
        const datos = req.body;
        const usuario = await editarUsuario(id, datos);

        if (!usuario) {
            return res.status(404).send({
                mensaje: `Error 404 en editarUsuarioController()`
            });
        }

        return res.status(200).send({ mensaje: "usuario editado", datos: usuario });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: editarUsuarioController()`,
            error: error.message
        });
    }
}


// metodo delete
export async function eliminarUsuarioController(req, res) {

    try {

        const id = req.params.id;
        const usuario = await eliminarUsuario(id);

        if (!usuario) {
            return res.status(404).send({
                mensaje: `Error 404 en eliminarUsuarioController()`
            });
        }

        return res.status(200).send({ mensaje: "usuario eliminado", datos: usuario });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: eliminarUsuarioController()`,
            error: error.message
        });
    }
}

