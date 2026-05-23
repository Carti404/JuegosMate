const express = require('express');
const router = express.Router();
const pool = require('../config/database');

const { verifyToken } = require('../middleware/auth');

// Obtener nivel actual de un minijuego para un niño
router.get('/:childId/level', verifyToken, async (req, res) => {
  try {
    const { childId } = req.params;
    const { game_type } = req.query;

    if (!game_type) {
      return res.status(400).json({ error: 'game_type requerido' });
    }

    // Obtener el máximo nivel completado del niño para ese minijuego
    const result = await pool.query(
      'SELECT MAX(level) as max_level FROM game_sessions WHERE child_id = $1 AND game_type = $2 AND ended_at IS NOT NULL',
      [childId, game_type]
    );
    let level = 0; // 0 significa que no ha completado ninguna sesión aún
    if (result.rows.length > 0 && result.rows[0].max_level) {
      level = result.rows[0].max_level;
    }
    res.json({
      game_type,
      level,
      config: {
        difficulty: level
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener nivel' });
  }
});

// Iniciar sesión de juego
router.post('/:childId/start-session', verifyToken, async (req, res) => {
  try {
    const { childId } = req.params;
    const { game_type, level } = req.body;

    if (!game_type) {
      return res.status(400).json({ error: 'game_type requerido' });
    }

    // 1. Obtener el límite de tiempo del niño
    const childRes = await pool.query(
      'SELECT daily_limit_minutes FROM children WHERE id = $1',
      [childId]
    );
    if (childRes.rows.length === 0) {
      return res.status(404).json({ error: 'Niño no encontrado' });
    }
    const limitMinutes = childRes.rows[0].daily_limit_minutes || 20;

    // 2. Calcular tiempo total de juego hoy (en milisegundos)
    const playTimeRes = await pool.query(
      `SELECT COALESCE(SUM(total_time_ms), 0) as total_time_ms 
       FROM game_sessions 
       WHERE child_id = $1 
         AND DATE(started_at) = CURRENT_DATE 
         AND ended_at IS NOT NULL`,
      [childId]
    );
    const totalTimeMs = parseInt(playTimeRes.rows[0].total_time_ms);
    const totalTimeMinutes = totalTimeMs / 60000;

    if (totalTimeMinutes >= limitMinutes) {
      return res.status(403).json({
        success: false,
        limit_exceeded: true,
        error: `¡Has alcanzado tu límite diario de ${limitMinutes} minutos! Es hora de descansar.`
      });
    }

    const result = await pool.query(
      'INSERT INTO game_sessions (child_id, game_type, level, started_at) VALUES ($1, $2, $3, CURRENT_TIMESTAMP) RETURNING id',
      [childId, game_type, level || 1]
    );

    res.json({
      success: true,
      session_id: result.rows[0].id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

// Enviar respuesta de juego
router.post('/:childId/submit-answer', verifyToken, async (req, res) => {
  try {
    const { childId } = req.params;
    const { game_type, is_correct, response_time_ms, session_id } = req.body;

    if (!game_type || typeof is_correct !== 'boolean') {
      return res.status(400).json({ error: 'Parámetros requeridos: game_type, is_correct' });
    }

    // Registrar en game_activities
    const result = await pool.query(
      'INSERT INTO game_activities (child_id, game_type, activity_type, is_correct, response_time_ms, session_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      [childId, game_type, 'answer', is_correct, response_time_ms || null, session_id || null]
    );

    res.json({
      success: true,
      message: 'Respuesta registrada',
      activity_id: result.rows[0].id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar respuesta' });
  }
});

// Finalizar sesión de juego
router.post('/:childId/end-session', verifyToken, async (req, res) => {
  try {
    const { childId } = req.params;
    const { session_id, correct_answers, total_attempts } = req.body;

    if (!session_id) {
      return res.status(400).json({ error: 'session_id requerido' });
    }

    let finalCorrect = correct_answers;
    let finalAttempts = total_attempts;

    // Calcular estadísticas de la sesión si no se suministran
    if (finalCorrect === undefined || finalAttempts === undefined) {
      const stats = await pool.query(
        `SELECT 
          COUNT(*) as attempts,
          COUNT(CASE WHEN is_correct = TRUE THEN 1 END) as correct
         FROM game_activities 
         WHERE session_id = $1`,
        [session_id]
      );
      finalAttempts = parseInt(stats.rows[0]?.attempts || 0);
      finalCorrect = parseInt(stats.rows[0]?.correct || 0);
    }

    const score = finalCorrect * 10;

    // Actualizar estadísticas y cerrar sesión, calculando la duración en la base de datos
    const result = await pool.query(
      `UPDATE game_sessions 
       SET ended_at = CURRENT_TIMESTAMP,
           correct_answers = $1,
           total_attempts = $2,
           total_time_ms = ROUND(EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - started_at)) * 1000),
           score = $3
       WHERE id = $4 AND child_id = $5 RETURNING *`,
      [finalCorrect, finalAttempts, score, session_id, childId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Sesión no encontrada' });
    }

    res.json({
      success: true,
      message: 'Sesión finalizada',
      session: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al finalizar sesión' });
  }
});

module.exports = router;
