/**
 * Configuración avanzada y extensiones del simulador
 */

/**
 * Distribuciones de tiempo
 */
export class TimeDistributions {
  /**
   * Distribución Exponencial (para tiempo entre llegadas)
   * @param {number} lambda - Tasa de llegada (clientes por minuto)
   * @returns {number} Tiempo hasta próximo evento en minutos
   */
  static exponential(lambda = 0.5) {
    return -Math.log(Math.random()) / lambda;
  }

  /**
   * Distribución Normal (para tiempo de servicio)
   * @param {number} mean - Media en minutos
   * @param {number} stdDev - Desviación estándar
   * @returns {number} Tiempo de servicio en minutos
   */
  static normal(mean = 3.5, stdDev = 1) {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return z * stdDev + mean;
  }

  /**
   * Distribución Uniforme
   * @param {number} min - Valor mínimo
   * @param {number} max - Valor máximo
   * @returns {number} Valor aleatorio
   */
  static uniform(min = 2, max = 5) {
    return Math.random() * (max - min) + min;
  }

  /**
   * Distribución Triangular
   * @param {number} min - Valor mínimo
   * @param {number} mode - Moda
   * @param {number} max - Valor máximo
   * @returns {number} Valor aleatorio
   */
  static triangular(min = 1, mode = 3, max = 6) {
    const f = (mode - min) / (max - min);
    const u = Math.random();
    
    if (u < f) {
      return min + Math.sqrt(u * (max - min) * (mode - min));
    } else {
      return max - Math.sqrt((1 - u) * (max - min) * (max - mode));
    }
  }
}

/**
 * Analizador de resultados avanzado
 */
export class AdvancedAnalytics {
  constructor(statistics) {
    this.statistics = statistics;
  }

  /**
   * Calcula desviación estándar del tiempo de espera
   */
  getWaitingTimeStdDev() {
    const customers = this.statistics.completedCustomers;
    if (customers.length === 0) return 0;

    const avg = this.statistics.getAverageWaitingTime();
    const variance = customers.reduce((sum, c) => {
      return sum + Math.pow(c.getWaitingTime() - avg, 2);
    }, 0) / customers.length;

    return Math.sqrt(variance);
  }

  /**
   * Calcula percentiles del tiempo de espera
   */
  getWaitingTimePercentiles() {
    const customers = this.statistics.completedCustomers
      .map(c => c.getWaitingTime())
      .sort((a, b) => a - b);

    if (customers.length === 0) {
      return { p50: 0, p75: 0, p90: 0, p95: 0, p99: 0 };
    }

    return {
      p50: this.percentile(customers, 50),
      p75: this.percentile(customers, 75),
      p90: this.percentile(customers, 90),
      p95: this.percentile(customers, 95),
      p99: this.percentile(customers, 99)
    };
  }

  /**
   * Calcula un percentil específico
   */
  percentile(sortedArray, p) {
    const index = (p / 100) * (sortedArray.length - 1);
    const lower = Math.floor(index);
    const upper = Math.ceil(index);
    const weight = index % 1;

    if (lower === upper) {
      return sortedArray[lower];
    }

    return sortedArray[lower] * (1 - weight) + sortedArray[upper] * weight;
  }

  /**
   * Calcula la utilización de los escritorios
   */
  getDeskUtilization(totalTime, numDesks) {
    const customers = this.statistics.completedCustomers;
    const totalServiceTime = customers.reduce((sum, c) => sum + c.getServiceTime(), 0);
    return (totalServiceTime / (totalTime * numDesks)) * 100;
  }

  /**
   * Obtiene resumen ejecutivo
   */
  getExecutiveSummary() {
    return {
      customers: this.statistics.completedCustomers.length,
      avgWait: this.statistics.getAverageWaitingTime().toFixed(2),
      waitStdDev: this.getWaitingTimeStdDev().toFixed(2),
      percentiles: this.getWaitingTimePercentiles(),
      maxWait: this.statistics.getMaxWaitingTime().toFixed(2),
      avgService: this.statistics.getAverageServiceTime().toFixed(2)
    };
  }
}

/**
 * Generador de reportes
 */
export class ReportGenerator {
  /**
   * Genera reporte en texto
   */
  static generateTextReport(simulator) {
    const stats = simulator.statistics.getSummary();
    const analytics = new AdvancedAnalytics(simulator.statistics);
    const summary = analytics.getExecutiveSummary();
    const percentiles = summary.percentiles;

    let report = `
=====================================
REPORTE DE SIMULACIÓN
Hotel Oasis de la Colina
=====================================

DATOS GENERALES:
- Tiempo Total de Simulación: ${stats.totalSimulationTime} minutos
- Total de Clientes Atendidos: ${stats.totalCustomersServed}
- Número de Escritorios: ${simulator.hotel.numDesks}

ESTADÍSTICAS DE TIEMPO DE ESPERA:
- Promedio: ${stats.averageWaitingTime} minutos
- Máximo: ${stats.maxWaitingTime} minutos
- Mínimo: ${stats.minWaitingTime} minutos
- Desv. Estándar: ${summary.waitStdDev} minutos

PERCENTILES DE TIEMPO DE ESPERA:
- P50 (Mediana): ${percentiles.p50.toFixed(2)} minutos
- P75: ${percentiles.p75.toFixed(2)} minutos
- P90: ${percentiles.p90.toFixed(2)} minutos
- P95: ${percentiles.p95.toFixed(2)} minutos
- P99: ${percentiles.p99.toFixed(2)} minutos

ESTADÍSTICAS DE SERVICIO:
- Tiempo Promedio de Servicio: ${stats.averageServiceTime} minutos
- Tiempo Promedio Total (Espera + Servicio): ${stats.averageTotalTime} minutos

ANÁLISIS:
- El 50% de los clientes esperó menos de ${percentiles.p50.toFixed(2)} minutos
- El 90% de los clientes esperó menos de ${percentiles.p90.toFixed(2)} minutos
- El 95% de los clientes esperó menos de ${percentiles.p95.toFixed(2)} minutos

=====================================
    `;

    return report;
  }

  /**
   * Genera reporte en CSV
   */
  static generateCSVReport(simulator) {
    const customers = simulator.statistics.completedCustomers;
    
    let csv = 'ID,TiempoLlegada,TiempoEspera,TiempoServicio,TiempoTotal,Escritorio\n';

    customers.forEach(customer => {
      csv += `${customer.id},${customer.arrivalTime.toFixed(2)},${customer.getWaitingTime().toFixed(2)},${customer.getServiceTime().toFixed(2)},${customer.getTotalTime().toFixed(2)},${customer.deskId}\n`;
    });

    return csv;
  }

  /**
   * Genera reporte en JSON
   */
  static generateJSONReport(simulator) {
    const customers = simulator.statistics.completedCustomers.map(c => ({
      id: c.id,
      arrivalTime: parseFloat(c.arrivalTime.toFixed(2)),
      waitingTime: parseFloat(c.getWaitingTime().toFixed(2)),
      serviceTime: parseFloat(c.getServiceTime().toFixed(2)),
      totalTime: parseFloat(c.getTotalTime().toFixed(2)),
      deskId: c.deskId
    }));

    return {
      metadata: {
        simulationTime: parseFloat(simulator.currentTime.toFixed(2)),
        totalCustomers: customers.length,
        numDesks: simulator.hotel.numDesks
      },
      statistics: simulator.statistics.getSummary(),
      customers: customers
    };
  }
}
