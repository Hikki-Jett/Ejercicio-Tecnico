import {pool} from '../db.js';

export const crearEmpleado = async(req,res) => {
    const {nombre, numero, role} = req.body;
    const [rows] = await pool.query('INSERT INTO empleados (nombre, numero, role) VALUES(?, ?, ?)', [nombre, numero, role]);
    res.send({
        id: rows.insertId,
        nombre,
        numero,
        role,
    });
};