import {
    obtenerTodosController, obtenerPorIdController,
    agregarCursoController, editarCursoController, eliminarCursoController
} from '../controllers/cursoController.js';

import express from 'express';
import { esAdmin, verificarToken } from '../middlewares/authMiddleware.js';

const cursoRouter = express.Router();

cursoRouter.get("/", obtenerTodosController);
cursoRouter.get("/:id", obtenerPorIdController);
cursoRouter.post("/", verificarToken, esAdmin, agregarCursoController);
cursoRouter.put("/:id", verificarToken, esAdmin, editarCursoController);
cursoRouter.delete("/:id", verificarToken, esAdmin, eliminarCursoController);

export default cursoRouter; 