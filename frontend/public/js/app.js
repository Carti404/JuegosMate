// Sound Synthesizer via Web Audio API
class SoundService {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playTap() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }

  playSuccess() {
    try {
      this.init();
      if (!this.ctx) return;
      const playNote = (freq, time, duration) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0.15, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + duration);
        osc.start(time);
        osc.stop(time + duration);
      };
      
      const now = this.ctx.currentTime;
      playNote(523.25, now, 0.12); // C5
      playNote(659.25, now + 0.1, 0.12); // E5
      playNote(783.99, now + 0.2, 0.12); // G5
      playNote(1046.50, now + 0.3, 0.25); // C6
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }

  playFailure() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, this.ctx.currentTime + 0.25);
      
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }

  playTriumph() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [
        { f: 523.25, t: 0, d: 0.15 },
        { f: 523.25, t: 0.15, d: 0.15 },
        { f: 523.25, t: 0.3, d: 0.15 },
        { f: 523.25, t: 0.45, d: 0.4 },
        { f: 659.25, t: 0.85, d: 0.4 },
        { f: 783.99, t: 1.25, d: 0.4 },
        { f: 1046.50, t: 1.65, d: 0.8 }
      ];
      
      notes.forEach(n => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, now + n.t);
        gain.gain.setValueAtTime(0.15, now + n.t);
        gain.gain.exponentialRampToValueAtTime(0.01, now + n.t + n.d);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.d);
      });
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  }
}
const Sound = new SoundService();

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
    Sound.playTap();
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="w-full max-w-2xl text-center px-4">
        <!-- Playful Header -->
        <div class="mb-10 animate-bounce-subtle">
          <div class="text-7xl mb-3 filter drop-shadow-md">🎮</div>
          <h1 class="font-kids text-5xl md:text-6xl font-extrabold tracking-tight mb-2 select-none">
            <span class="text-pink-400">J</span><span class="text-amber-400">u</span><span class="text-emerald-400">e</span><span class="text-cyan-400">g</span><span class="text-indigo-400">o</span><span class="text-pink-400">M</span><span class="text-amber-400">a</span><span class="text-emerald-400">t</span><span class="text-cyan-400">e</span>
          </h1>
          <p class="text-slate-300 text-lg md:text-xl font-bold">¡Aprende jugando de forma divertida! 🌟</p>
        </div>
        
        <!-- Dual Bubbly Selectors -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-lg mx-auto">
          <!-- Child area -->
          <div onclick="Sound.playTap(); app.showChildLogin()" class="bg-gradient-to-br from-amber-400/90 via-amber-500/90 to-amber-600/90 rounded-3xl p-6 cursor-pointer border-4 border-amber-600 shadow-xl transition-all duration-300 hover:scale-105 hover:-rotate-1 active:scale-95 text-center flex flex-col items-center justify-between group min-h-[300px]">
            <div class="bg-white/20 rounded-full p-4 w-28 h-28 flex items-center justify-center text-6xl shadow-inner group-hover:scale-110 transition duration-300">👧</div>
            <div class="mt-4">
              <h2 class="font-kids text-3xl font-bold text-amber-950 mb-1">Soy un Niño</h2>
              <p class="text-amber-950/80 text-sm font-semibold">¡A jugar y ganar puntos!</p>
            </div>
            <button class="mt-4 w-full btn-bubbly-pink text-base py-2">¡Entrar! 🚀</button>
          </div>

          <!-- Parent area -->
          <div onclick="Sound.playTap(); app.showParentLogin()" class="bg-slate-900/60 backdrop-blur-md rounded-3xl p-6 cursor-pointer border-4 border-indigo-500/30 shadow-xl transition-all duration-300 hover:scale-105 hover:rotate-1 active:scale-95 text-center flex flex-col items-center justify-between group min-h-[300px]">
            <div class="bg-indigo-950/40 rounded-full p-4 w-28 h-28 flex items-center justify-center text-6xl shadow-inner group-hover:scale-110 transition duration-300">👨‍👩‍👧</div>
            <div class="mt-4">
              <h2 class="font-kids text-3xl font-bold text-slate-100 mb-1">Soy Padre</h2>
              <p class="text-slate-400 text-sm font-semibold">Límites de tiempo y métricas</p>
            </div>
            <button class="mt-4 w-full btn-bubbly-indigo text-base py-2">Ingresar 🔑</button>
          </div>
        </div>
      </div>
    `;
  }

  showChildLogin() {
    Sound.playTap();
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="w-full max-w-md px-4">
        <div class="bg-slate-900/80 backdrop-blur-md rounded-3xl border-4 border-pink-400 shadow-2xl p-8 relative overflow-hidden">
          <!-- Bubbly design details -->
          <div class="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 rounded-full -mr-8 -mt-8 -z-10 opacity-60"></div>
          <div class="absolute bottom-0 left-0 w-20 h-20 bg-blue-500/10 rounded-full -ml-8 -mb-8 -z-10 opacity-60"></div>

          <div class="text-center mb-6">
            <div class="text-6xl mb-2 animate-bounce-subtle">👧</div>
            <h2 class="font-kids text-3xl font-bold text-slate-100">Tu PIN de Acceso</h2>
            <p class="text-slate-400 text-sm font-semibold">Ingresa tu número de 4 dígitos para jugar</p>
          </div>
          
          <div class="mb-6">
            <!-- Playful PIN display dots (stars) -->
            <div class="text-4xl font-mono text-center bg-violet-950/80 border-4 border-violet-900/50 rounded-2xl p-4 tracking-widest flex justify-center gap-4 min-h-[72px]" id="pinDisplay">
              ☆ ☆ ☆ ☆
            </div>
          </div>

          <!-- Circular color keys -->
          <div class="grid grid-cols-3 gap-3 mb-4">
            ${[1,2,3,4,5,6,7,8,9].map(num => {
              // Alternate colors
              const colors = ['btn-bubbly-cyan', 'btn-bubbly-pink', 'btn-bubbly-amber'];
              const colClass = colors[num % 3];
              return `
                <button onclick="Sound.playTap(); app.addPinDigit(${num})" class="${colClass} w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  ${num}
                </button>
              `;
            }).join('')}
            <button onclick="Sound.playTap(); app.clearPin()" class="btn-bubbly-danger text-sm py-2 px-1 rounded-2xl flex items-center justify-center font-bold">
              Borrar
            </button>
            <button onclick="Sound.playTap(); app.addPinDigit(0)" class="btn-bubbly-indigo w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
              0
            </button>
            <button onclick="Sound.playTap(); app.submitPin()" class="btn-bubbly-success text-sm py-2 px-1 rounded-2xl flex items-center justify-center font-bold">
              ¡Entrar!
            </button>
          </div>

          <div class="text-center mt-6">
            <button onclick="Sound.playTap(); app.showLoginSelection()" class="font-kids text-indigo-400 hover:text-indigo-300 font-bold flex items-center justify-center gap-1 mx-auto transition hover:scale-105 active:scale-95">
              ← Volver al inicio
            </button>
          </div>
        </div>
      </div>
    `;
    this.pinInput = '';
    this.updatePinDisplay();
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
    if (!display) return;
    const filledStars = this.pinInput.length;
    const stars = [];
    for (let i = 0; i < 4; i++) {
      if (i < filledStars) {
        stars.push('<span class="text-yellow-400 scale-125 inline-block transition-transform duration-100">★</span>');
      } else {
        stars.push('<span class="text-slate-300">☆</span>');
      }
    }
    display.innerHTML = stars.join(' ');
  }

  async submitPin() {
    if (this.pinInput.length !== 4) {
      Sound.playFailure();
      alert('Por favor ingresa un PIN de 4 dígitos');
      return;
    }
    
    try {
      const result = await API.childVerifyPin(this.pinInput);
      if (result.success) {
        Sound.playSuccess();
        localStorage.setItem('childToken', result.token);
        this.currentUser = { type: 'child', token: result.token, info: result.child };
        this.showChildInterface();
      } else {
        Sound.playFailure();
        alert(result.error || 'PIN incorrecto');
        this.clearPin();
      }
    } catch (err) {
      console.error(err);
      Sound.playFailure();
      alert('Error de conexión');
    }
  }

  showParentLogin() {
    Sound.playTap();
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="w-full max-w-md px-4">
        <div class="bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-800 shadow-2xl p-8 relative overflow-hidden">
          <div class="text-center mb-8">
            <div class="text-5xl mb-2">👨‍👩‍👧</div>
            <h2 class="font-kids text-3xl font-bold text-slate-100">Acceso Padres</h2>
            <p class="text-slate-400 text-sm font-semibold">Inicia sesión para gestionar el progreso</p>
          </div>

          <form onsubmit="event.preventDefault(); app.submitParentLogin()" class="space-y-4">
            <div>
              <label class="block text-slate-300 font-semibold mb-2 text-sm">Usuario o Email</label>
              <input type="text" id="parentEmail" class="w-full bg-slate-950/80 border-2 border-slate-800 rounded-xl p-3 focus:border-indigo-500 focus:outline-none transition font-medium text-slate-100 placeholder-slate-650" placeholder="ej: root o tu@email.com" required>
            </div>

            <div>
              <label class="block text-slate-300 font-semibold mb-2 text-sm">Contraseña</label>
              <div class="relative">
                <input type="password" id="parentPassword" class="w-full bg-slate-950/80 border-2 border-slate-800 rounded-xl p-3 pr-10 focus:border-indigo-500 focus:outline-none transition font-medium text-slate-100 placeholder-slate-650" placeholder="••••••••" required>
                <button type="button" onclick="app.togglePasswordVisibility('parentPassword', 'parentPasswordToggle')" id="parentPasswordToggle" class="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300 focus:outline-none">
                  👁️
                </button>
              </div>
            </div>

            <button type="submit" class="w-full btn-bubbly-indigo py-3 text-base">
              Acceder al Panel 🔑
            </button>
          </form>

          <div class="mt-6 flex flex-col gap-2 text-center text-sm">
            <button onclick="Sound.playTap(); app.showParentRegister()" class="text-indigo-400 hover:text-indigo-300 font-semibold transition">
              ¿No tienes cuenta? Regístrate aquí
            </button>
            <button onclick="Sound.playTap(); app.showLoginSelection()" class="text-slate-400 hover:text-slate-350 font-semibold mt-2 transition">
              ← Atrás
            </button>
          </div>
        </div>
      </div>
    `;
  }

  async submitParentLogin() {
    const email = document.getElementById('parentEmail').value;
    const password = document.getElementById('parentPassword').value;
    
    if (!email || !password) {
      Sound.playFailure();
      alert('Por favor completa todos los campos');
      return;
    }

    try {
      const result = await API.parentLogin(email, password);
      if (result.success) {
        Sound.playSuccess();
        localStorage.setItem('parentToken', result.token);
        this.currentUser = { type: 'parent', token: result.token, info: result.parent };
        this.showParentPanel();
      } else {
        Sound.playFailure();
        alert(result.error || 'Error al iniciar sesión');
      }
    } catch (err) {
      console.error(err);
      Sound.playFailure();
      alert('Error de conexión');
    }
  }

  showParentRegister() {
    Sound.playTap();
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="w-full max-w-md px-4">
        <div class="bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-800 shadow-2xl p-8 relative overflow-hidden">
          <div class="text-center mb-6">
            <div class="text-5xl mb-2">👨‍👩‍👧</div>
            <h2 class="font-kids text-3xl font-bold text-slate-100">Registro Padres</h2>
            <p class="text-slate-400 text-sm font-semibold">Crea tu cuenta administradora</p>
          </div>

          <form onsubmit="event.preventDefault(); app.submitParentRegister()" class="space-y-4">
            <div>
              <label class="block text-slate-300 font-semibold mb-2 text-sm">Nombre Completo</label>
              <input type="text" id="parentRegName" class="w-full bg-slate-950/80 border-2 border-slate-800 rounded-xl p-3 focus:border-indigo-500 focus:outline-none transition font-medium text-slate-100 placeholder-slate-650" placeholder="Tu Nombre Completo" required>
            </div>

            <div>
              <label class="block text-slate-300 font-semibold mb-2 text-sm">Usuario o Email</label>
              <input type="text" id="parentRegEmail" class="w-full bg-slate-950/80 border-2 border-slate-800 rounded-xl p-3 focus:border-indigo-500 focus:outline-none transition font-medium text-slate-100 placeholder-slate-650" placeholder="ej: root o tu@email.com" required>
            </div>

            <div>
              <label class="block text-slate-300 font-semibold mb-2 text-sm">Contraseña</label>
              <div class="relative">
                <input type="password" id="parentRegPassword" class="w-full bg-slate-950/80 border-2 border-slate-800 rounded-xl p-3 pr-10 focus:border-indigo-500 focus:outline-none transition font-medium text-slate-100 placeholder-slate-650" placeholder="••••••••" required>
                <button type="button" onclick="app.togglePasswordVisibility('parentRegPassword', 'parentRegPasswordToggle')" id="parentRegPasswordToggle" class="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300 focus:outline-none">
                  👁️
                </button>
              </div>
            </div>

            <button type="submit" class="w-full btn-bubbly-indigo py-3 text-base">
              Registrarse 🌟
            </button>
          </form>

          <div class="mt-6 flex flex-col gap-2 text-center text-sm">
            <button onclick="Sound.playTap(); app.showParentLogin()" class="text-indigo-400 hover:text-indigo-300 font-semibold transition">
              ¿Ya tienes cuenta? Inicia sesión
            </button>
            <button onclick="Sound.playTap(); app.showLoginSelection()" class="text-slate-400 hover:text-slate-350 font-semibold mt-2 transition">
              ← Atrás
            </button>
          </div>
        </div>
      </div>
    `;
  }

  async submitParentRegister() {
    const fullName = document.getElementById('parentRegName').value;
    const email = document.getElementById('parentRegEmail').value;
    const password = document.getElementById('parentRegPassword').value;

    try {
      const result = await API.parentRegister(email, password, fullName);
      if (result.success) {
        Sound.playSuccess();
        localStorage.setItem('parentToken', result.token);
        this.currentUser = { type: 'parent', token: result.token, info: result.parent };
        alert('¡Registro exitoso!');
        this.showParentPanel();
      } else {
        Sound.playFailure();
        alert(result.error || 'Error al registrarse');
      }
    } catch (err) {
      console.error(err);
      Sound.playFailure();
      alert('Error de conexión');
    }
  }

  showChildInterface() {
    Sound.playTap();
    const app = document.getElementById('app');
    const childName = this.currentUser.info ? this.currentUser.info.name : 'Amiguito';

    app.innerHTML = `
      <div class="game-container w-full max-w-4xl mx-auto px-4 select-none">
        <div class="text-center mb-10 animate-bounce-subtle">
          <div class="text-7xl mb-2 filter drop-shadow-md">🏆</div>
          <h1 class="font-kids text-4xl md:text-5xl font-extrabold text-violet-200">
            ¡Hola, <span class="text-pink-400">${childName}</span>! ✨
          </h1>
          <p class="text-slate-300 text-lg md:text-xl font-bold mt-2">¡Elige tu juego favorito y gana estrellas! ⭐</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <!-- Colors and Shapes Game -->
          <div onclick="Sound.playTap(); app.showGameRoadmap('colors_shapes')" class="bg-gradient-to-br from-pink-500 via-pink-600 to-pink-700 rounded-3xl p-6 cursor-pointer border-4 border-pink-500 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 text-center flex flex-col justify-between group min-h-[320px]">
            <div>
              <div class="bg-white/10 rounded-2xl py-6 w-24 h-24 mx-auto flex items-center justify-center text-6xl shadow-inner group-hover:animate-bounce">🎨</div>
              <h2 class="font-kids text-2xl font-bold text-white mt-4 mb-2">Colores y Formas</h2>
              <p class="text-pink-100 font-bold text-sm">¡Busca y empareja las figuras de colores!</p>
            </div>
            <button class="mt-6 w-full btn-bubbly-pink text-sm py-2">¡Ver Mapa! 🗺️</button>
          </div>

          <!-- Counting Game -->
          <div onclick="Sound.playTap(); app.showGameRoadmap('numbers')" class="bg-gradient-to-br from-cyan-500 via-cyan-600 to-cyan-700 rounded-3xl p-6 cursor-pointer border-4 border-cyan-500 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 text-center flex flex-col justify-between group min-h-[320px]">
            <div>
              <div class="bg-white/10 rounded-2xl py-6 w-24 h-24 mx-auto flex items-center justify-center text-6xl shadow-inner group-hover:animate-bounce">🎈</div>
              <h2 class="font-kids text-2xl font-bold text-white mt-4 mb-2">Contar Objetos</h2>
              <p class="text-cyan-100 font-bold text-sm">¡Cuenta los globos y encuentra la cantidad!</p>
            </div>
            <button class="mt-6 w-full btn-bubbly-cyan text-sm py-2">¡Ver Mapa! 🗺️</button>
          </div>

          <!-- Sorting Sizes Game -->
          <div onclick="Sound.playTap(); app.showGameRoadmap('logic')" class="bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-6 cursor-pointer border-4 border-amber-500 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 text-center flex flex-col justify-between group min-h-[320px]">
            <div>
              <div class="bg-white/10 rounded-2xl py-6 w-24 h-24 mx-auto flex items-center justify-center text-6xl shadow-inner group-hover:animate-bounce">🦖</div>
              <h2 class="font-kids text-2xl font-bold text-white mt-4 mb-2">Ordenar Tamaños</h2>
              <p class="text-amber-100 font-bold text-sm">¡Ordena objetos del más chico al más grande!</p>
            </div>
            <button class="mt-6 w-full btn-bubbly-amber text-sm py-2">¡Ver Mapa! 🗺️</button>
          </div>
        </div>

        <div class="text-center">
          <button onclick="Sound.playTap(); app.logoutChild()" class="btn-bubbly-danger text-sm py-3 px-8">
            🚪 Salir de JuegoMate
          </button>
        </div>
      </div>
    `;
  }

  async showParentPanel() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
      <div class="game-container max-w-6xl w-full select-none font-medium text-slate-300">
        <!-- Top bar glass design -->
        <div class="glass-card rounded-3xl p-6 shadow-xl flex flex-col md:flex-row justify-between items-center mb-8 gap-4 border border-indigo-500/20">
          <div class="flex items-center space-x-3">
            <span class="text-4xl animate-bounce-subtle" style="animation-duration: 3s;">📊</span>
            <div>
              <h1 class="font-kids text-3xl font-extrabold text-slate-100">Panel JuegoMate</h1>
              <p class="text-xs font-semibold text-slate-400">Gestión de perfiles e informes de aprendizaje</p>
            </div>
          </div>
          <div class="flex gap-3">
            <button onclick="Sound.playTap(); app.showCreateChildModal()" class="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm py-2.5 px-5 rounded-2xl shadow-md transition transform hover:scale-105 active:scale-95 flex items-center gap-1">
              <span>➕</span> Agregar Niño
            </button>
            <button onclick="Sound.playTap(); app.logoutParent()" class="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm py-2.5 px-5 rounded-2xl transition transform hover:scale-105 active:scale-95">
              🚪 Salir
            </button>
          </div>
        </div>

        <!-- Perfiles Section -->
        <div class="glass-card rounded-3xl p-8 shadow-xl mb-8 border border-indigo-500/20">
          <h2 class="font-kids text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2">
            <span>👦👧</span> Perfiles de Niños
          </h2>
          <div id="childrenList" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div class="text-slate-400 text-center col-span-full py-6">Cargando niños...</div>
          </div>
        </div>

        <!-- Metrics Area -->
        <div id="metricsContainer" class="hidden">
          <div class="glass-card rounded-3xl p-8 shadow-xl mb-8 border border-indigo-500/20">
            
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 pb-6 border-b border-slate-800">
              <div>
                <h2 id="metricsTitle" class="font-kids text-2xl font-bold text-slate-100">Métricas</h2>
                <p class="text-xs text-slate-400 mt-1 font-semibold">Resumen de precisión y frecuencia de juego</p>
              </div>
              
              <!-- Control de Tiempo Diario -->
              <div id="timeControlArea" class="bg-violet-950/40 border-2 border-violet-900/60 rounded-3xl p-5 flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto shadow-inner transition-all duration-300">
                <div class="flex items-center space-x-3 w-full sm:w-auto">
                  <span class="text-3xl">⏳</span>
                  <div>
                    <p class="text-xs text-violet-400 font-bold uppercase tracking-wider">Control de Tiempo</p>
                    <p class="text-sm font-bold text-slate-200">Límite Diario: <span id="currentLimitText" class="text-violet-400 font-extrabold">20</span> min</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 w-full sm:w-auto">
                  <input type="range" id="dailyLimitSlider" min="5" max="120" step="5" class="w-full sm:w-36 accent-violet-500 cursor-pointer h-2 bg-violet-900 rounded-lg appearance-none" oninput="document.getElementById('sliderValueText').textContent = this.value">
                  <span class="text-sm font-extrabold text-slate-200 min-w-[40px] text-center bg-slate-950 px-2 py-1 rounded-lg border border-violet-900/50"><span id="sliderValueText">20</span>m</span>
                  <button id="saveLimitBtn" onclick="app.updateChildDailyLimit()" class="bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow transition transform hover:scale-105 active:scale-95 whitespace-nowrap">
                    Guardar
                  </button>
                </div>
              </div>
            </div>

            <!-- Charts grid -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div class="bg-slate-900/60 rounded-3xl p-6 border border-slate-800 shadow-sm flex flex-col justify-between">
                <h3 class="font-kids text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                  <span>📈</span> Rendimiento Semanal (% Precisión)
                </h3>
                <div class="min-h-[250px] flex items-center justify-center w-full">
                  <canvas id="weeklyChart"></canvas>
                </div>
              </div>

              <div class="bg-slate-900/60 rounded-3xl p-6 border border-slate-800 shadow-sm flex flex-col justify-between">
                <h3 class="font-kids text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                  <span>🍩</span> Minijuegos Preferidos
                </h3>
                <div class="min-h-[250px] flex items-center justify-center w-full">
                  <canvas id="gamesChart"></canvas>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      
      <!-- Modal Agregar Niño (Rediseñado) -->
      <div id="createChildModal" class="hidden fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="bg-slate-900 border border-slate-800 shadow-2xl p-8 max-w-md w-full rounded-3xl animate-bounce-subtle" style="animation-duration: 5s;">
          <div class="text-center mb-6">
            <span class="text-5xl">👶</span>
            <h2 class="font-kids text-2xl font-bold text-slate-100 mt-2">Agregar Perfil</h2>
            <p class="text-xs text-slate-400 font-semibold">Crea un perfil para que tu niño empiece a aprender</p>
          </div>
          
          <form onsubmit="event.preventDefault(); app.submitCreateChild()" class="space-y-4">
            <div>
              <label class="block text-slate-300 text-sm font-semibold mb-2">Nombre de tu Hijo(a)</label>
              <input type="text" id="newChildName" class="w-full bg-slate-950 border-2 border-slate-800 rounded-xl p-3 focus:border-indigo-500 focus:outline-none transition font-medium text-slate-100 placeholder-slate-600" placeholder="ej: María o Tomás" required>
            </div>
            <div>
              <label class="block text-slate-300 text-sm font-semibold mb-2">Edad</label>
              <input type="number" id="newChildAge" class="w-full bg-slate-950 border-2 border-slate-800 rounded-xl p-3 focus:border-indigo-500 focus:outline-none transition font-medium text-slate-100 placeholder-slate-600" required min="3" max="12" placeholder="ej: 5">
            </div>
            <div>
              <label class="block text-slate-300 text-sm font-semibold mb-2">PIN de Acceso (4 dígitos numéricos)</label>
              <input type="text" id="newChildPin" class="w-full bg-slate-950 border-2 border-slate-800 rounded-xl p-3 text-center tracking-widest text-xl focus:border-indigo-500 focus:outline-none transition font-bold text-slate-100 placeholder-slate-600" required pattern="[0-9]{4}" maxlength="4" placeholder="1234">
            </div>
            
            <div class="flex justify-end gap-3 mt-8">
              <button type="button" onclick="document.getElementById('createChildModal').classList.add('hidden')" class="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold transition">
                Cancelar
              </button>
              <button type="submit" class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md transition">
                Crear Perfil 🚀
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    try {
      const tokenParts = this.currentUser.token.split('.');
      const payload = JSON.parse(atob(tokenParts[1]));
      const parentId = payload.id;
      
      const res = await API.getParentChildren(parentId);
      
      const childrenList = document.getElementById('childrenList');
      if (res.children && res.children.length > 0) {
        childrenList.innerHTML = res.children.map(child => `
          <div onclick="Sound.playTap(); app.showChildMetrics(${child.id}, '${child.name}')" class="bg-gradient-to-br from-slate-900 to-indigo-950 border-2 border-indigo-500/20 rounded-2xl p-6 cursor-pointer hover:shadow-[0_0_15px_rgba(99,102,241,0.2)] hover:border-indigo-500/40 transition transform hover:-translate-y-1 flex items-center space-x-4">
            <div class="text-4xl bg-indigo-950 border border-indigo-905 p-3 rounded-full">👦</div>
            <div>
              <p class="font-bold text-slate-100 text-lg">${child.name}</p>
              <p class="text-xs text-indigo-300 font-bold bg-indigo-950/80 border border-indigo-850 px-2.5 py-0.5 rounded-full inline-block mt-1">${child.age} años | PIN: ${child.pin || '****'}</p>
            </div>
          </div>
        `).join('');
      } else {
        childrenList.innerHTML = `<div class="text-slate-400 col-span-full text-center">Aún no has agregado a ningún niño. ¡Agrega uno para empezar!</div>`;
      }
    } catch (e) {
      console.error(e);
      document.getElementById('childrenList').innerHTML = `<div class="text-red-500 col-span-full font-bold">Error al cargar niños</div>`;
    }
  }

  showCreateChildModal() {
    document.getElementById('createChildModal').classList.remove('hidden');
  }

  async submitCreateChild() {
    const name = document.getElementById('newChildName').value;
    const age = document.getElementById('newChildAge').value;
    const pin = document.getElementById('newChildPin').value;

    try {
      const res = await API.createChild(name, parseInt(age), pin);
      if (res.success) {
        document.getElementById('createChildModal').classList.add('hidden');
        alert('¡Niño agregado correctamente!');
        this.showParentPanel(); // Recargar panel
      } else {
        alert(res.error || 'Error al crear niño');
      }
    } catch (e) {
      console.error(e);
      alert('Error de red');
    }
  }

  async showChildMetrics(childId, childName) {
    this.selectedChildId = childId;
    document.getElementById('metricsContainer').classList.remove('hidden');
    document.getElementById('metricsTitle').innerText = `Métricas de ${childName}`;
    
    try {
      const [generalStats, weeklyStats, limitData] = await Promise.all([
        API.getChildProgress(childId),
        API.getWeeklyStats(childId),
        API.getDailyLimit(childId)
      ]);

      const limit = limitData.daily_limit_minutes || 20;
      document.getElementById('currentLimitText').textContent = limit;
      document.getElementById('dailyLimitSlider').value = limit;
      document.getElementById('sliderValueText').textContent = limit;

      this.renderWeeklyChart(weeklyStats.weekly_data || []);
      this.renderGamesChart(generalStats.games_played || []);
    } catch(e) {
      console.error(e);
      alert('No se pudieron cargar las métricas de este niño');
    }
  }

  renderWeeklyChart(data) {
    const ctx = document.getElementById('weeklyChart').getContext('2d');
    if (this.weeklyChartInstance) this.weeklyChartInstance.destroy();

    const labels = data.map(d => new Date(d.play_date).toLocaleDateString());
    const accuracies = data.map(d => d.total_attempts > 0 ? (d.total_correct / d.total_attempts * 100).toFixed(1) : 0);

    // Create a beautiful purple gradient for the line chart
    let gradient = null;
    try {
      gradient = ctx.createLinearGradient(0, 0, 0, 250);
      gradient.addColorStop(0, 'rgba(139, 92, 246, 0.4)');
      gradient.addColorStop(1, 'rgba(139, 92, 246, 0.0)');
    } catch(e) {}

    this.weeklyChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels.length ? labels : ['Sin datos'],
        datasets: [{
          label: '% de Precisión',
          data: accuracies.length ? accuracies : [0],
          borderColor: '#8b5cf6',
          backgroundColor: gradient || 'rgba(139, 92, 246, 0.2)',
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointBackgroundColor: '#8b5cf6',
          pointHoverRadius: 7,
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: { 
          y: { 
            min: 0, 
            max: 100,
            grid: { color: 'rgba(255, 255, 255, 0.08)' },
            ticks: { color: '#cbd5e1', font: { family: 'Quicksand', weight: 'bold' } }
          },
          x: {
            grid: { display: false },
            ticks: { color: '#cbd5e1', font: { family: 'Quicksand', weight: 'bold' } }
          }
        }
      }
    });
  }

  renderGamesChart(games) {
    const ctx = document.getElementById('gamesChart').getContext('2d');
    if (this.gamesChartInstance) this.gamesChartInstance.destroy();

    const labels = games.map(g => g.game_type === 'colors_shapes' ? 'Colores y Formas' : (g.game_type === 'numbers' ? 'Contar Objetos' : 'Ordenar Tamaños'));
    const playCounts = games.map(g => g.play_count);

    this.gamesChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels.length ? labels : ['Sin datos'],
        datasets: [{
          data: playCounts.length ? playCounts : [1],
          backgroundColor: ['#ec4899', '#06b6d4', '#f59e0b', '#10b981'],
          borderWidth: 2,
          borderColor: 'rgba(15, 23, 42, 0.65)'
        }]
      },
      options: { 
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { weight: 'bold', family: 'Quicksand' },
              color: '#cbd5e1',
              padding: 15
            }
          }
        }
      }
    });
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

  togglePasswordVisibility(inputId, toggleBtnId) {
    const input = document.getElementById(inputId);
    const btn = document.getElementById(toggleBtnId);
    if (input.type === 'password') {
      input.type = 'text';
      btn.textContent = '🙈';
    } else {
      input.type = 'password';
      btn.textContent = '👁️';
    }
  }

  async updateChildDailyLimit() {
    const childId = this.selectedChildId;
    if (!childId) return;

    const minutes = parseInt(document.getElementById('dailyLimitSlider').value);
    const saveBtn = document.getElementById('saveLimitBtn');
    
    saveBtn.disabled = true;
    saveBtn.innerText = 'Guardando...';
    Sound.playTap();

    try {
      const res = await API.setDailyLimit(childId, minutes);
      if (res.success) {
        document.getElementById('currentLimitText').textContent = res.daily_limit_minutes;
        Sound.playSuccess();
        
        // Efecto visual premium de guardado exitoso
        const timeControlArea = document.getElementById('timeControlArea');
        timeControlArea.classList.remove('bg-violet-50/60', 'border-violet-100');
        timeControlArea.classList.add('bg-green-50', 'border-green-300', 'scale-102');
        
        setTimeout(() => {
          timeControlArea.classList.remove('bg-green-50', 'border-green-300', 'scale-102');
          timeControlArea.classList.add('bg-violet-50/60', 'border-violet-100');
        }, 1500);
      } else {
        Sound.playFailure();
        alert(res.error || 'Error al guardar el límite diario');
      }
    } catch (e) {
      console.error(e);
      Sound.playFailure();
      alert('Error de conexión');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerText = 'Guardar';
    }
  }

  // === MOTOR DE JUEGOS ===

  async showGameRoadmap(gameType) {
    Sound.playTap();
    const childId = this.currentUser.info ? this.currentUser.info.id : null;
    if (!childId) {
      alert('Error: No se encontró información del niño.');
      this.showLoginSelection();
      return;
    }

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="text-center p-8 select-none">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
        <h2 class="text-2xl font-bold text-slate-300 font-kids">Cargando tu progreso...</h2>
      </div>
    `;

    try {
      const levelData = await API.getGameLevel(childId, gameType);
      const maxCompletedLevel = levelData.level || 0; // 0 a 9
      const maxUnlockedLevel = Math.min(maxCompletedLevel + 1, 9);

      const difficulties = [
        { name: 'Fácil', startLvl: 1, colorClass: 'text-emerald-400 border-emerald-500/20' },
        { name: 'Intermedio', startLvl: 4, colorClass: 'text-cyan-400 border-cyan-500/20' },
        { name: 'Difícil', startLvl: 7, colorClass: 'text-pink-400 border-pink-500/20' }
      ];

      let gameTitle = '';
      let gameIcon = '';
      if (gameType === 'colors_shapes') { gameTitle = 'Colores y Formas'; gameIcon = '🎨'; }
      else if (gameType === 'numbers') { gameTitle = 'Contar Objetos'; gameIcon = '🎈'; }
      else { gameTitle = 'Ordenar Tamaños'; gameIcon = '🦖'; }

      // Nivel inicialmente seleccionado es el máximo desbloqueado
      this.roadmapSelectedLevel = maxUnlockedLevel;

      app.innerHTML = `
        <div class="game-container w-full max-w-4xl mx-auto px-4 select-none">
          
          <!-- Header -->
          <div class="text-center mb-8">
            <div class="text-6xl mb-2 filter drop-shadow-md">${gameIcon}</div>
            <h1 class="font-kids text-3xl md:text-4xl font-extrabold text-violet-200">${gameTitle}</h1>
            <p class="text-slate-400 text-sm font-bold mt-1">¡Elige una etapa desbloqueada para jugar!</p>
          </div>

          <!-- Roadmap Path Container -->
          <div class="glass-card rounded-3xl p-8 border border-white/10 shadow-2xl mb-8 relative overflow-hidden">
            
            <div class="flex flex-col gap-8 relative z-10">
              ${difficulties.map(diff => {
                const stages = [1, 2, 3];
                return `
                  <div>
                    <!-- Difficulty Section Header -->
                    <h3 class="font-kids text-xl font-bold ${diff.colorClass.split(' ')[0]} mb-4 flex items-center gap-2">
                      <span>🎯</span> Nivel ${diff.name}
                    </h3>
                    
                    <!-- Nodes Row -->
                    <div class="flex flex-col sm:flex-row items-center justify-around gap-4 bg-slate-900/50 border border-white/5 rounded-2xl p-6 relative">
                      
                      ${stages.map(st => {
                        const lvl = diff.startLvl + st - 1;
                        let stateClass = '';
                        let statusIcon = '';
                        let isClickable = false;

                        if (lvl < maxUnlockedLevel) {
                          // Completed
                          stateClass = 'bg-emerald-500/20 border-emerald-500 text-emerald-400 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.2)]';
                          statusIcon = '★';
                          isClickable = true;
                        } else if (lvl === maxUnlockedLevel) {
                          // Current / Active
                          stateClass = 'bg-violet-600/30 border-violet-500 text-violet-200 cursor-pointer animate-pulse-neon';
                          statusIcon = '🚀';
                          isClickable = true;
                        } else {
                          // Locked
                          stateClass = 'bg-slate-950 border-slate-900 text-slate-700 cursor-not-allowed';
                          statusIcon = '🔒';
                          isClickable = false;
                        }

                        // Check if it's currently chosen
                        const isChosen = lvl === this.roadmapSelectedLevel;
                        const chosenBorder = isChosen ? 'ring-4 ring-pink-500 ring-offset-4 ring-offset-slate-950 scale-110' : '';

                        return `
                          <div id="node-container-${lvl}" onclick="${isClickable ? `app.selectRoadmapNode(${lvl})` : ''}" class="flex flex-col items-center gap-2 select-none group">
                            <div class="w-16 h-16 rounded-full border-4 flex items-center justify-center text-xl font-extrabold transition-all duration-200 ${stateClass} ${chosenBorder} ${isClickable ? 'hover:scale-105 active:scale-95' : ''}">
                              ${lvl}
                            </div>
                            <span class="text-xs font-bold ${lvl <= maxUnlockedLevel ? 'text-slate-300' : 'text-slate-600'}">
                              Etapa ${st} ${statusIcon}
                            </span>
                          </div>
                        `;
                      }).join('')}
                      
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row justify-center gap-4">
            <button onclick="Sound.playTap(); app.showChildInterface()" class="btn-bubbly-indigo text-base py-3 px-8 order-2 sm:order-1">
              ← Volver
            </button>
            <button id="btnPlayStage" onclick="Sound.playTap(); app.startGame('${gameType}', app.roadmapSelectedLevel)" class="btn-bubbly-success text-lg py-3 px-12 order-1 sm:order-2">
              ¡Jugar Etapa! 🚀
            </button>
          </div>

        </div>
      `;

    } catch (e) {
      console.error(e);
      alert('Error al cargar progreso.');
      this.showChildInterface();
    }
  }

  selectRoadmapNode(lvl) {
    Sound.playTap();
    // Quitar anillo y aumento del nodo previamente seleccionado
    const oldNode = document.getElementById(`node-container-${this.roadmapSelectedLevel}`);
    if (oldNode) {
      const oldCircle = oldNode.querySelector('.w-16');
      if (oldCircle) {
        oldCircle.classList.remove('ring-4', 'ring-pink-500', 'ring-offset-4', 'ring-offset-slate-950', 'scale-110');
      }
    }

    // Actualizar selección
    this.roadmapSelectedLevel = lvl;

    // Añadir anillo y aumento al nuevo nodo
    const newNode = document.getElementById(`node-container-${lvl}`);
    if (newNode) {
      const newCircle = newNode.querySelector('.w-16');
      if (newCircle) {
        newCircle.classList.add('ring-4', 'ring-pink-500', 'ring-offset-4', 'ring-offset-slate-950', 'scale-110');
      }
    }
  }

  async startGame(gameType, selectedLevel = null) {
    const childId = this.currentUser.info ? this.currentUser.info.id : null;
    if (!childId) {
      alert('Error: No se encontró información del niño.');
      this.showLoginSelection();
      return;
    }

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="text-center p-8 select-none">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
        <h2 class="text-2xl font-bold text-slate-300 font-kids">Preparando el juego...</h2>
      </div>
    `;

    try {
      let level = selectedLevel;
      if (!level) {
        const levelData = await API.getGameLevel(childId, gameType);
        // El back devuelve el nivel completado más alto, por ende el actual es level + 1
        level = Math.min((levelData.level || 0) + 1, 9);
      }

      const sessionData = await API.startGameSession(childId, gameType, level);
      if (!sessionData.success) {
        alert(sessionData.error || 'Error al iniciar la sesión del juego.');
        this.showChildInterface();
        return;
      }

      this.gameSession = {
        id: sessionData.session_id,
        type: gameType,
        level: level,
        rounds: 5,
        currentRound: 1,
        correctAnswers: 0,
        totalAttempts: 0,
        startTime: Date.now()
      };

      this.playNextRound();

    } catch (e) {
      console.error(e);
      alert('Error de conexión con el servidor.');
      this.showChildInterface();
    }
  }

  getGameProgressBar() {
    const percent = ((this.gameSession.currentRound - 1) / this.gameSession.rounds) * 100;
    return `
      <div class="w-full bg-violet-950 rounded-full h-6 relative kids-progress-bg border-2 border-violet-900 overflow-visible mb-6">
        <div class="bg-gradient-to-r from-pink-500 to-violet-500 h-full rounded-full transition-all duration-300" style="width: ${percent}%;"></div>
        <div class="absolute top-1/2 transform -translate-y-1/2 text-2xl transition-all duration-300" style="left: calc(${percent}% - 12px); font-size: 1.7rem;">🚀</div>
        <div class="absolute right-0 top-1/2 transform -translate-y-1/2 text-2xl mr-1" style="font-size: 1.5rem;">🏁</div>
      </div>
    `;
  }

  playNextRound() {
    if (this.gameSession.currentRound > this.gameSession.rounds) {
      this.finishGame();
      return;
    }

    this.roundStartTime = Date.now();

    if (this.gameSession.type === 'numbers') {
      this.playCountingRound();
    } else if (this.gameSession.type === 'colors_shapes') {
      this.playColorsShapesRound();
    } else if (this.gameSession.type === 'logic') {
      this.playOrderingSizesRound();
    }
  }

  // 1. Minijuego: Contar Objetos
  playCountingRound() {
    const app = document.getElementById('app');
    const lvl = this.gameSession.level;
    
    let minItems, maxItems, targetCount;
    let optionsOffset;

    if (lvl <= 3) {
      // Fácil: de 1 a 6 objetos, opciones lejanas (ej: 4, 8, 11)
      minItems = 1;
      maxItems = 6;
      targetCount = Math.floor(Math.random() * (maxItems - minItems + 1)) + minItems;
      optionsOffset = 4; 
    } else if (lvl <= 6) {
      // Intermedio: de 6 a 12 objetos, opciones medianas (ej: 8, 6, 11)
      minItems = 6;
      maxItems = 12;
      targetCount = Math.floor(Math.random() * (maxItems - minItems + 1)) + minItems;
      optionsOffset = 2;
    } else {
      // Difícil: de 10 a 20 objetos, opciones muy pegadas (ej: 14, 13, 15)
      minItems = 10;
      maxItems = 20;
      targetCount = Math.floor(Math.random() * (maxItems - minItems + 1)) + minItems;
      optionsOffset = 1;
    }

    const emojis = ['🎈', '🍎', '⭐', '🐶', '🚗', '🐱', '🚀', '🧸', '🍪', '🦖'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];

    // Crear arreglo de emojis a mostrar
    const items = Array(targetCount).fill(emoji);

    // Generar opciones basadas en el offset de dificultad
    const options = new Set();
    options.add(targetCount);
    while (options.size < 3) {
      const sign = Math.random() > 0.5 ? 1 : -1;
      const multiplier = Math.floor(Math.random() * 2) + 1; // 1 o 2
      const candidate = targetCount + (sign * multiplier * optionsOffset);
      if (candidate > 0 && candidate <= 25 && candidate !== targetCount) {
        options.add(candidate);
      }
    }
    const shuffledOptions = Array.from(options).sort(() => Math.random() - 0.5);

    app.innerHTML = `
      <div class="game-container max-w-2xl bg-white/5 backdrop-blur-md rounded-3xl border-4 border-cyan-500/40 shadow-2xl p-8 text-center select-none animate-bounce-subtle" style="animation-duration: 4s;">
        <div class="flex justify-between items-center mb-4">
          <span class="text-cyan-400 font-kids font-bold text-lg">Pregunta ${this.gameSession.currentRound} de ${this.gameSession.rounds}</span>
          <span class="bg-cyan-950/60 border-2 border-cyan-800 text-cyan-300 font-kids font-bold text-sm px-4 py-1 rounded-full">✨ Etapa ${lvl}</span>
        </div>

        ${this.getGameProgressBar()}

        <h2 class="font-kids text-3xl font-extrabold text-slate-100 mb-6">¿Cuántos objetos hay? 🤔</h2>

        <div class="grid grid-cols-5 gap-4 justify-center items-center bg-slate-900/60 border-2 border-cyan-500/10 rounded-3xl p-6 mb-8 min-h-[160px]">
          ${items.map(it => `<div class="text-5xl transform hover:scale-125 transition duration-150 cursor-pointer select-none filter drop-shadow-md" onclick="Sound.playTap()">${it}</div>`).join('')}
        </div>

        <div class="grid grid-cols-3 gap-4 mb-6">
          ${shuffledOptions.map((opt, i) => {
            const colors = ['btn-bubbly-cyan', 'btn-bubbly-pink', 'btn-bubbly-amber'];
            const colClass = colors[i % 3];
            return `
              <button onclick="Sound.playTap(); app.submitCountingAnswer(${opt}, ${targetCount})" class="game-option-btn ${colClass} text-3xl font-bold py-4">
                ${opt}
              </button>
            `;
          }).join('')}
        </div>

        <div id="feedbackArea" class="hidden mt-4"></div>
      </div>
    `;
  }

  submitCountingAnswer(chosen, correct) {
    const isCorrect = chosen === correct;
    this.submitAnswer(isCorrect);
  }

  // 2. Minijuego: Colores y Formas
  playColorsShapesRound() {
    const app = document.getElementById('app');
    const lvl = this.gameSession.level;

    const colors = [
      { name: 'Rojo', hex: '#ef4444', textClass: 'text-red-400', bgClass: 'bg-red-500' },
      { name: 'Azul', hex: '#3b82f6', textClass: 'text-blue-400', bgClass: 'bg-blue-500' },
      { name: 'Verde', hex: '#10b981', textClass: 'text-emerald-400', bgClass: 'bg-emerald-500' },
      { name: 'Amarillo', hex: '#f59e0b', textClass: 'text-amber-400', bgClass: 'bg-amber-500' },
      { name: 'Morado', hex: '#8b5cf6', textClass: 'text-purple-400', bgClass: 'bg-purple-500' }
    ];

    const shapes = [
      { name: 'Círculo', symbol: '●' },
      { name: 'Cuadrado', symbol: '■' },
      { name: 'Triángulo', symbol: '▲' },
      { name: 'Estrella', symbol: '★' }
    ];

    const targetColor = colors[Math.floor(Math.random() * colors.length)];
    const targetShape = shapes[Math.floor(Math.random() * shapes.length)];

    // Fácil: color, Intermedio: forma, Difícil: ambos
    const mode = lvl <= 3 ? 'color' : (lvl <= 6 ? 'shape' : 'both');

    let instruction = '';
    let shuffledOptions = [];

    if (mode === 'color') {
      instruction = `Busca el color <span class="${targetColor.textClass} underline font-bold">${targetColor.name}</span>`;
      
      const options = new Set();
      options.add(targetColor);
      while (options.size < 3) {
        options.add(colors[Math.floor(Math.random() * colors.length)]);
      }
      shuffledOptions = Array.from(options).sort(() => Math.random() - 0.5).map(opt => ({
        type: 'color',
        value: opt.name,
        display: `<div class="w-16 h-16 rounded-full ${opt.bgClass} mx-auto shadow-md border-4 border-slate-900"></div>`,
        isCorrect: opt.name === targetColor.name
      }));
    } else if (mode === 'shape') {
      instruction = `Busca la forma <span class="text-violet-400 underline font-bold">${targetShape.name}</span>`;

      const options = new Set();
      options.add(targetShape);
      while (options.size < 3) {
        options.add(shapes[Math.floor(Math.random() * shapes.length)]);
      }
      shuffledOptions = Array.from(options).sort(() => Math.random() - 0.5).map(opt => ({
        type: 'shape',
        value: opt.name,
        display: `<div class="text-7xl text-violet-400 filter drop-shadow-md">${opt.symbol}</div>`,
        isCorrect: opt.name === targetShape.name
      }));
    } else {
      instruction = `Busca el <span class="font-extrabold text-violet-400">${targetShape.name} ${targetColor.name}</span>`;
      
      const correctOption = { color: targetColor, shape: targetShape };
      const options = [];
      options.push(correctOption);
      
      while (options.length < 3) {
        const randColor = colors[Math.floor(Math.random() * colors.length)];
        const randShape = shapes[Math.floor(Math.random() * shapes.length)];
        if (!options.some(opt => opt.color.name === randColor.name && opt.shape.name === randShape.name)) {
          options.push({ color: randColor, shape: randShape });
        }
      }
      shuffledOptions = options.sort(() => Math.random() - 0.5).map(opt => ({
        type: 'both',
        value: `${opt.shape.name} ${opt.color.name}`,
        display: `<div class="text-7xl ${opt.color.textClass} filter drop-shadow-md">${opt.shape.symbol}</div>`,
        isCorrect: opt.color.name === targetColor.name && opt.shape.name === targetShape.name
      }));
    }

    app.innerHTML = `
      <div class="game-container max-w-2xl bg-white/5 backdrop-blur-md rounded-3xl border-4 border-pink-500/40 shadow-2xl p-8 text-center select-none animate-bounce-subtle" style="animation-duration: 4s;">
        <div class="flex justify-between items-center mb-4">
          <span class="text-pink-400 font-kids font-bold text-lg">Pregunta ${this.gameSession.currentRound} de ${this.gameSession.rounds}</span>
          <span class="bg-pink-950/60 border-2 border-pink-800 text-pink-300 font-kids font-bold text-sm px-4 py-1 rounded-full">✨ Etapa ${lvl}</span>
        </div>

        ${this.getGameProgressBar()}

        <h2 class="font-kids text-2xl font-extrabold text-slate-100 mb-6">${instruction}</h2>

        <div class="bg-slate-900/60 border-2 border-pink-500/10 rounded-3xl p-8 mb-8 flex justify-center items-center">
          <div class="text-8xl ${targetColor.textClass} animate-bounce-subtle filter drop-shadow-lg" style="animation-duration: 1.5s;">
            ${targetShape.symbol}
          </div>
        </div>

        <div class="grid grid-cols-3 gap-6 mb-6">
          ${shuffledOptions.map((opt, idx) => `
            <button onclick="Sound.playTap(); app.submitColorShapeAnswer(${opt.isCorrect})" class="game-option-btn bg-slate-900/80 hover:bg-slate-800/80 text-violet-200 rounded-3xl border-4 border-slate-800 hover:border-pink-500/50 hover:scale-105 active:scale-95 transition transform shadow-md p-4 flex flex-col items-center justify-center min-h-[140px] select-none">
              ${opt.display}
              <span class="block mt-3 font-kids font-bold text-sm text-slate-400 capitalize">${opt.type === 'color' || opt.type === 'both' ? opt.value : ''}</span>
            </button>
          `).join('')}
        </div>

        <div id="feedbackArea" class="hidden mt-4"></div>
      </div>
    `;
  }

  submitColorShapeAnswer(isCorrect) {
    this.submitAnswer(isCorrect);
  }

  // 3. Minijuego: Ordenar Tamaños
  playOrderingSizesRound() {
    const app = document.getElementById('app');
    const lvl = this.gameSession.level;

    const emojis = ['⭐', '🌲', '🦆', '🏠', '🎁', '🦖', '🎈', '🚗', '🐱', '🍪'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];

    let sizes = [];
    if (lvl <= 3) {
      // Fácil: 3 objetos
      sizes = [
        { name: 'small', label: 'Pequeño', style: 'font-size: 2rem; width: 70px; height: 70px;' },
        { name: 'medium', label: 'Mediano', style: 'font-size: 3.8rem; width: 110px; height: 110px;' },
        { name: 'large', label: 'Grande', style: 'font-size: 5.6rem; width: 150px; height: 150px;' }
      ];
    } else if (lvl <= 6) {
      // Intermedio: 4 objetos
      sizes = [
        { name: 'small', label: 'Pequeño', style: 'font-size: 2rem; width: 70px; height: 70px;' },
        { name: 'medium', label: 'Mediano', style: 'font-size: 3.8rem; width: 100px; height: 100px;' },
        { name: 'large', label: 'Grande', style: 'font-size: 5.2rem; width: 135px; height: 135px;' },
        { name: 'giant', label: 'Gigante', style: 'font-size: 6.8rem; width: 170px; height: 170px;' }
      ];
    } else {
      // Difícil: 5 objetos
      sizes = [
        { name: 'tiny', label: 'Mini', style: 'font-size: 1.2rem; width: 45px; height: 45px;' },
        { name: 'small', label: 'Pequeño', style: 'font-size: 2.2rem; width: 75px; height: 75px;' },
        { name: 'medium', label: 'Mediano', style: 'font-size: 3.4rem; width: 105px; height: 105px;' },
        { name: 'large', label: 'Grande', style: 'font-size: 4.8rem; width: 130px; height: 130px;' },
        { name: 'giant', label: 'Gigante', style: 'font-size: 6.2rem; width: 160px; height: 160px;' }
      ];
    }

    const scrambledSizes = [...sizes].sort(() => Math.random() - 0.5);
    this.sizeSelection = [];

    app.innerHTML = `
      <div class="game-container max-w-2xl bg-white/5 backdrop-blur-md rounded-3xl border-4 border-amber-500/40 shadow-2xl p-8 text-center select-none animate-bounce-subtle" style="animation-duration: 4s;">
        <div class="flex justify-between items-center mb-4">
          <span class="text-amber-400 font-kids font-bold text-lg">Pregunta ${this.gameSession.currentRound} de ${this.gameSession.rounds}</span>
          <span class="bg-amber-955/60 border-2 border-amber-800 text-amber-300 font-kids font-bold text-sm px-4 py-1 rounded-full">✨ Etapa ${lvl}</span>
        </div>

        ${this.getGameProgressBar()}

        <h2 class="font-kids text-3xl font-extrabold text-slate-100 mb-2">Ordena los objetos 🦖</h2>
        <p class="text-slate-300 font-bold mb-8">¡Toca los dibujos en orden, del <span class="text-pink-400 font-extrabold">más Chico</span> al <span class="text-emerald-400 font-extrabold">más Grande</span>!</p>

        <div class="flex gap-6 justify-center items-center bg-slate-900/60 border-2 border-amber-500/10 rounded-3xl p-6 mb-8 min-h-[220px] overflow-x-auto">
          ${scrambledSizes.map((sz, idx) => `
            <button id="size-btn-${idx}" onclick="Sound.playTap(); app.clickSizeOption(${idx}, '${sz.name}')" class="game-option-btn flex items-center justify-center border-4 border-slate-800 bg-slate-900 hover:border-amber-500/50 hover:scale-105 active:scale-95 transition transform rounded-3xl p-2 cursor-pointer shadow-md select-none" style="${sz.style}">
              ${emoji}
            </button>
          `).join('')}
        </div>

        <div id="feedbackArea" class="hidden mt-4"></div>
      </div>
    `;
  }

  clickSizeOption(index, sizeName) {
    const lvl = this.gameSession.level;
    let expectedOrder = [];
    if (lvl <= 3) {
      expectedOrder = ['small', 'medium', 'large'];
    } else if (lvl <= 6) {
      expectedOrder = ['small', 'medium', 'large', 'giant'];
    } else {
      expectedOrder = ['tiny', 'small', 'medium', 'large', 'giant'];
    }
    
    const currentExpected = expectedOrder[this.sizeSelection.length];

    if (sizeName === currentExpected) {
      this.sizeSelection.push(sizeName);
      const btn = document.getElementById(`size-btn-${index}`);
      btn.classList.remove('border-slate-800', 'hover:border-amber-500/50');
      btn.classList.add('border-emerald-500', 'bg-emerald-950/40', 'scale-105');
      btn.disabled = true;

      if (this.sizeSelection.length === expectedOrder.length) {
        this.submitAnswer(true);
      }
    } else {
      const btn = document.getElementById(`size-btn-${index}`);
      btn.classList.add('border-rose-500', 'bg-rose-950/40');
      
      const actionButtons = document.querySelectorAll('.game-option-btn');
      actionButtons.forEach(b => b.disabled = true);

      this.submitAnswer(false);
    }
  }

  async submitAnswer(isCorrect) {
    const childId = this.currentUser.info.id;
    const gameType = this.gameSession.type;
    const responseTimeMs = Date.now() - this.roundStartTime;

    this.gameSession.totalAttempts++;
    if (isCorrect) {
      this.gameSession.correctAnswers++;
      Sound.playSuccess();
    } else {
      Sound.playFailure();
    }

    try {
      await API.submitGameAnswer(childId, gameType, isCorrect, responseTimeMs, this.gameSession.id);
    } catch(e) {
      console.error('Error submitAnswer:', e);
    }

    this.showRoundFeedback(isCorrect);
  }

  showRoundFeedback(isCorrect) {
    const feedbackArea = document.getElementById('feedbackArea');
    if (!feedbackArea) return;
    feedbackArea.classList.remove('hidden');
    
    if (isCorrect) {
      feedbackArea.innerHTML = `
        <div class="bg-emerald-950/60 border-4 border-emerald-500 text-emerald-200 rounded-3xl p-6 mb-4 text-center animate-bounce-subtle" style="animation-duration: 1.5s;">
          <div class="text-5xl mb-2">🎉 🌟 🎉</div>
          <div class="font-kids text-3xl font-extrabold mb-1">¡Excelente!</div>
          <p class="font-bold text-sm text-emerald-400">¡Buen trabajo, lo hiciste maravilloso! ⭐</p>
        </div>
        <button onclick="Sound.playTap(); app.nextRound()" class="w-full btn-bubbly-success py-3 text-lg">
          Siguiente Pregunta →
        </button>
      `;
    } else {
      feedbackArea.innerHTML = `
        <div class="bg-rose-950/60 border-4 border-rose-500 text-rose-200 rounded-3xl p-6 mb-4 text-center animate-wiggle">
          <div class="text-5xl mb-2">🌈 🚀 🌈</div>
          <div class="font-kids text-3xl font-extrabold mb-1">¡Buen intento!</div>
          <p class="font-bold text-sm text-rose-400">¡Sigue practicando, tú puedes lograrlo! 💪</p>
        </div>
        <button onclick="Sound.playTap(); app.nextRound()" class="w-full btn-bubbly-indigo py-3 text-lg">
          Siguiente Pregunta →
        </button>
      `;
    }

    const actionButtons = document.querySelectorAll('.game-option-btn');
    actionButtons.forEach(btn => btn.disabled = true);
  }

  nextRound() {
    this.gameSession.currentRound++;
    this.playNextRound();
  }

  async finishGame() {
    const childId = this.currentUser.info.id;
    const app = document.getElementById('app');
    
    app.innerHTML = `
      <div class="text-center p-8 bg-slate-900/90 backdrop-blur-md rounded-3xl border-4 border-indigo-500/40 shadow-2xl max-w-md mx-auto select-none animate-bounce-subtle">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
        <h2 class="font-kids text-2xl font-bold text-slate-300">Guardando tus estrellitas...</h2>
      </div>
    `;

    try {
      const res = await API.endGameSession(
        childId, 
        this.gameSession.id, 
        this.gameSession.correctAnswers, 
        this.gameSession.totalAttempts
      );

      const accuracy = this.gameSession.totalAttempts > 0 
        ? Math.round((this.gameSession.correctAnswers / this.gameSession.totalAttempts) * 100) 
        : 0;

      const durationSec = Math.round((Date.now() - this.gameSession.startTime) / 1000);

      // Play victory fanfare!
      Sound.playTriumph();

      app.innerHTML = `
        <div class="game-container max-w-md bg-slate-900/95 backdrop-blur-md rounded-3xl border-4 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.2)] p-8 text-center select-none relative overflow-hidden">
          <!-- Confetti floating elements simulation -->
          <div class="absolute -top-10 -left-10 w-24 h-24 bg-pink-500/10 rounded-full blur-lg opacity-40"></div>
          <div class="absolute -bottom-10 -right-10 w-24 h-24 bg-cyan-500/10 rounded-full blur-lg opacity-40"></div>

          <div class="text-7xl mb-4 animate-bounce">🏆</div>
          <h2 class="font-kids text-4xl font-extrabold text-indigo-200 mb-2">¡Completado!</h2>
          <p class="text-slate-400 font-bold mb-6">¡Lo hiciste increíblemente bien! ⭐</p>

          <div class="bg-gradient-to-br from-slate-950 to-indigo-950/50 border border-slate-800 rounded-3xl p-5 mb-8 space-y-3 shadow-inner">
            <div class="flex justify-between items-center font-bold text-slate-300">
              <span class="text-sm">Respuestas correctas:</span>
              <span class="bg-emerald-950 text-emerald-400 px-3 py-1 rounded-full text-sm font-extrabold border border-emerald-850">
                ${this.gameSession.correctAnswers} / ${this.gameSession.totalAttempts}
              </span>
            </div>
            <div class="flex justify-between items-center font-bold text-slate-300">
              <span class="text-sm">Precisión:</span>
              <span class="bg-indigo-950 text-indigo-400 px-3 py-1 rounded-full text-sm font-extrabold border border-indigo-850">
                ${accuracy}%
              </span>
            </div>
            <div class="flex justify-between items-center font-bold text-slate-300">
              <span class="text-sm">Tiempo de juego:</span>
              <span class="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-sm font-extrabold border border-slate-700">
                ${durationSec} seg
              </span>
            </div>
            <div class="flex justify-between items-center font-bold text-slate-300">
              <span class="text-sm">Puntos ganados:</span>
              <span class="bg-amber-950 text-amber-400 px-3 py-1 rounded-full text-sm font-extrabold border border-amber-850">
                +${this.gameSession.correctAnswers * 10} pts 🌟
              </span>
            </div>
          </div>

          <button onclick="Sound.playTap(); app.showGameRoadmap('${this.gameSession.type}')" class="w-full btn-bubbly-indigo py-3 text-lg">
            Volver al Mapa 🗺️
          </button>
        </div>
      `;

    } catch (e) {
      console.error(e);
      alert('Error al consolidar la sesión.');
      this.showChildInterface();
    }
  }
}

// Inicializar app cuando cargue el DOM
const app = new App();
