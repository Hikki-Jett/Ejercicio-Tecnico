
import express from 'express';
import empleadosRoutes from './routes/empleados.routes.js';
import movimientosRoutes from './routes/movimientos.routes.js';
import cors from 'cors';


const port = 3000;
const app = express();
app.use(cors()); // Permite peticiones desde cualquier origen
app.use(express.json());
app.use(empleadosRoutes);
app.use(movimientosRoutes);

app.listen(port, () => {
    console.log('Servidor Escuchando');
});