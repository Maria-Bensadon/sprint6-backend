import mongoose from "mongoose";

const cursoSchema = new mongoose.Schema({

    titulo: {
        type: String,
        required: true,
        trim: true, 
        unique: true
    },
    descripcion: {
        type: String,
        required: true,
        trim: true
    },
    categoria: {
        type: String,
        required: true,
        trim: true
    },
    nivel: {
        type: String,
        enum: ['introductorio', 'intermedio', 'avanzado'],
        default: 'basico',
        trim: true
    },
    esGratuito: {
        type: Boolean,
        default: true
    },
    duracionHoras: {
        type: Number,
        required: true,
        min: 1
    },
    docente: {
        type: String,
        required: true,
        trim: true
    }

},
    { timestamps: true });

const cursos = mongoose.model('Curso', cursoSchema, 'curso');

export default cursos; 