/**
 * Clase que representa un escritorio de servicio
 */
export class ServiceDesk {
  constructor(id) {
    this.id = id;
    this.isBusy = false;
    this.currentCustomer = null;
    this.freeTime = 0;
    this.totalCustomersServed = 0;
  }

  /**
   * Verifica si el escritorio está disponible
   */
  isAvailable() {
    return !this.isBusy;
  }

  /**
   * Asigna un cliente al escritorio
   */
  assignCustomer(customer, currentTime) {
    this.isBusy = true;
    this.currentCustomer = customer;
    customer.startService(currentTime, this.id);
  }

  /**
   * Libera el escritorio después de servir al cliente
   */
  finishService(currentTime) {
    if (this.currentCustomer) {
      this.currentCustomer.endService(currentTime);
      this.totalCustomersServed++;
      const customer = this.currentCustomer;
      this.currentCustomer = null;
      this.isBusy = false;
      this.freeTime = currentTime;
      return customer;
    }
    return null;
  }

  /**
   * Obtiene el tiempo de servicio aleatorio con distribución uniforme
   * Fórmula: S = a + (b - a) * U
   * donde a es el límite inferior, b es el límite superior y U es un número aleatorio uniforme [0,1]
   */
  getRandomServiceTime(a = 2, b = 5) {
    const u = Math.random();
    return a + (b - a) * u;
  }
}
