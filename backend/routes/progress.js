const express = require('express');
const router = express.Router();
const pool = require('../config/database');

const { verifyToken } = require('../middleware/auth');

// Obtener progreso general de un niño
router.get('/:childId', verifyToken, async (req, res) => {
  try {
    const { childId } = req.params;

    // Obtener estadísticas generales
    const result = await pool.query(
      `SELECT 
        COUNT(*) as total_sessions,
        AVG(CASE WHEN total_attempts > 0 THEN (correct_answers::float / total_attempts) * 100 ELSE 0 END) as average_accuracy
       FROM game_sessions 
       WHERE child_id = $1 AND ended_at IS NOT NULL`,
      [childId]
    );

    const gamesResult = await pool.query(
      `SELECT game_type, COUNT(*) as play_count, SUM(correct_answers) as total_correct, SUM(total_attempts) as total_attempts
       FROM game_sessions 
       WHERE child_id = $1 AND ended_at IS NOT NULL
       GROUP BY game_type`,
      [childId]
    );

    res.json({
      child_id: childId,
      total_sessions: parseInt(result.rows[0]?.total_sessions || 0),
      average_accuracy: parseFloat(result.rows[0]?.average_accuracy || 0).toFixed(2),
      games_played: gamesResult.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener progreso' });
  }
});

// Obtener estadísticas semanales
router.get('/:childId/weekly', verifyToken, async (req, res) => {
  try {
    const { childId } = req.params;

    // Obtener datos de últimos 7 días
    const result = await pool.query(
      `SELECT 
        DATE(started_at) as play_date,
        COUNT(*) as sessions_count,
        SUM(correct_answers) as total_correct,
        SUM(total_attempts) as total_attempts
       FROM game_sessions
       WHERE child_id = $1 
       AND started_at >= NOW() - INTERVAL '7 days'
       AND ended_at IS NOT NULL
       GROUP BY DATE(started_at)
       ORDER BY DATE(started_at) ASC`,
      [childId]
    );

    res.json({
      child_id: childId,
      weekly_data: result.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener estadísticas semanales' });
  }
});

// Obtener hijos de un padre
router.get('/parent/:parentId/children', verifyToken, async (req, res) => {
  try {
    const { parentId } = req.params;

    const result = await pool.query(
      'SELECT id, name, age, pin, daily_limit_minutes FROM children WHERE parent_id = $1',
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
