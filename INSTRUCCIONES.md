## 🚀 Instrucciones de Instalación y Ejecución

### Requisitos Previos
- Node.js (versión 14 o superior)
- Python 3.7+ (para versión de consola)
- npm (incluido con Node.js)

### Pasos de Instalación

#### 1. Navegar a la carpeta del proyecto
```powershell
cd "c:\Users\gomez\OneDrive\Escritorio\Simulacion PROYECTO\hotel-queue-simulator"
```

#### 2. Instalar las dependencias
```powershell
npm install
```

#### 3A. Ejecutar la versión WEB
```powershell
npm start
```

El servidor se iniciará en: `http://localhost:3000`

#### 3B. Ejecutar la versión PYTHON (Consola)
```powershell
python Parcial.py
```

Sigue las instrucciones en pantalla para ingresar los parámetros.

### Uso del Simulador (Versión Web)

1. **Configurar Parámetros**
   - Número de Escritorios: Cantidad de puntos de atención en recepción (1-10)
   - **Tasa de Llegada (λ)**: Clientes que llegan por minuto (0.1-5)
   - **Tiempo Mínimo de Servicio (a)**: Límite inferior en minutos (ej: 2)
   - **Tiempo Máximo de Servicio (b)**: Límite superior en minutos (ej: 5)
   - Tiempo de Simulación: Duración total de la simulación en minutos (10-1440)

2. **Iniciar Simulación**
   - Haz clic en el botón "Iniciar Simulación"
   - El simulador ejecutará automáticamente toda la simulación
   - Las fórmulas matemáticas se renderizarán con MathJax

3. **Interpretar Resultados**
   - **Fórmulas Matemáticas**: Distribución exponencial y uniforme explicadas
   - **Estado Actual**: Tiempo actual, clientes en cola y escritorios ocupados
   - **Estadísticas**: Métricas promedio, máximos/mínimos y utilización del servidor
   - **Tabla Detallada**: Todos los clientes con tiempos de llegada, servicio, espera, etc.
   - **Visualización de Escritorios**: Estado de cada punto de atención
   - **Cola de Espera**: Visualización de clientes esperando

4. **Reiniciar**
   - Haz clic en "Reiniciar" para comenzar una nueva simulación

### Uso del Simulador (Versión Python)

1. **Ejecutar el programa**
```powershell
python Parcial.py
```

2. **Ingresar parámetros**
   - Número de clientes a simular
   - Tasa de llegada (λ - lambda)
   - Tiempo mínimo de servicio (a)
   - Tiempo máximo de servicio (b)
   - ¿Mostrar cálculos paso a paso? (s/n)
   - ¿Usar semilla para reproducibilidad? (s/n)

3. **Observar resultados**
   - Fórmulas matemáticas explicadas
   - Cálculos paso a paso (si se seleccionó)
   - Tabla de resultados completa
   - Estadísticas finales
   - Opción de guardar en archivo .txt

### Estructura del Proyecto

```
hotel-queue-simulator/
├── public/
│   ├── index.html          # Página principal
│   ├── style.css           # Estilos
│   └── script.js           # Lógica del cliente
├── src/
│   ├── queue/
│   │   ├── Customer.js     # Clase de cliente
│   │   └── Queue.js        # Clase de cola
│   ├── hotel/
│   │   ├── ServiceDesk.js  # Clase de escritorio
│   │   └── Hotel.js        # Clase del hotel
│   ├── simulation/
│   │   ├── Simulator.js    # Motor de simulación
│   │   └── Statistics.js   # Cálculo de estadísticas
│   └── server.js           # Servidor Express
├── package.json            # Configuración de npm
└── README.md              # Documentación
```

### API REST

El simulador expone los siguientes endpoints:

- **POST /api/simulator/start** - Inicia una nueva simulación
- **GET /api/simulator/status** - Obtiene el estado actual
- **POST /api/simulator/step** - Ejecuta un paso de simulación
- **POST /api/simulator/reset** - Reinicia la simulación
- **GET /api/simulator/history** - Obtiene el historial de eventos
- **GET /api/simulator/statistics** - Obtiene estadísticas finales

### Parámetros de Simulación Recomendados

- **Oficina Pequeña**: 1-2 escritorios, 0.3 clientes/min
- **Oficina Mediana**: 2-3 escritorios, 0.5 clientes/min
- **Oficina Grande**: 3-5 escritorios, 0.8 clientes/min
- **Oficina Ocupada**: 4-6 escritorios, 1-1.5 clientes/min

### Solución de Problemas

**Error: "Cannot find module 'express'"**
- Ejecuta: `npm install`

**Puerto 3000 ya está en uso**
- Cambia el puerto en `src/server.js` línea: `const PORT = 3000;`

**El navegador no carga la página**
- Verifica que el servidor está ejecutándose: `npm start`
- Accede a: `http://localhost:3000`

### Contacto
Hotel Oasis de la Colina - Sistema de Simulación de Colas
