export class Robot {
  constructor(name, health = 100, maxHealth = 100) {
    this.name = name;
    this.health = health;
    this.maxHealth = maxHealth;
  }

  takeDamage(damage) {
    this.health = Math.max(0, this.health - damage);
  }

  repair(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  move() {
    return `${this.name} рухається.`;
  }

  isAlive() {
    return this.health > 0;
  }
}