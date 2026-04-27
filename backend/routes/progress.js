const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  // TODO: Verificar token JWT
  req.userId = token;
  next();
};

// Obtener progreso general de un niño
router.get('/:childId', authenticateToken, async (req, res) => {
  try {
    const { childId } = req.params;

    // TODO: Obtener estadísticas generales
    res.json({
      child_id: childId,
      total_sessions: 0,
      average_accuracy: 0,
      games_played: []
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener progreso' });
  }
});

// Obtener estadísticas semanales
router.get('/:childId/weekly', authenticateToken, async (req, res) => {
  try {
    const { childId } = req.params;

    // TODO: Obtener datos de últimos 7 días
    res.json({
      child_id: childId,
      weekly_data: []
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener estadísticas semanales' });
  }
});

// Obtener hijos de un padre
router.get('/parent/:parentId/children', authenticateToken, async (req, res) => {
  try {
    const { parentId } = req.params;

    const result = await pool.query(
      'SELECT id, name, age, daily_limit_minutes FROM children WHERE parent_id = $1',
      [parentId]
    );

    res.json({
      children: result.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener hijos' });
  }
});

module.exports = router;
