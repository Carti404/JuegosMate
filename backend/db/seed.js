const bcrypt = require('bcryptjs');
const pool = require('../config/database');

async function runSeed() {
  try {
    console.log('🌱 Iniciando inyección de datos mock...');

    // 1. Crear usuario root (padre)
    const email = 'root@juegomate.com';
    const password = 'root';
    const fullName = 'Padre Administrador (Root)';

    // Hashear la contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Insertar padre si no existe
    let parentId;
    const parentCheck = await pool.query('SELECT id FROM parents WHERE email = $1', [email]);
    
    if (parentCheck.rows.length === 0) {
      const parentResult = await pool.query(
        'INSERT INTO parents (email, password_hash, full_name) VALUES ($1, $2, $3) RETURNING id',
        [email, passwordHash, fullName]
      );
      parentId = parentResult.rows[0].id;
      console.log(`✅ Creado usuario Root: ${email} | Contraseña: ${password}`);
    } else {
      parentId = parentCheck.rows[0].id;
      // Actualizar contraseña por si acaso
      await pool.query('UPDATE parents SET password_hash = $1 WHERE id = $2', [passwordHash, parentId]);
      console.log(`✅ Usuario Root existente actualizado: ${email} | Contraseña: ${password}`);
    }

    // 2. Crear niño mock
    const childName = 'Leo';
    const childPin = '1234';
    let childId;
    
    const childCheck = await pool.query('SELECT id FROM children WHERE parent_id = $1 AND name = $2', [parentId, childName]);
    if (childCheck.rows.length === 0) {
      const childResult = await pool.query(
        'INSERT INTO children (parent_id, name, age, pin, daily_limit_minutes) VALUES ($1, $2, $3, $4, $5) RETURNING id',
        [parentId, childName, 5, childPin, 30]
      );
      childId = childResult.rows[0].id;
      console.log(`✅ Creado niño mock: ${childName} | PIN: ${childPin}`);
    } else {
      childId = childCheck.rows[0].id;
      console.log(`✅ Niño mock existente: ${childName}`);
    }

    // 3. Crear sesiones de juego mock para estadísticas (ayer y hoy)
    const games = ['colors_shapes', 'numbers', 'logic'];
    
    // Limpiar sesiones previas de este niño para evitar duplicados en el dashboard
    await pool.query('DELETE FROM game_sessions WHERE child_id = $1', [childId]);

    // Generar sesiones mock
    for (let i = 0; i < 5; i++) {
      const gameType = games[Math.floor(Math.random() * games.length)];
      const totalAttempts = Math.floor(Math.random() * 10) + 5; // 5 a 15
      const correctAnswers = Math.floor(Math.random() * totalAttempts);
      const totalTimeMs = Math.floor(Math.random() * 60000) + 30000; // 30s a 90s
      
      // Fecha aleatoria en los últimos 3 días
      const daysAgo = Math.floor(Math.random() * 3);
      
      await pool.query(
        `INSERT INTO game_sessions 
         (child_id, game_type, level, started_at, ended_at, total_time_ms, correct_answers, total_attempts) 
         VALUES ($1, $2, 1, NOW() - INTERVAL '${daysAgo} days', NOW() - INTERVAL '${daysAgo} days' + INTERVAL '${totalTimeMs} milliseconds', $3, $4, $5)`,
        [childId, gameType, totalTimeMs, correctAnswers, totalAttempts]
      );
    }
    console.log('✅ Creadas 5 sesiones de juego mock para estadísticas.');

    console.log('🎉 Inyección de datos completada exitosamente.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error inyectando datos mock:', error);
    process.exit(1);
  }
}

runSeed();
