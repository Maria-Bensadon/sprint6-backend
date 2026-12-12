import mongoose from "mongoose";

// esquema
const usuarioSchema = new mongoose.Schema({

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    contrasenia: {
        type: String,
        required: true, 
        select: false // excluye las contraseñas en todas las consultas
    },

    rol: {
        type: String,
        enum: ['estudiante', 'admin'],
        default: 'estudiante'
    }
    
},
    { timestamps: true });

// modelo
const usuarios = mongoose.model('Usuario', usuarioSchema, 'usuario');

export default usuarios; 