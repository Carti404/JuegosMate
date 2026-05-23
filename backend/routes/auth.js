const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const pool = require('../config/database');
const { verifyToken } = require('../middleware/auth');

// Registrar padre
router.post('/parent/register', [
  body('email').notEmpty().withMessage('El usuario o email es requerido'),
  body('password').notEmpty().withMessage('La contraseña es requerida'),
  body('full_name').notEmpty().withMessage('El nombre es requerido')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, full_name } = req.body;

    // Verificar si existe
    const existingParent = await pool.query('SELECT * FROM parents WHERE email = $1', [email]);
    if (existingParent.rows.length > 0) {
      return res.status(400).json({ error: 'El email ya está registrado' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear padre
    const result = await pool.query(
      'INSERT INTO parents (email, password_hash, full_name) VALUES ($1, $2, $3) RETURNING id, email, full_name',
      [email, hashedPassword, full_name]
    );

    const parent = result.rows[0];
    const token = jwt.sign({ id: parent.id, type: 'parent' }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE
    });

    res.status(201).json({
      success: true,
      token,
      parent: { id: parent.id, email: parent.email, full_name: parent.full_name }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar' });
  }
});

// Login padre
router.post('/parent/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña requeridos' });
    }

    // Buscar padre
    const result = await pool.query('SELECT * FROM parents WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const parent = result.rows[0];

    // Verificar password
    const validPassword = await bcrypt.compare(password, parent.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign({ id: parent.id, type: 'parent' }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE
    });

    res.json({
      success: true,
      token,
      parent: { id: parent.id, email: parent.email, full_name: parent.full_name }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

// Verificar PIN niño
router.post('/child/verify-pin', async (req, res) => {
  try {
    const { child_id, pin } = req.body;

    if (!pin) {
      return res.status(400).json({ error: 'PIN requerido' });
    }

    let result;
    if (child_id) {
      result = await pool.query('SELECT * FROM children WHERE id = $1 AND pin = $2', [child_id, pin]);
    } else {
      // Para efectos de la demostración, si no hay child_id buscamos solo por PIN
      result = await pool.query('SELECT * FROM children WHERE pin = $1 LIMIT 1', [pin]);
    }
    
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'PIN incorrecto o niño no encontrado' });
    }

    const child = result.rows[0];

    // Generar token para el niño
    const token = jwt.sign(
      { id: child.id, type: 'child', parent_id: child.parent_id },
      process.env.JWT_SECRET,
      { expiresIn: '4h' } // Sesión de 4 horas máximo
    );

    res.json({
      success: true,
      token,
      child: { id: child.id, name: child.name, age: child.age }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al verificar PIN' });
  }
});

// Crear niño (solo para padres logueados)
router.post('/parent/child', verifyToken, async (req, res) => {
  try {
    const { name, age, pin } = req.body;
    const parentId = req.user.id;

    if (!name || !age || !pin || pin.length !== 4) {
      return res.status(400).json({ error: 'Nombre, edad y PIN (4 dígitos) requeridos' });
    }

    const result = await pool.query(
      'INSERT INTO children (parent_id, name, age, pin) VALUES ($1, $2, $3, $4) RETURNING id, name, age',
      [parentId, name, age, pin]
    );

    res.status(201).json({
      success: true,
      child: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear perfil del niño' });
  }
});

module.exports = router;
