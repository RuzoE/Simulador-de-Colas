import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { Simulator } from './simulation/Simulator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());

// Crear instancia global del simulador
let simulator = new Simulator(3, 0.5);

// Rutas API

/**
 * Inicia la simulación
 */
app.post('/api/simulator/start', (req, res) => {
  const { 
    numDesks = 3, 
    customerArrivalRate = 0.5, 
    simulationTime = 480,
    serviceMin = 2,
    serviceMax = 5
  } = req.body;

  simulator = new Simulator(numDesks, customerArrivalRate, serviceMin, serviceMax);
  simulator.runUntil(simulationTime);

  res.json({
    success: true,
    message: 'Simulación iniciada',
    status: simulator.getStatus()
  });
});

/**
 * Obtiene el estado actual de la simulación
 */
app.get('/api/simulator/status', (req, res) => {
  res.json(simulator.getStatus());
});

/**
 * Obtiene un paso de la simulación
 */
app.post('/api/simulator/step', (req, res) => {
  const result = simulator.step();

  if (result) {
    res.json({
      success: true,
      status: simulator.getStatus()
    });
  } else {
    res.json({
      success: false,
      message: 'Simulación completada'
    });
  }
});

/**
 * Reinicia la simulación
 */
app.post('/api/simulator/reset', (req, res) => {
  simulator.initialize();

  res.json({
    success: true,
    message: 'Simulación reiniciada',
    status: simulator.getStatus()
  });
});

/**
 * Obtiene el historial completo
 */
app.get('/api/simulator/history', (req, res) => {
  res.json({
    history: simulator.getHistory(),
    currentStatus: simulator.getStatus()
  });
});

/**
 * Obtiene las estadísticas finales
 */
app.get('/api/simulator/statistics', (req, res) => {
  res.json(simulator.statistics.getSummary());
});

/**
 * Obtiene los datos detallados de todos los clientes
 */
app.get('/api/simulator/clients', (req, res) => {
  const clients = simulator.statistics.completedCustomers.map(c => ({
    id: c.id,
    arrivalTime: parseFloat(c.arrivalTime.toFixed(2)),
    serviceStartTime: parseFloat(c.serviceStartTime.toFixed(2)),
    serviceDuration: parseFloat(c.serviceDuration.toFixed(2)),
    serviceEndTime: parseFloat(c.serviceEndTime.toFixed(2)),
    waitingTime: parseFloat(c.getWaitingTime().toFixed(2)),
    totalTime: parseFloat(c.getTotalTime().toFixed(2)),
    deskId: c.deskId
  }));

  res.json({
    clients: clients,
    totalClients: clients.length
  });
});

// Servir la página principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Error en el servidor',
    message: err.message
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
  console.log('Presiona Ctrl+C para detener el servidor');
});
