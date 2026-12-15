import {
    obtenerTodasLasInscripciones,
    obtenerPorId,
    obtenerPorAlumno,
    agregarInscripcion,
    editarInscripcion,
    eliminarInscripcion
} from '../services/inscripcionService.js';


// metodo get
export async function obtenerTodosController(req, res) {
    try {

        const inscripciones = await obtenerTodasLasInscripciones();

        if (!inscripciones) {
            return res.status(404).send({ mensaje: `No se pudieron recuperar las inscripciones` });
        }

        return res.status(200).send({ mensaje: "Inscripciones recuperadas", datos: inscripciones });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error obtenerTodosController()`,
            error: error.message
        });
    }
}

export async function obtenerPorIdController(req, res) {
    try {

        const { id } = req.params;
        const inscripcion = await obtenerPorId(id);

        if (!inscripcion) {
            return res.status(404).send({ mensaje: `Error 404 en obtenerPorIdController()` });
        }

        return res.status(200).send({ mensaje: "Inscripcion recuperada", datos: inscripcion });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: obtenerPorIdController()`,
            error: error.message
        });
    }
}

export async function obtenerPorAlumnoController(req, res) {
    try {

        const { alumnoID } = req.params;
        
        const inscripciones = await obtenerPorAlumno(alumnoID);

        return res.status(200).send({ mensaje: "Inscripciones del alumno recuperadas", datos: inscripciones });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: obtenerPorAlumnoController()`,
            error: error.message
        });
    }
}

// metodo post
export async function agregarInscripcionController(req, res) {
    try {

        const { cursoID } = req.body;
        const usuarioID = req.usuario.id;

        const inscripcion = await agregarInscripcion({ usuarioID, cursoID });

        if (!inscripcion) {
            return res.status(400).send({ mensaje: `Error 400 en agregarInscripcionController()` });
        }

        return res.status(201).send({ mensaje: "Inscripcion agregada", datos: inscripcion });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: agregarInscripcionController()`,
            error: error.message
        });
    }
}

// metodo put
export async function editarInscripcionController(req, res) {
    try {

        const { id } = req.params;
        const datos = req.body;
        const inscripcion = await editarInscripcion(id, datos);

        if (!inscripcion) {
            return res.status(404).send({ mensaje: `Error 404 en editarInscripcionController()` });
        }

        return res.status(200).send({ mensaje: "Inscripcion editada", datos: inscripcion });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: editarInscripcionController()`,
            error: error.message
        });
    }
}

// metodo delete
export async function eliminarInscripcionController(req, res) {
    try {

        const { id } = req.params;
        const inscripcion = await eliminarInscripcion(id);

        if (!inscripcion) {
            return res.status(404).send({ mensaje: `Error 404 en eliminarInscripcionController()` });
        }

        return res.status(200).send({ mensaje: "Inscripcion eliminada", datos: inscripcion });

    } catch (error) {

        res.status(500).send({
            mensaje: `Error 500: eliminarInscripcionController()`,
            error: error.message
        });
    }
}
