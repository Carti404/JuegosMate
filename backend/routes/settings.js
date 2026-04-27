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

// Obtener límite de tiempo diario
router.get('/:childId/daily-limit', authenticateToken, async (req, res) => {
  try {
    const { childId } = req.params;

    const result = await pool.query(
      'SELECT daily_limit_minutes FROM children WHERE id = $1',
      [childId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Niño no encontrado' });
    }

    res.json({
      daily_limit_minutes: result.rows[0].daily_limit_minutes
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener límite de tiempo' });
  }
});

// Actualizar límite de tiempo diario
router.put('/:childId/daily-limit', authenticateToken, async (req, res) => {
  try {
    const { childId } = req.params;
    const { daily_limit_minutes } = req.body;

    if (!daily_limit_minutes || daily_limit_minutes < 5 || daily_limit_minutes > 120) {
      return res.status(400).json({ error: 'Límite debe estar entre 5 y 120 minutos' });
    }

    const result = await pool.query(
      'UPDATE children SET daily_limit_minutes = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING daily_limit_minutes',
      [daily_limit_minutes, childId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Niño no encontrado' });
    }

    res.json({
      success: true,
      daily_limit_minutes: result.rows[0].daily_limit_minutes
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar límite de tiempo' });
  }
});

module.exports = router;
