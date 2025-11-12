// tests/robots.test.js
import { describe, it, expect, beforeEach } from 'vitest';
import { Robot } from '../src/robots/Robot.js';
import { VacuumCleaner } from '../src/robots/VacuumCleaner.js';
import { CleanerRobot } from '../src/robots/CleanerRobot.js';
import { PickerRobot } from '../src/robots/PickerRobot.js';

describe('Ієрархія роботів', () => {
  let робот;

  // Перед кожним тестом — новий робот
  beforeEach(() => {
    робот = new Robot('БазовийБот');
  });

  describe('Базовий клас Robot', () => {

    it('має створювати робота з повним здоров’ям', () => {
      expect(робот.health).toBe(100);
      expect(робот.maxHealth).toBe(100);
    });

    it('має зменшувати здоров’я, але не нижче 0', () => {
      робот.takeDamage(30);
      expect(робот.health).toBe(70);

      робот.takeDamage(80);
      expect(робот.health).toBe(0); // не -10!
    });

    it('має відновлювати здоров’я, але не більше максимуму', () => {
      робот.takeDamage(50);
      робот.repair(30);
      expect(робот.health).toBe(80);

      робот.repair(50);
      expect(робот.health).toBe(100); // не 130!
    });

    it('має повертати правильний опис руху', () => {
      expect(робот.move()).toBe('БазовийБот рухається.');
    });
  });

  describe('Робот-пилосос (VacuumCleaner)', () => {
    let пилосос;

    beforeEach(() => {
      пилосос = new VacuumCleaner('Roomba-3000');
    });

    it('має пилососити підлогу', () => {
      expect(пилосос.clean()).toBe('Roomba-3000 пилососить підлогу.');
    });

    it('не має прибирати, якщо зламаний', () => {
      пилосос.takeDamage(100);
      expect(пилосос.clean()).toBe('Roomba-3000 зламаний, не може прибирати.');
    });

    it('має активувати турбо-режим', () => {
      expect(пилосос.specialAbility())
        .toBe('Roomba-3000 активує турбо-режим пилососу!');
    });
  });

  describe('Робот-прибиральник (CleanerRobot)', () => {
    let прибиральник;

    beforeEach(() => {
      прибиральник = new CleanerRobot('iRobot-CleanMaster');
    });

    it('має мити підлогу та витирати пил', () => {
      expect(прибиральник.clean())
        .toBe('iRobot-CleanMaster миє підлогу та витирає пил.');
    });

    it('має використовувати УФ-дезінфекцію', () => {
      expect(прибиральник.specialAbility())
        .toBe('iRobot-CleanMaster використовує дезінфекцію УФ-променями!');
    });
  });

  describe('Робот-вибірник (PickerRobot)', () => {
    let вибірник;

    beforeEach(() => {
      вибірник = new PickerRobot('TrashBot-500');
    });

    it('має збирати та сортувати сміття', () => {
      expect(вибірник.clean())
        .toBe('TrashBot-500 збирає сміття та сортує його.');
    });

    it('має активувати магнітний захват', () => {
      expect(вибірник.specialAbility())
        .toBe('TrashBot-500 активує магнітний захват для металу!');
    });
  });
});