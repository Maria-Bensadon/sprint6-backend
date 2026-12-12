import { Router } from 'express';
import {
    obtenerTodosController,
    obtenerPorIdController,
    agregarUsuarioController,
    editarUsuarioController,
    eliminarUsuarioController
} from '../controllers/usuarioController.js';

const usuarioRouter = Router();

usuarioRouter.get('/', obtenerTodosController);
usuarioRouter.get('/:id', obtenerPorIdController);
usuarioRouter.post('/', agregarUsuarioController);
usuarioRouter.put('/:id', editarUsuarioController);
usuarioRouter.delete('/:id', eliminarUsuarioController);

export default usuarioRouter;