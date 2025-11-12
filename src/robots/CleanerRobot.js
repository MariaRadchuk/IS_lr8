import { Robot } from './Robot.js';

export class CleanerRobot extends Robot {
  constructor(name) {
    super(name, 120, 120); // витриваліший
  }

  clean() {
    if (!this.isAlive()) return `${this.name} не працює.`;
    return `${this.name} миє підлогу та витирає пил.`;
  }

  specialAbility() {
    return `${this.name} використовує дезінфекцію УФ-променями!`;
  }
}