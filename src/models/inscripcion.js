import mongoose from 'mongoose';

const inscripcionSchema = new mongoose.Schema({

    alumnoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Alumno',
        required: true
    },
    cursoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Curso',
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