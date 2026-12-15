import express from 'express';
import {
    obtenerTodosController,
    obtenerPorIdController,
    obtenerPorAlumnoController,
    agregarInscripcionController,
    editarInscripcionController,
    eliminarInscripcionController
} from '../controllers/inscripcionController.js';
import { verificarToken, esAdmin } from '../middlewares/authMiddleware.js';

const inscripcionRouter = express.Router();

inscripcionRouter.get("/", verificarToken, esAdmin, obtenerTodosController);
inscripcionRouter.get("/alumno/:alumnoID", verificarToken, obtenerPorAlumnoController);
inscripcionRouter.get("/:id", verificarToken, obtenerPorIdController);
inscripcionRouter.post("/", verificarToken, agregarInscripcionController);
inscripcionRouter.put("/:id", verificarToken, editarInscripcionController);
inscripcionRouter.delete("/:id", verificarToken, esAdmin, eliminarInscripcionController);

export default inscripcionRouter;
