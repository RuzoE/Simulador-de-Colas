import { Customer } from '../queue/Customer.js';
import { Hotel } from '../hotel/Hotel.js';
import { Statistics } from './Statistics.js';

/**
 * Clase principal del simulador
 */
export class Simulator {
  constructor(numDesks = 3, customerArrivalRate = 0.5, serviceMin = 2, serviceMax = 5) {
    this.hotel = new Hotel(numDesks);
    this.statistics = new Statistics();
    this.customerArrivalRate = customerArrivalRate; // Clientes por minuto (lambda)
    this.serviceMin = serviceMin; // Tiempo mínimo de servicio (a)
    this.serviceMax = serviceMax; // Tiempo máximo de servicio (b)
    this.currentTime = 0;
    this.nextCustomerId = 0;
    this.isRunning = false;
    this.events = [];
    this.history = [];
  }

  /**
   * Inicializa la simulación
   */
  initialize() {
    this.currentTime = 0;
    this.nextCustomerId = 0;
    this.isRunning = false;
    this.events = [];
    this.history = [];
    this.statistics.clear();
    this.hotel.queue.clear();

    // Generar primer evento de llegada
    this.scheduleArrival();
  }

  /**
   * Programa la llegada del siguiente cliente
   */
  scheduleArrival() {
    const interArrivalTime = this.getRandomInterArrivalTime();
    const arrivalTime = this.currentTime + interArrivalTime;
    this.events.push({
      type: 'arrival',
      time: arrivalTime,
      customerId: this.nextCustomerId
    });
    this.nextCustomerId++;
  }

  /**
   * Obtiene tiempo entre llegadas (distribución exponencial)
   * Fórmula: T = -λ * ln(U)
   * donde λ es la tasa de llegada y U es un número aleatorio uniforme [0,1]
   */
  getRandomInterArrivalTime() {
    const u = Math.random();
    const lambda = this.customerArrivalRate;
    return -(1 / lambda) * Math.log(u);
  }

  /**
   * Ejecuta un paso de la simulación
   */
  step() {
    if (this.events.length === 0) {
      this.isRunning = false;
      return false;
    }

    // Obtener el próximo evento
    this.events.sort((a, b) => a.time - b.time);
    const event = this.events.shift();
    this.currentTime = event.time;

    if (event.type === 'arrival') {
      this.handleArrival(event.customerId);
      this.scheduleArrival();
    } else if (event.type === 'service_end') {
      this.handleServiceEnd(event.deskId);
    }

    this.history.push({
      time: this.currentTime,
      event: event.type,
      queueLength: this.hotel.queue.getLength(),
      status: this.hotel.getStatus()
    });

    return true;
  }

  /**
   * Maneja la llegada de un cliente
   */
  handleArrival(customerId) {
    const customer = new Customer(customerId, this.currentTime);
    this.hotel.addCustomerToQueue(customer);

    // Intentar servir al cliente inmediatamente
    this.tryServeNext();
  }

  /**
   * Intenta servir al siguiente cliente
   */
  tryServeNext() {
    const result = this.hotel.serveNextCustomer(this.currentTime);

    if (result) {
      const serviceTime = result.desk.getRandomServiceTime(this.serviceMin, this.serviceMax);
      const endTime = this.currentTime + serviceTime;

      this.events.push({
        type: 'service_end',
        time: endTime,
        deskId: result.desk.id,
        customerId: result.customer.id
      });
    }
  }

  /**
   * Maneja el fin del servicio
   */
  handleServiceEnd(deskId) {
    const desk = this.hotel.desks.find(d => d.id === deskId);

    if (desk) {
      const customer = desk.finishService(this.currentTime);
      if (customer) {
        this.statistics.addCompletedCustomer(customer);
      }

      // Intentar servir al siguiente cliente
      this.tryServeNext();
    }
  }

  /**
   * Ejecuta la simulación completa hasta un tiempo especificado
   */
  runUntil(endTime) {
    this.initialize();
    this.isRunning = true;

    while (this.isRunning && this.events.length > 0) {
      const nextEvent = this.events[0];
      if (nextEvent.time > endTime) {
        break;
      }
      this.step();
    }

    this.statistics.totalSimulationTime = this.currentTime;
  }

  /**
   * Obtiene el estado actual de la simulación
   */
  getStatus() {
    return {
      currentTime: this.currentTime.toFixed(2),
      hotelStatus: this.hotel.getStatus(),
      statistics: this.statistics.getSummary(),
      serverUtilization: this.getServerUtilization().toFixed(2)
    };
  }

  /**
   * Calcula la utilización del servidor
   */
  getServerUtilization() {
    if (this.currentTime === 0) return 0;
    const totalServiceTime = this.statistics.completedCustomers.reduce((sum, c) => sum + c.getServiceTime(), 0);
    return (totalServiceTime / (this.currentTime * this.hotel.numDesks)) * 100;
  }

  /**
   * Obtiene el historial de eventos
   */
  getHistory() {
    return this.history;
  }
}
