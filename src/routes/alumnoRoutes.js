import {
    obtenerTodosController,
    obtenerPorIdController,
    agregarAlumnoController,
    editarAlumnoController,
    eliminarAlumnoController
} from '../controllers/alumnoController.js';
import { verificarToken, esAdmin } from '../middlewares/authMiddleware.js'; 

import express from 'express';

const alumnoRouter = express.Router();

alumnoRouter.get("/", verificarToken, esAdmin, obtenerTodosController);
alumnoRouter.get("/:id", verificarToken, obtenerPorIdController);
alumnoRouter.post("/", verificarToken, agregarAlumnoController);
alumnoRouter.put("/:id", verificarToken, editarAlumnoController);
alumnoRouter.delete("/:id", verificarToken, esAdmin, eliminarAlumnoController);

export default alumnoRouter;