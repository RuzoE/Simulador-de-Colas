# Simulador de Colas - Hotel Oasis de la Colina

Sistema de simulación de colas de espera para el Hotel Oasis de la Colina. Permite modelar y analizar el comportamiento de las colas de atención en recepción utilizando un modelo FIFO (First In, First Out) con llegadas exponenciales y tiempos de servicio uniformes.

## Fundamentación Teórica

### Modelo Matemático

Este simulador implementa un sistema de colas con las siguientes características:

**1. Distribución Exponencial para Llegadas**
```
T = -(1/λ) * ln(U)
```
Donde:
- `T`: Tiempo entre llegadas consecutivas
- `λ` (lambda): Tasa de llegada (clientes por minuto)
- `U`: Número aleatorio uniforme [0,1]

**2. Distribución Uniforme para Servicio**
```
S = a + (b - a) * U
```
Donde:
- `S`: Tiempo de servicio
- `a`: Límite inferior del tiempo de servicio
- `b`: Límite superior del tiempo de servicio
- `U`: Número aleatorio uniforme [0,1]

**3. Utilización del Servidor**
```
ρ = (Tiempo Total de Servicio / Tiempo de Simulación × Número de Servidores) × 100%
```

### Disciplina de Cola

- **FIFO** (First In, First Out): El primer cliente en llegar es el primero en ser atendido
- **Un solo servidor**: Modelo de una estación de servicio
- **Capacidad infinita**: Sin límite en el tamaño de la cola

## Características

- Simulación en tiempo real de colas de espera con modelo FIFO
- Implementación de distribuciones estocásticas (Exponencial y Uniforme)
- Múltiples escritorios de servicio (configurable)
- Estadísticas detalladas:
  - Tiempo de espera promedio, máximo y mínimo
  - Tiempo de servicio promedio
  - Tiempo total en el sistema
  - Utilización del servidor (%)
- Interfaz web interactiva con visualización en tiempo real
- Versión Python para ejecución en consola
- Fórmulas matemáticas renderizadas con MathJax
- Tabla detallada con todos los clientes atendidos
- Cálculos paso a paso para fines educativos

## Instalación

```bash
npm install
```

## Ejecución

### Versión Web

```bash
npm start
```

Accede a la aplicación en `http://localhost:3000`

### Despliegue en la Nube (Render)

1. Crea un repositorio en GitHub (ya creado: `https://github.com/RuzoE/Simulador-de-Colas`).
2. Asegúrate de que el archivo `render.yaml` esté en la raíz (ya incluido).
3. Entra a https://render.com → New → Blueprint → pega la URL del repo.
4. Render detectará `render.yaml` y creará el servicio.
5. Espera el build y obtendrás una URL pública para compartir.

Variables/Config usadas:
```
PORT: asignado automáticamente por Render
NODE_ENV: production
```

### Despliegue Alternativo (Railway)
1. Ve a https://railway.app → New Project → Deploy from GitHub.
2. Selecciona el repo y deja `npm start` como comando.
3. Railway asigna `PORT` automáticamente.
4. Copia la URL generada.

### Enlace Temporal Rápido (LocalTunnel)
Si quieres compartir sin desplegar todavía:
```bash
npm start
npx localtunnel --port 3000
```
Comparte el enlace `https://XXXX.loca.lt` que aparece (mantén la terminal abierta).

### Versión Python (Consola)

```bash
python Parcial.py
```

Sigue las instrucciones en pantalla para ingresar los parámetros de simulación.

## Estructura del Proyecto

```
hotel-queue-simulator/
├── public/
│   ├── index.html          # Página principal con MathJax
│   ├── style.css           # Estilos profesionales
│   └── script.js           # Lógica del cliente
├── src/
│   ├── queue/
│   │   ├── Customer.js     # Clase de cliente
│   │   └── Queue.js        # Implementación de cola FIFO
│   ├── hotel/
│   │   ├── ServiceDesk.js  # Clase de escritorio (distribución uniforme)
│   │   └── Hotel.js        # Gestión del hotel
│   ├── simulation/
│   │   ├── Simulator.js    # Motor de simulación (distribución exponencial)
│   │   ├── Statistics.js   # Cálculo de estadísticas
│   │   └── Advanced.js     # Análisis avanzado
│   └── server.js           # Servidor Express
├── Parcial.py              # Versión Python del simulador
├── package.json            # Configuración de npm
└── README.md              # Documentación
```

## Referencias Académicas

- Shannon, R. E. (1988). *Systems Simulation: The Art and Science*. Prentice-Hall.
- Averill, M. L. (1982). *Simulation Modeling and Analysis*. McGraw-Hill.
- Toro-Carvajal, J. J. (2013). La simulación como herramienta de optimización.
- Trejo-Tapia, G., & García-González, A. (2008). La simulación en la educación.
- Tarifa, E. E. (s.f.). *Teoría de Colas y Simulación de Eventos Discretos*.

## Marco Teórico

La simulación es una técnica fundamental que permite representar sistemas complejos sin necesidad de intervenir directamente en la realidad. Este proyecto implementa un simulador de colas que combina:

1. **Teoría de Colas**: Modelo M/M/c (llegadas Markovianas, servicio Markoviano, c servidores)
2. **Simulación de Eventos Discretos**: Los eventos (llegadas y fin de servicio) ocurren en instantes específicos
3. **Método de Monte Carlo**: Uso de números aleatorios para simular la variabilidad del sistema real

### Aplicaciones

- **Educación**: Herramienta didáctica para comprender teoría de colas
- **Industria**: Optimización de recursos y personal
- **Servicios**: Análisis de tiempos de espera y calidad de atención
- **Investigación**: Validación de modelos teóricos
