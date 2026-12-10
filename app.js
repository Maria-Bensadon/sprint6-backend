
import 'dotenv/config'; 
import express from 'express'; 
import cors from 'cors'; 
import conexionDB from './src/config/database.js';


const app = express(); 

// puerto
const port = process.env.PORT || 3000; 

app.use(cors()); 
app.use(express.json()); 

conexionDB(); 

app.listen(port, ()=>{
    console.log(`Servidor conectado al puerto ${port}`); 
})


