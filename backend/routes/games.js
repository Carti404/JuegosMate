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
  req.userId = token; // Placeholder
  next();
};

// Obtener nivel actual de un minijuego para un niño
router.get('/:childId/level', authenticateToken, async (req, res) => {
  try {
    const { childId } = req.params;
    const { game_type } = req.query;

    if (!game_type) {
      return res.status(400).json({ error: 'game_type requerido' });
    }

    // TODO: Obtener nivel actual del niño para ese juego
    res.json({
      game_type,
      level: 1,
      config: {
        // Configuración del nivel dependerá del minijuego
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener nivel' });
  }
});

// Enviar respuesta de juego
router.post('/:childId/submit-answer', authenticateToken, async (req, res) => {
  try {
    const { childId } = req.params;
    const { game_type, is_correct, response_time_ms } = req.body;

    if (!game_type || typeof is_correct !== 'boolean') {
      return res.status(400).json({ error: 'Parámetros requeridos: game_type, is_correct' });
    }

    // TODO: Crear game_activity en BD
    res.json({
      success: true,
      message: 'Respuesta registrada'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar respuesta' });
  }
});

// Finalizar sesión de juego
router.post('/:childId/end-session', authenticateToken, async (req, res) => {
  try {
    const { childId } = req.params;
    const { session_id } = req.body;

    if (!session_id) {
      return res.status(400).json({ error: 'session_id requerido' });
    }

    // TODO: Calcular estadísticas y cerrar sesión
    res.json({
      success: true,
      message: 'Sesión finalizada'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al finalizar sesión' });
  }
});

module.exports = router;
