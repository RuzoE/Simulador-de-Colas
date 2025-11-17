import { ServiceDesk } from './ServiceDesk.js';
import { Queue } from '../queue/Queue.js';

/**
 * Clase que representa el hotel y gestiona sus escritorios
 */
export class Hotel {
  constructor(numDesks = 3) {
    this.desks = [];
    this.queue = new Queue();
    this.numDesks = numDesks;

    // Inicializar escritorios
    for (let i = 1; i <= numDesks; i++) {
      this.desks.push(new ServiceDesk(i));
    }
  }

  /**
   * Añade un cliente a la cola general
   */
  addCustomerToQueue(customer) {
    this.queue.enqueue(customer);
  }

  /**
   * Obtiene un escritorio disponible
   */
  getAvailableDesk() {
    return this.desks.find(desk => desk.isAvailable());
  }

  /**
   * Intenta atender al siguiente cliente
   */
  serveNextCustomer(currentTime) {
    const availableDesk = this.getAvailableDesk();

    if (availableDesk && !this.queue.isEmpty()) {
      const customer = this.queue.dequeue();
      availableDesk.assignCustomer(customer, currentTime);
      return {
        customer,
        desk: availableDesk
      };
    }

    return null;
  }

  /**
   * Obtiene el estado actual del hotel
   */
  getStatus() {
    return {
      numDesks: this.numDesks,
      queueLength: this.queue.getLength(),
      desks: this.desks.map(desk => ({
        id: desk.id,
        isBusy: desk.isBusy,
        customerId: desk.currentCustomer ? desk.currentCustomer.id : null
      }))
    };
  }

  /**
   * Obtiene los clientes en la cola
   */
  getQueuedCustomers() {
    return this.queue.getCustomers();
  }
}
