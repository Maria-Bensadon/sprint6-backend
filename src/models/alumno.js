
import mongoose from "mongoose";

// esquema 
const alumnoSchema = new mongoose.Schema({

    usuarioID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },

    nombre: {
        type: String,
        required: true,
        trim: true
    },
    avatar: {
        type: String,
        default: ''
    },
    nivel: {
        type: String,
        default: 'basico', // 'basico', 'intermedio', 'avanzado'
        trim: true
    },

    tienePlan: {
        type: Boolean,
        default: false
    }
});

// modelo <= {nombreModelo, esquema, coleccion}
const alumnos = mongoose.model('Alumno', alumnoSchema, 'alumno');


export default alumnos; 