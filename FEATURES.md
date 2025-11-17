# ✨ Características y Ejemplos

## Características Principales

### 1. **Simulación Realista de Colas**
- Simulación por eventos discretos
- Modelo FIFO (First In, First Out)
- Tiempos de inter-llegada exponenciales
- Tiempos de servicio variables

### 2. **Múltiples Escritorios**
- Soporte para 1 a 10 escritorios simultáneos
- Asignación dinámica de clientes
- Estado individual de cada escritorio
- Visualización en tiempo real

### 3. **Análisis Estadístico Completo**
- Tiempo promedio de espera
- Tiempo promedio de servicio
- Tiempo total promedio
- Máximos y mínimos
- Desviación estándar (Advanced)
- Percentiles (Advanced)

### 4. **Interfaz Web Interactiva**
- Panel de control intuitivo
- Visualización en tiempo real
- Estadísticas actualizadas dinámicamente
- Diseño responsive (mobile-friendly)

### 5. **API REST**
- Endpoints para iniciar, pausar, reiniciar
- Acceso a historial de eventos
- Exportación de datos
- Integración fácil con otros sistemas

## Escenarios de Uso

### Escenario 1: Oficina con Baja Demanda

```javascript
// Configuración
const simulator = new Simulator(1, 0.3); // 1 escritorio, 0.3 clientes/min
simulator.runUntil(480); // 8 horas

// Resultados esperados
// - Poca cola
// - Tiempo de espera bajo
// - Escritorio no saturado
```

### Escenario 2: Oficina en Hora Pico

```javascript
// Configuración
const simulator = new Simulator(3, 1.5); // 3 escritorios, 1.5 clientes/min
simulator.runUntil(240); // 4 horas

// Resultados esperados
// - Cola moderada
// - Escritorios muy ocupados
// - Tiempos de espera significativos
```

### Escenario 3: Oficina Optimizada

```javascript
// Configuración
const simulator = new Simulator(4, 1.2); // 4 escritorios, 1.2 clientes/min
simulator.runUntil(480); // 8 horas

// Resultados esperados
// - Balanceo óptimo
// - Cola mínima
// - Servicio eficiente
```

## Ejemplos de Uso de API

### Ejemplo 1: Iniciar Simulación Básica

```bash
curl -X POST http://localhost:3000/api/simulator/start \
  -H "Content-Type: application/json" \
  -d '{
    "numDesks": 3,
    "customerArrivalRate": 0.5,
    "simulationTime": 480
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Simulación iniciada",
  "status": {
    "currentTime": "480.00",
    "hotelStatus": {
      "numDesks": 3,
      "queueLength": 0,
      "desks": [
        {
          "id": 1,
          "isBusy": false,
          "customerId": null
        },
        {
          "id": 2,
          "isBusy": false,
          "customerId": null
        },
        {
          "id": 3,
          "isBusy": false,
          "customerId": null
        }
      ]
    },
    "statistics": {
      "totalCustomersServed": 245,
      "averageWaitingTime": "2.34",
      "averageServiceTime": "3.45",
      "averageTotalTime": "5.79",
      "maxWaitingTime": "12.56",
      "minWaitingTime": "0.00",
      "totalSimulationTime": "480.00"
    }
  }
}
```

### Ejemplo 2: Obtener Estado Actual

```bash
curl http://localhost:3000/api/simulator/status
```

### Ejemplo 3: Obtener Estadísticas

```bash
curl http://localhost:3000/api/simulator/statistics
```

**Respuesta:**
```json
{
  "totalCustomersServed": 245,
  "averageWaitingTime": "2.34",
  "averageServiceTime": "3.45",
  "averageTotalTime": "5.79",
  "maxWaitingTime": "12.56",
  "minWaitingTime": "0.00",
  "totalSimulationTime": "480.00"
}
```

## Casos de Uso Reales

### 1. **Optimización de Personal**
- Determinar el número óptimo de escritorios
- Reducir tiempos de espera
- Minimizar costos operativos

### 2. **Planificación de Horarios**
- Identificar horas pico
- Ajustar turnos de personal
- Mejorar cobertura

### 3. **Análisis de Capacidad**
- Evaluar límites de infraestructura
- Planificar expansiones
- Anticipar cuellos de botella

### 4. **Mejora de Servicio**
- Medir calidad del servicio
- Comparar mejoras
- Tomar decisiones basadas en datos

## Interpretación de Resultados

### Métrica: Tiempo Promedio de Espera

```
< 2 minutos  → ✅ Excelente
2-5 minutos  → ⚠️ Aceptable
5-10 minutos → ❌ Deficiente
> 10 minutos → 🔴 Crítico
```

### Métrica: Utilización de Escritorios

```
< 30%        → ⚠️ Subutilizado (costos altos)
30-70%       → ✅ Óptimo
70-85%       → ⚠️ Bien utilizado
> 85%        → 🔴 Sobrecargado (puede fallar)
```

### Métrica: Longitud de Cola

```
< 5 clientes  → ✅ Normal
5-10 clientes → ⚠️ Moderado
> 10 clientes → 🔴 Problema
```

## Mejoras Futuras

- [ ] Múltiples tipos de servicios
- [ ] Clientes con prioridades
- [ ] Servicio de ventanilla única vs múltiples servicios
- [ ] Abandono de clientes (impaciencia)
- [ ] Variabilidad por horario
- [ ] Exportación de reportes en PDF
- [ ] Gráficos y visualizaciones avanzadas
- [ ] Base de datos para histórico de simulaciones
- [ ] Predicción con Machine Learning
- [ ] Integración con sistemas de ticketing reales

## Validación y Verificación

### Tests Unitarios (Ejemplo)

```javascript
import { Queue } from '../src/queue/Queue.js';
import { Customer } from '../src/queue/Customer.js';

describe('Queue Tests', () => {
  let queue;

  beforeEach(() => {
    queue = new Queue();
  });

  test('enqueue agrega clientes correctamente', () => {
    const customer = new Customer(1, 0);
    queue.enqueue(customer);
    expect(queue.getLength()).toBe(1);
  });

  test('dequeue retorna el primer cliente', () => {
    const c1 = new Customer(1, 0);
    const c2 = new Customer(2, 1);
    queue.enqueue(c1);
    queue.enqueue(c2);
    expect(queue.dequeue()).toBe(c1);
  });

  test('isEmpty funciona correctamente', () => {
    expect(queue.isEmpty()).toBe(true);
    queue.enqueue(new Customer(1, 0));
    expect(queue.isEmpty()).toBe(false);
  });
});
```

## Referencias y Recursos

### Teoría de Colas
- Notación de Kendall (M/M/c)
- Distribuciones exponenciales
- Análisis de Little

### Herramientas Similares
- Arena (Rockwell Automation)
- SimPy (Python)
- AnyLogic
- Simio

### Documentación
- IEEE: Discrete Event Simulation
- Donald Knuth: Art of Computer Programming
- Jerry Banks: Discrete-Event System Simulation
