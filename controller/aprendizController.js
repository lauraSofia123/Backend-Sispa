import { executeQuery } from '../services/dbService.js';

/* GET con JOIN */
export const getAprendices = async (req, res, next) => {
  try {
    const query = `
      SELECT 
        a.id,
        a.nombre AS aprendiz,
        p.nombre AS programa,
        i.nombre AS instructor
      FROM aprendices a
      INNER JOIN programas p ON a.programa_id = p.id
      INNER JOIN instructores i ON a.instructor_id = i.id
    `;

    const data = await executeQuery(query);

    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};


/* POST */
export const createAprendiz = async (req, res, next) => {
  try {
    console.log('BODY RECIBIDO:', req.body); // 👈 DEBUG

    if (!req.body) {
      return res.status(400).json({
        success: false,
        message: 'No se recibió body'
      });
    }

    const { nombre, programa_id, instructor_id } = req.body;

    if (!nombre || !programa_id || !instructor_id) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos obligatorios'
      });
    }

    await executeQuery(
      'INSERT INTO aprendices (nombre, programa_id, instructor_id) VALUES (?, ?, ?)',
      [nombre, programa_id, instructor_id]
    );

    res.json({
      success: true,
      message: 'Aprendiz registrado correctamente'
    });

  } catch (error) {
    next(error);
  }
};

/* PUT */
export const updateAprendiz = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, programa_id, instructor_id } = req.body;

    if (!nombre || !programa_id || !instructor_id) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos obligatorios'
      });
    }

    const result = await executeQuery(
      `UPDATE aprendices
       SET nombre = ?, programa_id = ?, instructor_id = ?
       WHERE id = ?`,
      [nombre, programa_id, instructor_id, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Aprendiz no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Aprendiz actualizado correctamente'
    });

  } catch (error) {
    next(error);
  }
};


/* DELETE */
export const deleteAprendiz = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await executeQuery(
      'DELETE FROM aprendices WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Aprendiz no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Aprendiz eliminado correctamente'
    });

  } catch (error) {
    next(error);
  }
};
