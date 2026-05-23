// API Service para comunicarse con backend
const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:5000/api'
  : 'https://apimate.tuamorcelestial.com/api';

const API = {
  // Auth - Padre
  async parentLogin(email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/parent/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  },

  async parentRegister(email, password, fullName) {
    const response = await fetch(`${API_BASE_URL}/auth/parent/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, full_name: fullName })
    });
    return response.json();
  },

  async createChild(name, age, pin) {
    const response = await fetch(`${API_BASE_URL}/auth/parent/child`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('parentToken')}`
      },
      body: JSON.stringify({ name, age, pin })
    });
    return response.json();
  },

  async childVerifyPin(pin, childId = null) {
    const response = await fetch(`${API_BASE_URL}/auth/child/verify-pin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ child_id: childId, pin })
    });
    return response.json();
  },

  // Games
  async getGameLevel(childId, gameType) {
    const response = await fetch(
      `${API_BASE_URL}/games/${childId}/level?game_type=${gameType}`,
      { headers: { 'Authorization': `Bearer ${localStorage.getItem('childToken')}` } }
    );
    return response.json();
  },

  async startGameSession(childId, gameType, level) {
    const response = await fetch(`${API_BASE_URL}/games/${childId}/start-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('childToken')}`
      },
      body: JSON.stringify({ game_type: gameType, level })
    });
    return response.json();
  },

  async submitGameAnswer(childId, gameType, isCorrect, responseTimeMs, sessionId = null) {
    const response = await fetch(`${API_BASE_URL}/games/${childId}/submit-answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('childToken')}`
      },
      body: JSON.stringify({
        game_type: gameType,
        is_correct: isCorrect,
        response_time_ms: responseTimeMs,
        session_id: sessionId
      })
    });
    return response.json();
  },

  async endGameSession(childId, sessionId, correctAnswers = null, totalAttempts = null) {
    const response = await fetch(`${API_BASE_URL}/games/${childId}/end-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('childToken')}`
      },
      body: JSON.stringify({ 
        session_id: sessionId,
        correct_answers: correctAnswers !== null ? correctAnswers : undefined,
        total_attempts: totalAttempts !== null ? totalAttempts : undefined
      })
    });
    return response.json();
  },

  // Progress
  async getChildProgress(childId) {
    const response = await fetch(
      `${API_BASE_URL}/progress/${childId}`,
      { headers: { 'Authorization': `Bearer ${localStorage.getItem('parentToken')}` } }
    );
    return response.json();
  },

  async getWeeklyStats(childId) {
    const response = await fetch(
      `${API_BASE_URL}/progress/${childId}/weekly`,
      { headers: { 'Authorization': `Bearer ${localStorage.getItem('parentToken')}` } }
    );
    return response.json();
  },

  async getParentChildren(parentId) {
    const response = await fetch(
      `${API_BASE_URL}/progress/parent/${parentId}/children`,
      { headers: { 'Authorization': `Bearer ${localStorage.getItem('parentToken')}` } }
    );
    return response.json();
  },

  // Settings
  async getDailyLimit(childId) {
    const response = await fetch(
      `${API_BASE_URL}/settings/${childId}/daily-limit`,
      { headers: { 'Authorization': `Bearer ${localStorage.getItem('parentToken')}` } }
    );
    return response.json();
  },

  async setDailyLimit(childId, minutes) {
    const response = await fetch(`${API_BASE_URL}/settings/${childId}/daily-limit`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('parentToken')}`
      },
      body: JSON.stringify({ daily_limit_minutes: minutes })
    });
    return response.json();
  }
};
