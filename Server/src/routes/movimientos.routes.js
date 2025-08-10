import { Router } from 'express';
import { crearMovimiento, obtenerMovimientos, calcularPagosMensuales } from '../controllers/movimientos.controller.js';

const router = Router();

router.post('/movimiento', crearMovimiento);
router.get('/movimientos', obtenerMovimientos);
router.get('/pagos-mensuales', calcularPagosMensuales);

export default router;
