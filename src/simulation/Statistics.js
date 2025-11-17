/**
 * Clase para calcular estadísticas de la simulación
 */
export class Statistics {
  constructor() {
    this.completedCustomers = [];
    this.totalSimulationTime = 0;
  }

  /**
   * Añade un cliente completado
   */
  addCompletedCustomer(customer) {
    this.completedCustomers.push(customer);
  }

  /**
   * Calcula el tiempo promedio de espera
   */
  getAverageWaitingTime() {
    if (this.completedCustomers.length === 0) return 0;
    const total = this.completedCustomers.reduce((sum, c) => sum + c.getWaitingTime(), 0);
    return total / this.completedCustomers.length;
  }

  /**
   * Calcula el tiempo promedio de servicio
   */
  getAverageServiceTime() {
    if (this.completedCustomers.length === 0) return 0;
    const total = this.completedCustomers.reduce((sum, c) => sum + c.getServiceTime(), 0);
    return total / this.completedCustomers.length;
  }

  /**
   * Calcula el tiempo promedio total (espera + servicio)
   */
  getAverageTotalTime() {
    if (this.completedCustomers.length === 0) return 0;
    const total = this.completedCustomers.reduce((sum, c) => sum + c.getTotalTime(), 0);
    return total / this.completedCustomers.length;
  }

  /**
   * Obtiene el tiempo máximo de espera
   */
  getMaxWaitingTime() {
    if (this.completedCustomers.length === 0) return 0;
    return Math.max(...this.completedCustomers.map(c => c.getWaitingTime()));
  }

  /**
   * Obtiene el tiempo mínimo de espera
   */
  getMinWaitingTime() {
    if (this.completedCustomers.length === 0) return 0;
    return Math.min(...this.completedCustomers.map(c => c.getWaitingTime()));
  }

  /**
   * Obtiene todas las estadísticas
   */
  getSummary() {
    return {
      totalCustomersServed: this.completedCustomers.length,
      averageWaitingTime: this.getAverageWaitingTime().toFixed(2),
      averageServiceTime: this.getAverageServiceTime().toFixed(2),
      averageTotalTime: this.getAverageTotalTime().toFixed(2),
      maxWaitingTime: this.getMaxWaitingTime().toFixed(2),
      minWaitingTime: this.getMinWaitingTime().toFixed(2),
      totalSimulationTime: this.totalSimulationTime.toFixed(2)
    };
  }

  /**
   * Limpia las estadísticas
   */
  clear() {
    this.completedCustomers = [];
    this.totalSimulationTime = 0;
  }
}
