import { Robot } from './Robot.js';

export class VacuumCleaner extends Robot {
  constructor(name) {
    super(name, 80, 80); // менш міцний
  }

  clean() {
    if (!this.isAlive()) return `${this.name} зламаний, не може прибирати.`;
    return `${this.name} пилососить підлогу.`;
  }

  specialAbility() {
    return `${this.name} активує турбо-режим пилососу!`;
  }
}