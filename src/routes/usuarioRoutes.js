import { Router } from 'express';
import {
    obtenerTodosController,
    obtenerPorIdController,
    agregarUsuarioController,
    editarUsuarioController,
    eliminarUsuarioController
} from '../controllers/usuarioController.js';
import { esAdmin, verificarToken } from '../middlewares/authMiddleware.js';

const usuarioRouter = Router();

usuarioRouter.get('/', verificarToken, esAdmin, obtenerTodosController);
usuarioRouter.get('/:id', verificarToken, esAdmin, obtenerPorIdController);
usuarioRouter.post('/', verificarToken, esAdmin, agregarUsuarioController);
usuarioRouter.put('/:id', verificarToken, esAdmin, editarUsuarioController);
usuarioRouter.delete('/:id', verificarToken, esAdmin, eliminarUsuarioController);

export default usuarioRouter;