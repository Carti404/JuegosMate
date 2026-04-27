# README - JuegoMate

Plataforma educativa PWA de minijuegos para niños en edad preescolar (4-5 años).

## 🚀 Quick Start

### Requisitos previos
- Node.js 16+
- PostgreSQL 12+
- npm o yarn

### Instalación

1. **Instalar dependencias**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar .env con tus credenciales de PostgreSQL
   ```

3. **Inicializar base de datos**
   ```bash
   cd backend
   npm run db:init
   ```

4. **Iniciar backend**
   ```bash
   cd backend
   npm run dev
   # El servidor estará en http://localhost:5000
   ```

5. **Compilar Tailwind CSS**
   ```bash
   cd frontend
   npm run build:css
   ```

6. **Iniciar frontend**
   ```bash
   cd frontend
   npm start
   # La app estará en http://localhost:3000
   ```

## 📁 Estructura

```
JuegoMate/
├── backend/              API Node.js + Express
├── frontend/             PWA (HTML/CSS/JS)
├── .env.example          Template de variables
└── docs/                 Documentación
```

## 🎮 Características

### Para niños
- 2-3 minijuegos educativos
- Interfaz intuitiva y colorida
- Sistema de PIN para acceso
- Control de tiempo de juego

### Para padres
- Dashboard de estadísticas
- Gráficas de progreso semanal
- Identificación de áreas de oportunidad
- Control de límite de tiempo diario

## 📱 PWA

La aplicación es instalable como PWA en:
- Chrome/Edge (Desktop y Mobile)
- Safari (iOS 16+)
- Firefox

Para instalar:
1. Abrir en navegador compatible
2. Menú → "Instalar aplicación" (o similar según navegador)

## 🛠️ Desarrollo

### Backend
- Express.js para API
- PostgreSQL para persistencia
- JWT para autenticación
- Bcryptjs para encriptación

### Frontend
- Vanilla JavaScript (sin frameworks)
- Tailwind CSS para estilos
- Service Worker para offline
- Chart.js para gráficas

## 📚 API Endpoints

### Autenticación
- `POST /api/auth/parent/register` - Registrar padre
- `POST /api/auth/parent/login` - Login padre
- `POST /api/auth/child/verify-pin` - Verificar PIN niño

### Minijuegos
- `GET /api/games/:childId/level` - Obtener nivel actual
- `POST /api/games/:childId/submit-answer` - Enviar respuesta
- `POST /api/games/:childId/end-session` - Finalizar sesión

### Progreso
- `GET /api/progress/:childId` - Progreso general
- `GET /api/progress/:childId/weekly` - Estadísticas semanales
- `GET /api/progress/parent/:parentId/children` - Hijos del padre

### Configuración
- `GET /api/settings/:childId/daily-limit` - Obtener límite diario
- `PUT /api/settings/:childId/daily-limit` - Actualizar límite

## 🎯 Próximas fases

- [ ] Implementar autenticación JWT completa
- [ ] Minijuegos funcionales (lógica de juego)
- [ ] Dashboard padre con gráficas
- [ ] Testing y QA
- [ ] Optimización PWA offline
