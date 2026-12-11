import {
    obtenerTodosLosCursos, obtenerPorId,
    agregarCurso, editarCurso, eliminarCurso
}
    from '../services/cursoService.js';


// metodo get
export async function obtenerTodosController(req, res) {

    try {
        const cursos = await obtenerTodosLosCursos();

        if (!cursos) {
            return res.status(404).send({ mensaje: `No se puedieron recuperar los cursos` });
        }

        return res.status(200).send({ mensaje: "Cursos recuperados", datos: cursos });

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
        const curso = await obtenerPorId(id);

        if (!curso) {
            return res.status(404).send({
                mensaje: `Error 404 en obtenerPorIdController()`
            });
        }

        return res.status(200).send({ mensaje: "Curso recuperado", datos: curso });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: obtenerPorIdController()`,
            error: error.message
        });
    }
}

// metodo post
export async function agregarCursoController(req, res) {

    try {

        const datos = req.body;
        const curso = await agregarCurso(datos);

        if (!curso) {
            return res.status(400).send({
                mensaje: `Error 400 en agregarCursoController()`
            });
        }

        return res.status(201).send({ mensaje: "Curso agregado", datos: curso });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: agregarCursoController()`,
            error: error.message
        });
    }
}


// metodo put
export async function editarCursoController(req, res) {

    try {

        const id = req.params.id;
        const datos = req.body;
        const curso = await editarCurso(id, datos);

        if (!curso) {
            return res.status(404).send({
                mensaje: `Error 404 en editarCursoController()`
            });
        }

        return res.status(200).send({ mensaje: "Curso editado", datos: curso });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: editarCursoController()`,
            error: error.message
        });
    }
}


// metodo delete
export async function eliminarCursoController(req, res) {

    try {

        const id = req.params.id;
        const curso = await eliminarCurso(id);

        if (!curso) {
            return res.status(404).send({
                mensaje: `Error 404 en eliminarCursoController()`
            });
        }

        return res.status(200).send({ mensaje: "Curso eliminado", datos: curso });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: eliminarCursoController()`,
            error: error.message
        });
    }
}

