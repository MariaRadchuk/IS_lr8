import { Robot } from './Robot.js';

export class PickerRobot extends Robot {
  constructor(name) {
    super(name, 90, 90);
  }

  clean() {
    if (!this.isAlive()) return `${this.name} не може збирати сміття.`;
    return `${this.name} збирає сміття та сортує його.`;
  }

  specialAbility() {
    return `${this.name} активує магнітний захват для металу!`;
  }
}