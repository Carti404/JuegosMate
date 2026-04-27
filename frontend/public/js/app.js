// Main App - Enrutamiento y control
class App {
  constructor() {
    this.currentPage = null;
    this.currentUser = null;
    this.init();
  }

  async init() {
    // Verificar si hay usuario en localStorage
    const childToken = localStorage.getItem('childToken');
    const parentToken = localStorage.getItem('parentToken');

    if (childToken) {
      this.currentUser = { type: 'child', token: childToken };
      this.showChildInterface();
    } else if (parentToken) {
      this.currentUser = { type: 'parent', token: parentToken };
      this.showParentPanel();
    } else {
      this.showLoginSelection();
    }
  }

  showLoginSelection() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="w-full max-w-md">
        <div class="bg-white rounded-xl shadow-xl p-8 text-center">
          <div class="text-6xl mb-4">🎮</div>
          <h1 class="text-4xl font-bold text-gray-800 mb-2">JuegoMate</h1>
          <p class="text-gray-600 mb-8">¡Bienvenido! ¿Quién eres?</p>
          
          <div class="space-y-4">
            <button onclick="app.showChildLogin()" class="w-full game-button">
              👧 Soy un Niño
            </button>
            <button onclick="app.showParentLogin()" class="w-full game-button-secondary">
              👨‍👩‍👧 Soy un Padre
            </button>
          </div>
        </div>
      </div>
    `;
  }

  showChildLogin() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="w-full max-w-md">
        <div class="bg-white rounded-xl shadow-xl p-8">
          <div class="text-center mb-8">
            <div class="text-5xl mb-2">👧</div>
            <h2 class="text-2xl font-bold text-gray-800">Ingresa tu PIN</h2>
          </div>
          
          <div class="mb-6">
            <div class="text-4xl font-mono text-center bg-gray-100 rounded-lg p-4 tracking-widest" id="pinDisplay">
              • • • •
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3 mb-4">
            ${[1,2,3,4,5,6,7,8,9].map(num => `
              <button onclick="app.addPinDigit(${num})" class="bg-indigo-600 text-white text-2xl font-bold rounded-lg p-4 hover:bg-indigo-700 transition">
                ${num}
              </button>
            `).join('')}
            <button onclick="app.addPinDigit(0)" class="col-span-3 bg-indigo-600 text-white text-2xl font-bold rounded-lg p-4 hover:bg-indigo-700 transition">
              0
            </button>
          </div>

          <div class="flex gap-2">
            <button onclick="app.clearPin()" class="flex-1 bg-red-500 text-white font-bold rounded-lg p-3 hover:bg-red-600 transition">
              Borrar
            </button>
            <button onclick="app.submitPin()" class="flex-1 bg-green-500 text-white font-bold rounded-lg p-3 hover:bg-green-600 transition">
              Entrar
            </button>
          </div>

          <button onclick="app.showLoginSelection()" class="w-full mt-4 text-gray-600 hover:text-gray-800">
            ← Atrás
          </button>
        </div>
      </div>
    `;
    
    this.pinInput = '';
  }

  addPinDigit(digit) {
    if (this.pinInput.length < 4) {
      this.pinInput += digit;
      this.updatePinDisplay();
    }
  }

  clearPin() {
    this.pinInput = '';
    this.updatePinDisplay();
  }

  updatePinDisplay() {
    const display = document.getElementById('pinDisplay');
    const dots = this.pinInput.split('').map(() => '•').join(' ');
    display.textContent = dots || '• • • •';
  }

  async submitPin() {
    if (this.pinInput.length !== 4) {
      alert('Por favor ingresa un PIN de 4 dígitos');
      return;
    }
    
    // TODO: Verificar PIN con backend
    alert('PIN: ' + this.pinInput + ' (implementar backend)');
  }

  showParentLogin() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="w-full max-w-md">
        <div class="bg-white rounded-xl shadow-xl p-8">
          <div class="text-center mb-8">
            <div class="text-5xl mb-2">👨‍👩‍👧</div>
            <h2 class="text-2xl font-bold text-gray-800">Acceso Padre</h2>
          </div>

          <form onsubmit="event.preventDefault(); app.submitParentLogin()">
            <div class="mb-4">
              <label class="block text-gray-700 font-semibold mb-2">Email</label>
              <input type="email" id="parentEmail" class="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-indigo-600 focus:outline-none" placeholder="tu@email.com">
            </div>

            <div class="mb-6">
              <label class="block text-gray-700 font-semibold mb-2">Contraseña</label>
              <input type="password" id="parentPassword" class="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-indigo-600 focus:outline-none" placeholder="••••••••">
            </div>

            <button type="submit" class="w-full game-button mb-4">
              Acceder
            </button>
          </form>

          <button onclick="app.showParentRegister()" class="w-full text-indigo-600 hover:text-indigo-700 font-semibold mb-4">
            ¿No tienes cuenta? Regístrate
          </button>

          <button onclick="app.showLoginSelection()" class="w-full text-gray-600 hover:text-gray-800">
            ← Atrás
          </button>
        </div>
      </div>
    `;
  }

  async submitParentLogin() {
    const email = document.getElementById('parentEmail').value;
    const password = document.getElementById('parentPassword').value;
    
    if (!email || !password) {
      alert('Por favor completa todos los campos');
      return;
    }

    // TODO: Implementar login con backend
    alert('Login padre: ' + email + ' (implementar backend)');
  }

  showParentRegister() {
    alert('Pantalla de registro (implementar)');
  }

  showChildInterface() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="game-container">
        <div class="text-center mb-8">
          <div class="text-5xl mb-2">🎮</div>
          <h1 class="text-4xl font-bold text-gray-800">¡Elige un juego!</h1>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div class="bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl shadow-lg p-8 text-center cursor-pointer hover:scale-105 transition transform">
            <div class="text-6xl mb-4">🎨</div>
            <h2 class="text-2xl font-bold text-white">Colores y Formas</h2>
            <p class="text-pink-100 mt-2">Arrastra las figuras al color correcto</p>
          </div>

          <div class="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl shadow-lg p-8 text-center cursor-pointer hover:scale-105 transition transform">
            <div class="text-6xl mb-4">🎈</div>
            <h2 class="text-2xl font-bold text-white">Contar Objetos</h2>
            <p class="text-blue-100 mt-2">Haz clic en la cantidad correcta</p>
          </div>

          <div class="bg-gradient-to-br from-green-400 to-green-600 rounded-xl shadow-lg p-8 text-center cursor-pointer hover:scale-105 transition transform">
            <div class="text-6xl mb-4">📏</div>
            <h2 class="text-2xl font-bold text-white">Ordenar Tamaños</h2>
            <p class="text-green-100 mt-2">Ordena de menor a mayor</p>
          </div>
        </div>

        <div class="text-center">
          <button onclick="app.logoutChild()" class="game-button-secondary">
            Salir
          </button>
        </div>
      </div>
    `;
  }

  showParentPanel() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="game-container max-w-6xl">
        <div class="flex justify-between items-center mb-8">
          <h1 class="text-4xl font-bold text-gray-800">Panel de Padre</h1>
          <button onclick="app.logoutParent()" class="game-button-secondary text-sm">
            Salir
          </button>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Selecciona un niño</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg p-6 cursor-pointer hover:shadow-lg transition">
              <div class="text-4xl mb-2">👧</div>
              <p class="font-semibold text-gray-800">María</p>
              <p class="text-sm text-gray-600">5 años</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div class="bg-white rounded-xl shadow-lg p-8">
            <h3 class="text-xl font-bold text-gray-800 mb-4">Resumen Semanal</h3>
            <p class="text-gray-600">Gráfica de progreso (Chart.js)</p>
          </div>

          <div class="bg-white rounded-xl shadow-lg p-8">
            <h3 class="text-xl font-bold text-gray-800 mb-4">Áreas de Oportunidad</h3>
            <p class="text-gray-600">Minijuegos con menor desempeño</p>
          </div>
        </div>
      </div>
    `;
  }

  logoutChild() {
    localStorage.removeItem('childToken');
    this.currentUser = null;
    this.showLoginSelection();
  }

  logoutParent() {
    localStorage.removeItem('parentToken');
    this.currentUser = null;
    this.showLoginSelection();
  }
}

// Inicializar app cuando cargue el DOM
const app = new App();
