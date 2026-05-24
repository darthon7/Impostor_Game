# 🕵️ El Impostor — Juego de Deducción Social Online

Juego multijugador en tiempo real de palabras y deducción social, inspirado en [impostor.me](https://impostor.me/). Los jugadores se unen a una sala, reciben una palabra secreta (excepto el impostor) y deben descubrir quién miente a través de pistas, debate y votación.

---

## Características Completas del Juego

### 🎯 Concepto del Juego

| Aspecto | Detalle |
|---|---|
| **Género** | Juego de palabras, deducción social, roles ocultos |
| **Jugadores** | Mínimo 3, recomendado 4-10, máximo ~100 |
| **Duración** | 5-12 minutos por partida (3 rondas) |
| **Plataforma** | Navegador web (móvil, tablet, desktop) |
| **Costo** | Gratis, sin instalación |

### 🎮 Mecánicas del Juego

#### Roles
- **Amigos (Ciudadanos)**: Conocen la palabra secreta. Deben dar pistas sin revelarla y descubrir al impostor.
- **Impostor**: **No conoce** la palabra secreta. Debe disimular, dar pistas creíbles y sobrevivir a las votaciones.

#### Flujo de una Partida Completa

```mermaid
flowchart TD
    A["🏠 Crear Sala"] --> B["📤 Compartir Código/Enlace"]
    B --> C["👥 Jugadores se Unen"]
    C --> D["▶️ Iniciar Partida"]
    D --> E["🎴 Repartir Palabra Secreta"]
    E --> F["💬 Ronda de Pistas"]
    F --> G["🗣️ Debate Libre"]
    G --> H["🗳️ Votación"]
    H --> I{"¿Impostor Eliminado?"}
    I -->|Sí| J["✅ Amigos Ganan la Ronda"]
    I -->|No / Empate| K["❌ Impostor Sobrevive"]
    J --> L{"¿3 Rondas Completadas?"}
    K --> L
    L -->|No| E
    L -->|Sí| M["📊 Tabla de Puntuación Final"]
    M --> N["🔄 Nueva Partida o Salir"]
```

#### Fases de cada Ronda

1. **Reparto de Cartas**: Cada jugador ve su carta en privado. Todos reciben la misma palabra excepto el impostor, que ve una carta en blanco o con el texto "Eres el Impostor".
2. **Ronda de Pistas (por turnos)**: Cada jugador da **una pista verbal** (una palabra o frase corta) que demuestre que conoce la palabra, sin revelarla al impostor.
3. **Debate**: Discusión libre donde los jugadores analizan las pistas de los demás e intentan identificar al sospechoso.
4. **Votación**: Todos votan simultáneamente a quién creen que es el impostor.
5. **Resolución**: Se revela el resultado del voto. Si hay mayoría, el votado es eliminado y se revela si era el impostor.

#### Reglas Especiales
- **Empate en votación**: Nadie es eliminado, el impostor sobrevive automáticamente.
- **No mostrar la carta**: Nunca enseñes tu carta a otro jugador.
- **Pistas equilibradas**: No dar pistas demasiado obvias (revelarían la palabra al impostor) ni demasiado vagas (parecerías sospechoso).

### 📊 Sistema de Puntuación

| Evento | Puntos |
|---|---|
| Amigo: Vota correctamente al impostor | +3 pts |
| Amigo: Sobrevive la ronda (no es votado) | +1 pt |
| Impostor: Sobrevive una ronda sin ser eliminado | +5 pts |
| Impostor: Sobrevive las 3 rondas completas | +10 pts bonus |
| Ser votado incorrectamente (eras inocente) | 0 pts |

### 🏠 Sistema de Salas

- **Salas Privadas**: Se crean con un código/enlace único para compartir con amigos.
- **Salas Públicas**: Visibles en un lobby público para unirse con desconocidos.
- **Configuración de Sala**:
  - Número máximo de jugadores
  - Número de rondas (1-5, por defecto 3)
  - Número de impostores (1 o 2, según cantidad de jugadores)
  - Categoría de palabras (Animales, Comida, Países, Objetos, Películas, etc.)
  - Tiempo de pista (30s, 60s, 90s)
  - Tiempo de debate (1min, 2min, 3min, 5min)
  - Tiempo de votación (30s, 60s)

### 📂 Categorías de Palabras

| Categoría | Ejemplo |
|---|---|
| 🐾 Animales | León, Delfín, Águila |
| 🍕 Comida | Pizza, Sushi, Tacos |
| 🌍 Países | México, Japón, Brasil |
| 🎬 Películas | Titanic, Avatar, Coco |
| 🏢 Lugares | Hospital, Biblioteca, Playa |
| ⚽ Deportes | Fútbol, Natación, Box |
| 🎵 Música | Guitarra, Reggaetón, Sinfonía |
| 💻 Tecnología | Laptop, WiFi, Robot |
| 🎲 Mixto (aleatorio) | Combinación de todas |

### 💬 Modos de Comunicación

- **Modo Presencial**: Jugadores en la misma habitación. Usan el dispositivo solo para ver su carta y votar.
- **Modo Chat**: Pistas y debate por texto dentro de la app.
- **Modo Voz**: Pistas verbales a través de videollamada externa (Zoom, Meet, Discord). La app gestiona turnos, cartas y votación.

### 🎨 Interfaz y Pantallas

#### Pantallas Principales

1. **Landing / Home**: Presentación del juego, botón "Jugar Ahora", enlace a reglas.
2. **Elegir Modo** (`/choose`): Crear sala nueva o unirse a una existente con código.
3. **Lobby de Sala**: Lista de jugadores conectados, configuración de partida, botón "Iniciar" (solo host).
4. **Carta Secreta**: Animación de revelar la carta. Muestra la palabra o "Eres el Impostor".
5. **Ronda de Pistas**: Turno activo del jugador, campo para escribir pista, lista de pistas ya dadas.
6. **Debate**: Chat/temporizador de debate, lista de pistas de todos.
7. **Votación**: Selección de jugador sospechoso, temporizador, confirmación.
8. **Resultados de Ronda**: Quién fue votado, si era o no el impostor, puntuación parcial.
9. **Resultados Finales**: Tabla de puntuación, ranking, botón "Jugar de nuevo".
10. **Reglas** (`/rules`): Reglas completas del juego.
11. **Consejos** (`/consejos`): Tips y estrategias.
12. **Salas Públicas** (`/rooms`): Lobby de salas abiertas para unirse.

---

## User Review Required

> [!IMPORTANT]
> **Decisión de Backend**: La referencia (impostor.me) usa **Firebase** (Firestore + Realtime) como backend. Propongo la misma arquitectura para simplificar el desarrollo (sin servidor propio). ¿Estás de acuerdo o prefieres un backend custom con Node.js/Express + WebSockets?

> [!IMPORTANT]
> **Alcance Inicial**: Propongo desarrollar en fases. La **Fase 1** incluiría solo el modo presencial (salas privadas con código, sin chat integrado ni salas públicas). Las fases posteriores añaden chat, salas públicas, y más categorías. ¿Te parece bien este enfoque?

> [!WARNING]
> **Firebase requiere una cuenta de Google Cloud** para la configuración del proyecto. Necesitarás crear un proyecto en [Firebase Console](https://console.firebase.google.com/) antes de que el juego funcione en modo multijugador real.

## Open Questions

> [!IMPORTANT]
> **Idioma de la interfaz**: ¿El juego será solo en español o quieres soporte multi-idioma (i18n) desde el inicio?

> [!IMPORTANT]
> **Deployment**: ¿Dónde planeas desplegar el juego? (Vercel, Netlify, Render, Firebase Hosting, otro...)

> [!NOTE]
> **Palabras personalizadas**: ¿Quieres que el host pueda agregar palabras personalizadas además de las categorías predefinidas?

---

## Tecnologías Sugeridas

### Stack Tecnológico

```mermaid
graph LR
    subgraph Frontend
        A["React 18+<br/>(Vite)"]
        B["React Router v6"]
        C["Framer Motion"]
        D["Vanilla CSS<br/>(Design System)"]
    end

    subgraph Backend ["Backend (BaaS)"]
        E["Firebase Firestore<br/>(Base de datos)"]
        F["Firebase Realtime DB<br/>(Presencia)"]
        G["Firebase Auth<br/>(Anónimo)"]
    end

    subgraph Hosting
        H["Firebase Hosting<br/>o Vercel"]
    end

    A --> E
    A --> F
    A --> G
    A --> H
```

| Capa | Tecnología | Justificación |
|---|---|---|
| **Framework UI** | React 18+ con Vite | Rápido, ecosistema enorme, la referencia lo usa |
| **Routing** | React Router v6 | Manejo de rutas SPA |
| **Animaciones** | Framer Motion | Transiciones de cartas, revelación de roles, micro-animaciones |
| **Estilos** | Vanilla CSS (custom properties + design tokens) | Control total, sin dependencia de frameworks CSS |
| **Base de datos** | Firebase Firestore | Tiempo real, sin servidor, escalable |
| **Presencia** | Firebase Realtime Database | Detectar jugadores online/offline |
| **Autenticación** | Firebase Auth (anónimo) | Sin registro obligatorio, partidas rápidas |
| **Hosting** | Firebase Hosting / Vercel | Despliegue rápido con CDN global |
| **Fuente tipográfica** | Google Fonts (Inter / Outfit) | Tipografía moderna y legible |
| **Iconos** | Lucide React | Iconos SVG ligeros y coherentes |

### Estructura del Proyecto

```
impostor-game/
├── public/
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── assets/                    # Imágenes, fuentes
│   ├── components/
│   │   ├── ui/                    # Botones, modales, inputs, cards
│   │   │   ├── Button.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Timer.jsx
│   │   │   └── Avatar.jsx
│   │   ├── game/                  # Componentes del juego
│   │   │   ├── PlayerCard.jsx     # Carta secreta del jugador
│   │   │   ├── ClueInput.jsx      # Input para dar pista
│   │   │   ├── ClueList.jsx       # Lista de pistas dadas
│   │   │   ├── VotePanel.jsx      # Panel de votación
│   │   │   ├── PlayerList.jsx     # Lista de jugadores en sala
│   │   │   ├── Scoreboard.jsx     # Tabla de puntuación
│   │   │   └── RoundResult.jsx    # Resultado de ronda
│   │   └── layout/
│   │       ├── Header.jsx
│   │       ├── Footer.jsx
│   │       └── Layout.jsx
│   ├── pages/
│   │   ├── Home.jsx               # Landing page
│   │   ├── Choose.jsx             # Crear/Unirse a sala
│   │   ├── Lobby.jsx              # Sala de espera
│   │   ├── Game.jsx               # Pantalla principal de juego
│   │   ├── Results.jsx            # Resultados finales
│   │   ├── Rules.jsx              # Reglas del juego
│   │   ├── Tips.jsx               # Consejos y estrategias
│   │   └── PublicRooms.jsx        # Salas públicas
│   ├── hooks/
│   │   ├── useGame.js             # Lógica principal del juego
│   │   ├── useRoom.js             # Gestión de sala
│   │   ├── usePresence.js         # Presencia online
│   │   ├── useTimer.js            # Temporizadores
│   │   └── useAuth.js             # Autenticación anónima
│   ├── services/
│   │   ├── firebase.js            # Configuración Firebase
│   │   ├── roomService.js         # CRUD de salas
│   │   ├── gameService.js         # Lógica de partidas
│   │   └── wordService.js         # Gestión de palabras
│   ├── data/
│   │   └── words.js               # Banco de palabras por categoría
│   ├── utils/
│   │   ├── scoring.js             # Cálculo de puntuación
│   │   ├── roles.js               # Asignación de roles
│   │   └── helpers.js             # Utilidades generales
│   ├── styles/
│   │   ├── index.css              # Design system + tokens
│   │   ├── pages/                 # Estilos por página
│   │   └── components/            # Estilos por componente
│   ├── App.jsx                    # Router principal
│   └── main.jsx                   # Entry point
├── index.html
├── vite.config.js
├── package.json
└── .env                           # Variables de Firebase
```

### Modelo de Datos (Firestore)

```
rooms/{roomId}
├── code: "ABC123"                    # Código de sala (6 chars)
├── hostId: "uid_abc"                 # UID del creador
├── status: "waiting|playing|finished"
├── isPublic: false
├── settings:
│   ├── maxPlayers: 10
│   ├── rounds: 3
│   ├── impostorCount: 1
│   ├── category: "animales"
│   ├── clueTime: 60
│   ├── debateTime: 120
│   └── voteTime: 60
├── currentRound: 1
├── currentPhase: "clue|debate|vote|result"
├── currentTurnIndex: 0
├── secretWord: "León"                # Palabra secreta actual
├── createdAt: Timestamp
│
├── players/{playerId}
│   ├── name: "Carlos"
│   ├── avatarColor: "#FF6B35"
│   ├── isHost: true
│   ├── isImpostor: false
│   ├── isEliminated: false
│   ├── score: 0
│   ├── turnOrder: 2
│   └── online: true
│
├── rounds/{roundNumber}
│   ├── word: "León"
│   ├── impostorId: "uid_xyz"
│   ├── clues/{playerId}
│   │   ├── text: "Melena"
│   │   └── timestamp: Timestamp
│   ├── votes/{playerId}
│   │   ├── votedFor: "uid_xyz"
│   │   └── timestamp: Timestamp
│   ├── eliminatedPlayer: "uid_xyz"|null
│   └── impostorCaught: true|false
```

---

## Proposed Changes

### Fase 1 — MVP Funcional (Modo Presencial)

> Core del juego: crear sala, unirse, jugar rondas completas con palabra secreta, pistas, votación y puntuación.

#### [NEW] Proyecto Vite + React

- Inicializar proyecto con `npx create-vite@latest`
- Instalar dependencias: `react-router-dom`, `framer-motion`, `firebase`, `lucide-react`

---

#### [NEW] Design System — [index.css](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/styles/index.css)

- Tema oscuro premium (fondo `#0a0a0a`, acentos vibrantes)
- Custom properties para colores, espaciado, tipografía, sombras
- Sistema de tokens: `--color-impostor-red`, `--color-friend-green`, `--color-accent-amber`
- Animaciones CSS base: fadeIn, slideUp, pulse, cardFlip
- Responsive breakpoints

---

#### [NEW] Páginas principales

##### [Home.jsx](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/pages/Home.jsx)
- Landing con animación hero
- Botón "Jugar Ahora" con efecto glow
- Descripción del juego con iconos animados
- Links a reglas y consejos

##### [Choose.jsx](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/pages/Choose.jsx)
- Dos opciones: "Crear Sala" / "Unirse a Sala"
- Input para nombre del jugador
- Input para código de sala (al unirse)
- Selección de avatar/color

##### [Lobby.jsx](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/pages/Lobby.jsx)
- Lista de jugadores conectados con avatar animado
- Configuración de partida (solo host)
- Código de sala copiable con botón
- Botón "Iniciar Partida" (mínimo 3 jugadores)

##### [Game.jsx](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/pages/Game.jsx)
- Componente contenedor con fases:
  - **Fase Carta**: Animación flip de carta revelando palabra o "Impostor"
  - **Fase Pistas**: Turnos secuenciales, input de pista, lista de pistas previas
  - **Fase Debate**: Temporizador, resumen de pistas, botón "Listo para votar"
  - **Fase Votación**: Selección de jugador, temporizador, confirmación
  - **Fase Resultado**: Animación de revelación, puntuación parcial

##### [Results.jsx](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/pages/Results.jsx)
- Tabla de puntuación final con ranking
- Animación de podium para top 3
- Estadísticas de la partida
- Botones "Jugar de nuevo" / "Volver al inicio"

##### [Rules.jsx](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/pages/Rules.jsx)
- Reglas completas con iconos y secciones colapsables
- Diagrama visual del flujo del juego

##### [Tips.jsx](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/pages/Tips.jsx)
- Consejos separados para rol Amigo e Impostor
- Errores comunes a evitar

---

#### [NEW] Servicios Firebase

##### [firebase.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/services/firebase.js)
- Inicialización de Firebase App, Firestore, Realtime DB, Auth

##### [roomService.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/services/roomService.js)
- `createRoom(hostName)` → genera código de 6 caracteres, crea documento en Firestore
- `joinRoom(code, playerName)` → busca sala por código, agrega jugador
- `leaveRoom(roomId, playerId)` → remueve jugador
- `listenToRoom(roomId, callback)` → listener en tiempo real
- `updateSettings(roomId, settings)` → actualizar configuración

##### [gameService.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/services/gameService.js)
- `startGame(roomId)` → asignar roles, seleccionar palabra, iniciar ronda 1
- `submitClue(roomId, round, playerId, clue)` → guardar pista
- `submitVote(roomId, round, playerId, votedFor)` → guardar voto
- `resolveVote(roomId, round)` → contar votos, determinar eliminado
- `nextRound(roomId)` → avanzar a siguiente ronda o finalizar
- `calculateScores(roomId)` → calcular puntuación final

##### [wordService.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/services/wordService.js)
- Gestión del banco de palabras por categoría
- Selección aleatoria sin repetición dentro de una partida

---

#### [NEW] Hooks personalizados

##### [useAuth.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/hooks/useAuth.js)
- Auth anónima automática al entrar a la app

##### [useRoom.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/hooks/useRoom.js)
- Estado reactivo de la sala (jugadores, config, status)

##### [useGame.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/hooks/useGame.js)
- Máquina de estados del juego (carta → pistas → debate → votación → resultado)

##### [useTimer.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/hooks/useTimer.js)
- Temporizador con callbacks al expirar

##### [usePresence.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/hooks/usePresence.js)
- Registro de presencia online via Realtime Database

---

#### [NEW] Banco de palabras — [words.js](file:///c:/Users/Visio/OneDrive/Desktop/Impostor%20game/src/data/words.js)

- Mínimo 30 palabras por categoría
- 9 categorías: Animales, Comida, Países, Películas, Lugares, Deportes, Música, Tecnología, Mixto

---

### Fase 2 — Chat y Mejoras (Post-MVP)

- Sistema de chat en tiempo real para debate
- Modo texto para pistas (en lugar de verbal)
- Notificaciones de turno
- Sonidos y efectos de audio
- PWA (Progressive Web App) — instalar como app nativa

### Fase 3 — Social y Avanzado

- Salas públicas con lobby visible
- Sistema de reportes/moderación
- Estadísticas persistentes por jugador (requiere auth real)
- Más categorías de palabras
- Palabras personalizadas por el host
- 2 impostores para grupos grandes (8+)
- Modo espectador

---

## Verification Plan

### Automated Tests
- **Build test**: `npm run build` sin errores
- **Dev server**: `npm run dev` y verificar que todas las rutas cargan
- **Funcionalidad local**: Abrir 3-4 pestañas del navegador simulando jugadores diferentes para testear:
  - Crear sala y obtener código
  - Unirse con código desde otra pestaña
  - Iniciar partida y verificar asignación de roles
  - Dar pistas y ver que aparecen en tiempo real
  - Votar y ver resolución correcta
  - Verificar puntuación final

### Manual Verification
- Verificar responsive design en móvil (DevTools)
- Verificar animaciones de carta, transiciones entre fases
- Verificar que empates en votación se manejan correctamente
- Verificar reconexión cuando un jugador cierra y vuelve a abrir
- Probar con 3 jugadores (mínimo) y con 8+ jugadores
