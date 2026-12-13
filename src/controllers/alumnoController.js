import {
    obtenerTodosLosAlumnos,
    obtenerPorId,
    agregarAlumno,
    editarAlumno,
    eliminarAlumno
} from '../services/alumnoService.js';


// metodo get
export async function obtenerTodosController(req, res) {
    try {
        const alumnos = await obtenerTodosLosAlumnos();

        if (!alumnos) {
            return res.status(404).send({ mensaje: `No se pudieron recuperar los alumnos` });
        }

        return res.status(200).send({ mensaje: "Alumnos recuperados", datos: alumnos });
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
        const alumno = await obtenerPorId(id);

        if (!alumno) {
            return res.status(404).send({
                mensaje: `Error 404 en obtenerPorIdController()`
            });
        }

        return res.status(200).send({ mensaje: "Alumno recuperado", datos: alumno });
    } catch (error) {
        res.status(500).send({
            mensaje: `Error 500: obtenerPorIdController()`,
            error: error.message
        });
    }
}

// metodo post
export async function agregarAlumnoController(req, res) {
    try {
        const { nombre, avatar } = req.body;
        const { id: usuarioID } = req.usuario;

        const alumno = await agregarAlumno({ usuarioID, nombre, avatar });

        if (!alumno) {
            return res.status(400).send({
                mensaje: `Error 400 en agregarAlumnoController()`
            });
        }

        return res.status(201).send({ mensaje: "Alumno agregado", datos: alumno });
    } catch (error) {
        res.status(500).send({
            mensaje: `Error 500: agregarAlumnoController()`,
            error: error.message
        });
    }
}

// metodo put
export async function editarAlumnoController(req, res) {
    try {
        const { id } = req.params;
        const { nombre, avatar } = req.body;
        const { id: usuarioID, rol } = req.usuario;

        const alumno = await editarAlumno(id, { nombre, avatar, usuarioID, rol });

        if (!alumno) {
            return res.status(404).send({
                mensaje: `Error 404 en editarAlumnoController()`
            });
        }

        return res.status(200).send({ mensaje: "Alumno editado", datos: alumno });
    } catch (error) {
        res.status(500).send({
            mensaje: `Error 500: editarAlumnoController()`,
            error: error.message
        });
    }
}

// metodo delete
export async function eliminarAlumnoController(req, res) {
    try {
        const { id } = req.params;
        const alumno = await eliminarAlumno(id);

        if (!alumno) {
            return res.status(404).send({
                mensaje: `Error 404 en eliminarAlumnoController()`
            });
        }

        return res.status(200).send({ mensaje: "Alumno eliminado", datos: alumno });
    } catch (error) {
        res.status(500).send({
            mensaje: `Error 500: eliminarAlumnoController()`,
            error: error.message
        });
    }
}