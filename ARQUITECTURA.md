# 🏗️ Arquitectura del Proyecto

## Diagrama General

```
┌─────────────────────────────────────────────────────────┐
│                  NAVEGADOR WEB                          │
│          (Frontend - HTML/CSS/JavaScript)               │
│  ┌─────────────────────────────────────────────────┐   │
│  │ Interface de Usuario                            │   │
│  │ - Panel de Control                              │   │
│  │ - Visualización de Escritorios                  │   │
│  │ - Estadísticas en Tiempo Real                   │   │
│  │ - Cola de Espera Visualizada                    │   │
│  └──────────────────┬──────────────────────────────┘   │
└─────────────────────┼──────────────────────────────────┘
                      │
                      │ HTTP Requests (JSON)
                      │
┌─────────────────────▼──────────────────────────────────┐
│               SERVIDOR (Node.js + Express)             │
│                    (Backend)                           │
│  ┌─────────────────────────────────────────────────┐   │
│  │ API REST Endpoints                              │   │
│  │ ├─ POST /api/simulator/start                    │   │
│  │ ├─ GET /api/simulator/status                    │   │
│  │ ├─ POST /api/simulator/step                     │   │
│  │ ├─ POST /api/simulator/reset                    │   │
│  │ ├─ GET /api/simulator/history                   │   │
│  │ └─ GET /api/simulator/statistics                │   │
│  └──────────────────┬──────────────────────────────┘   │
│                     │                                   │
│  ┌──────────────────▼──────────────────────────────┐   │
│  │   MOTOR DE SIMULACIÓN (Simulator.js)            │   │
│  │  ┌────────────────────────────────────────────┐ │   │
│  │  │ Gestor de Eventos                          │ │   │
│  │  │ - Llegadas de Clientes                     │ │   │
│  │  │ - Fin de Servicio                          │ │   │
│  │  │ - Transiciones de Estado                   │ │   │
│  │  └────────────────────────────────────────────┘ │   │
│  │                                                  │   │
│  │  ┌────────────────────────────────────────────┐ │   │
│  │  │ Lógica del Hotel                           │ │   │
│  │  │ - Gestión de Escritorios                   │ │   │
│  │  │ - Cola de Espera                           │ │   │
│  │  │ - Asignación de Clientes                   │ │   │
│  │  └────────────────────────────────────────────┘ │   │
│  │                                                  │   │
│  │  ┌────────────────────────────────────────────┐ │   │
│  │  │ Cálculo de Estadísticas                    │ │   │
│  │  │ - Tiempos Promedio                         │ │   │
│  │  │ - Máximos y Mínimos                        │ │   │
│  │  │ - Percentiles y Desv. Estándar             │ │   │
│  │  └────────────────────────────────────────────┘ │   │
│  └───────────────────────────────────────────────────┘   │
│                                                          │
│  ┌───────────────────────────────────────────────────┐   │
│  │ MODELOS DE DATOS                                 │   │
│  │ ├─ Customer.js (Clientes)                        │   │
│  │ ├─ Queue.js (Cola FIFO)                          │   │
│  │ ├─ ServiceDesk.js (Escritorios)                  │   │
│  │ ├─ Hotel.js (Gestión General)                    │   │
│  │ ├─ Statistics.js (Análisis)                      │   │
│  │ └─ Advanced.js (Análisis Avanzado)               │   │
│  └───────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

## Flujo de Datos

```
1. USUARIO CONFIGURA PARÁMETROS
   │
   └─> Número de Escritorios
   └─> Tasa de Llegada
   └─> Tiempo de Simulación

2. FRONTEND ENVÍA REQUEST
   │
   └─> POST /api/simulator/start

3. BACKEND INICIA SIMULACIÓN
   │
   └─> Crear instancia de Simulator
   └─> Generar primer evento de llegada

4. PROCESAMIENTO DE EVENTOS
   │
   ├─> Evento de LLEGADA
   │   ├─ Crear cliente
   │   ├─ Añadir a cola
   │   ├─ Intentar asignar a escritorio
   │   └─ Programar próxima llegada
   │
   └─> Evento de FIN DE SERVICIO
       ├─ Terminar servicio del cliente
       ├─ Guardar estadísticas
       ├─ Liberar escritorio
       └─ Asignar siguiente cliente

5. CÁLCULO DE ESTADÍSTICAS
   │
   └─> Tiempos de espera
   └─> Tiempos de servicio
   └─> Utilización de recursos

6. RESPUESTA AL CLIENTE
   │
   └─> JSON con estado actual
   └─> Frontend actualiza visualización
```

## Jerarquía de Clases

```
┌─────────────────────────────────────┐
│         Simulator                   │ (Motor principal)
├─────────────────────────────────────┤
│ - currentTime                       │
│ - hotel: Hotel                      │
│ - statistics: Statistics            │
│ - events: Array<Event>              │
├─────────────────────────────────────┤
│ + initialize()                      │
│ + step()                            │
│ + runUntil(endTime)                 │
│ + getStatus()                       │
└─────────────────────────────────────┘
          │
          ├─────────────┬─────────────┐
          │             │             │
    ┌─────▼──────┐ ┌───▼──────┐ ┌──▼─────────┐
    │Hotel       │ │Statistics│ │Advanced     │
    ├─────────────┤ ├──────────┤ ├─────────────┤
    │- desks     │ │- completed│ │- Percentiles│
    │- queue     │ │  Customers│ │- Deviation  │
    └──┬──────┬──┘ └──────────┘ │- Analytics  │
       │      │                  └─────────────┘
   ┌───▼──┐ ┌─▼──────┐
   │Queue │ │Service │
   │      │ │Desk[1] │
   │      │ │Desk[2] │
   │      │ │Desk[3] │
   └──────┘ └────────┘
       │
   ┌───▼────────┐
   │Customer[1] │
   │Customer[2] │
   │Customer[3] │
   └────────────┘
```

## Componentes Frontend

```
┌──────────────────────────────────────┐
│        index.html                    │
│   (Estructura HTML)                  │
│                                      │
│ ┌─────────────────────────────────┐  │
│ │ Header                          │  │
│ │ - Título                        │  │
│ │ - Descripción                   │  │
│ └─────────────────────────────────┘  │
│                                      │
│ ┌─────────────────────────────────┐  │
│ │ Control Panel                   │  │
│ │ - Inputs de configuración       │  │
│ │ - Botones de acción             │  │
│ └─────────────────────────────────┘  │
│                                      │
│ ┌─────────────────────────────────┐  │
│ │ Status Panel                    │  │
│ │ - Indicadores de estado         │  │
│ └─────────────────────────────────┘  │
│                                      │
│ ┌─────────────────────────────────┐  │
│ │ Desks Visualization             │  │
│ │ - Estado de cada escritorio     │  │
│ └─────────────────────────────────┘  │
│                                      │
│ ┌─────────────────────────────────┐  │
│ │ Statistics Display              │  │
│ │ - Métricas en tiempo real       │  │
│ └─────────────────────────────────┘  │
│                                      │
│ ┌─────────────────────────────────┐  │
│ │ Queue Visualization             │  │
│ │ - Clientes esperando            │  │
│ └─────────────────────────────────┘  │
└──────────────────────────────────────┘
         └─> style.css (Estilos)
         └─> script.js (Lógica)
```

## Comunicación Cliente-Servidor

```
Cliente (Frontend)              Servidor (Backend)
    │                                  │
    │ POST /api/simulator/start        │
    ├─────────────────────────────────>│
    │ { numDesks, arrivalRate,         │
    │   simulationTime }               │
    │                                  │ Crear Simulator
    │                                  │ Ejecutar simulación
    │ Response: Status                 │
    │<─────────────────────────────────┤
    │ { currentTime, hotelStatus,      │
    │   statistics }                   │
    │                                  │
    │ Actualizar UI                    │
    │
    │ GET /api/simulator/status        │
    ├─────────────────────────────────>│
    │ Response: Status                 │
    │<─────────────────────────────────┤
    │
    │ POST /api/simulator/reset        │
    ├─────────────────────────────────>│
    │ Response: { success }            │
    │<─────────────────────────────────┤
```
