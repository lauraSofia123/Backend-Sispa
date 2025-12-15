import { executeQuery } from '../services/dbService.js';

export const getFaltas = async (req, res) => {
  const data = await executeQuery('SELECT * FROM faltas');
  res.json({ success: true, data });
};

export const createFalta = async (req, res) => {
  const { aprendiz_id, fecha, descripcion } = req.body;

  await executeQuery(
    'INSERT INTO faltas (aprendiz_id, fecha, descripcion) VALUES (?, ?, ?)',
    [aprendiz_id, fecha, descripcion]
  );

  res.json({ success: true, message: 'Falta registrada' });
};
