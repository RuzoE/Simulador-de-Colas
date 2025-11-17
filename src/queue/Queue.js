/**
 * Clase que gestiona la cola de clientes
 */
export class Queue {
  constructor() {
    this.customers = [];
  }

  /**
   * Añade un cliente a la cola
   */
  enqueue(customer) {
    this.customers.push(customer);
  }

  /**
   * Obtiene y elimina el primer cliente de la cola
   */
  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.customers.shift();
  }

  /**
   * Obtiene el primer cliente sin eliminarlo
   */
  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.customers[0];
  }

  /**
   * Verifica si la cola está vacía
   */
  isEmpty() {
    return this.customers.length === 0;
  }

  /**
   * Obtiene la longitud actual de la cola
   */
  getLength() {
    return this.customers.length;
  }

  /**
   * Obtiene todos los clientes en la cola
   */
  getCustomers() {
    return [...this.customers];
  }

  /**
   * Limpia la cola
   */
  clear() {
    this.customers = [];
  }
}
