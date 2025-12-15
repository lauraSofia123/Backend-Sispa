import { executeQuery } from '../services/dbService.js';

export const getInstructores = async (req, res) => {
  const data = await executeQuery('SELECT * FROM instructores');
  res.json({ success: true, data });
};

export const createInstructor = async (req, res) => {
  const { nombre, correo, telefono } = req.body;

  await executeQuery(
    'INSERT INTO instructores (nombre, correo, telefono) VALUES (?, ?, ?)',
    [nombre, correo, telefono]
  );

  res.json({ success: true, message: 'Instructor registrado' });
};
