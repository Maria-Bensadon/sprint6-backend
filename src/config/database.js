import mongoose from "mongoose";
import { setServers } from 'node:dns/promises'; // setServers cambia la configuracion interna del servidor
setServers(["1.1.1.1", "8.8.8.8"]); // utiliza los servidores de cloudflare y google, respectivamente

const conexionDB = async () => {

    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Conexion exitosa a MongoDB'); 
    } catch (error) {
        console.error('Error al conectar MongoDB:', error);
        process.exit(1);  
    }
}; 

export default conexionDB; 