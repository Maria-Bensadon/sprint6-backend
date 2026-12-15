
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import conexionDB from './src/config/database.js';
import cursoRouter from './src/routes/cursoRoutes.js';
import authRouter from './src/routes/authRoutes.js';
import usuarioRouter from './src/routes/usuarioRoutes.js';
import alumnoRouter from './src/routes/alumnoRoutes.js';
import inscripcionRouter from './src/routes/inscripcionRoutes.js';

const app = express();

// puerto
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.set("json spaces", 4);

conexionDB();


// rutas
// http://www.localhost:3000
// app.use('/', (req, res) => {
//     res.status(200).send('si anda'); 
//     console.log('si anda')
// });
 
app.use('/api/cursos', cursoRouter);
app.use('/api/auth', authRouter);
app.use('/api/usuarios', usuarioRouter);
app.use('/api/alumnos', alumnoRouter);
app.use('/api/inscripciones', inscripcionRouter);



app.listen(port, () => {
    console.log(`Servidor conectado al puerto ${port}`);
})


