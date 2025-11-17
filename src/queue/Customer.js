/**
 * Clase que representa un cliente en la cola
 */
export class Customer {
  constructor(id, arrivalTime) {
    this.id = id;
    this.arrivalTime = arrivalTime;
    this.serviceStartTime = null;
    this.serviceEndTime = null;
    this.serviceDuration = 0;
    this.deskId = null;
  }

  getWaitingTime() {
    if (this.serviceStartTime === null) {
      return 0;
    }
    return this.serviceStartTime - this.arrivalTime;
  }

  getServiceTime() {
    return this.serviceDuration;
  }

  getTotalTime() {
    if (this.serviceEndTime === null) {
      return 0;
    }
    return this.serviceEndTime - this.arrivalTime;
  }

  startService(time, deskId) {
    this.serviceStartTime = time;
    this.deskId = deskId;
  }

  endService(time) {
    this.serviceEndTime = time;
    if (this.serviceStartTime !== null) {
      this.serviceDuration = time - this.serviceStartTime;
    }
  }
}
