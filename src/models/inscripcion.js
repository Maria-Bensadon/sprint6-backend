import mongoose from 'mongoose';

const inscripcionSchema = new mongoose.Schema({

    alumnoID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Alumno',
        required: true
    },

    cursoID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Curso',
        required: true
    },

    nivel: {
        type: String,
        enum: ['introductorio', 'intermedio', 'avanzado'],
        required: true
    },
    
    estado: {
        type: String,
        enum: ['guardado', 'en_curso', 'completado'],
        default: 'guardado'
    }
},
    { timestamps: true });

const inscripciones = mongoose.model('Inscripcion', inscripcionSchema, 'inscripcion');

export default inscripciones; 