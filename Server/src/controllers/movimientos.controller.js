import { pool } from '../db.js';

// Cálculo de pago mensual por empleado
export const calcularPagosMensuales = async (req, res) => {
  const { mes, anio } = req.query;
  try {
    // 1. Obtener todos los empleados
    const [empleados] = await pool.query('SELECT * FROM empleados');
    const pagos = [];
    for (const emp of empleados) {
      // 2. Contar entregas del empleado en el mes
      const [movs] = await pool.query(
        'SELECT SUM(cantidad) as entregas FROM movimientos WHERE empleadoId = ? AND tipo = "ENTRADA" AND MONTH(fecha) = ? AND YEAR(fecha) = ?',
        [emp.id, mes, anio]
      );
      const entregas = movs[0].entregas || 0;

      // 3. Sueldo base y bono
      const horasMes = 8 * 6 * 4; // 8 horas, 6 días, 4 semanas
      const sueldoBase = 30 * horasMes;
      let bono = 0;
      if (emp.role === 'CHOFER') bono = 10 * horasMes;
      else if (emp.role === 'CARGADOR') bono = 5 * horasMes;
      // Auxiliar no recibe bono

      // 4. Pago por entregas
      const pagoEntregas = 5 * entregas;

      // 5. Subtotal
      const subtotal = sueldoBase + bono + pagoEntregas;

      // 6. ISR
      let isr = subtotal * 0.09;
      if (subtotal > 10000) isr += subtotal * 0.03;

      // 7. Vales de despensa
      const vales = subtotal * 0.04;

      // 8. Total
      const total = subtotal - isr + vales;

      pagos.push({
        empleadoId: emp.id,
        nombre: emp.nombre,
        role: emp.role,
        entregas,
        sueldoBase,
        bono,
        pagoEntregas,
        subtotal,
        isr,
        vales,
        total: Math.round(total * 100) / 100
      });
    }
    res.json(pagos);
  } catch (e) {
    res.status(500).json({ error: 'Error al calcular pagos mensuales' });
  }
};


export const crearMovimiento = async (req, res) => {
  const { fecha, empleadoId, tipo, cantidad } = req.body;
  try {
    const [rows] = await pool.query(
      'INSERT INTO movimientos (fecha, empleadoId, tipo, cantidad) VALUES (?, ?, ?, ?)',
      [fecha, empleadoId, tipo, cantidad]
    );
    res.send({ id: rows.insertId, fecha, empleadoId, tipo, cantidad });
  } catch (e) {
    res.status(500).send({ error: 'Error al crear movimiento' });
  }
};

export const obtenerMovimientos = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM movimientos');
    res.send(rows);
  } catch (e) {
    res.status(500).send({ error: 'Error al obtener movimientos' });
  }
};
