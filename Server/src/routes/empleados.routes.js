import {Router} from 'express';
import {crearEmpleado} from '../controllers/empleados.controller.js';

const router = Router();
router.post('/empleado', crearEmpleado);
export default router;
