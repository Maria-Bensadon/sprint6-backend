import {
    obtenerTodosController, obtenerPorIdController,
    agregarCursoController, editarCursoController, eliminarCursoController
} from '../controllers/cursoController.js';

import express from 'express';

const cursoRouter = express.Router();

cursoRouter.get("/", obtenerTodosController);
cursoRouter.get("/:id", obtenerPorIdController);
cursoRouter.post("/", agregarCursoController);
cursoRouter.put("/:id", editarCursoController);
cursoRouter.delete("/:id", eliminarCursoController);

export default cursoRouter; 