import { describe, expect, it, beforeEach } from 'vitest';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(() => {
    appController = new AppController(new AppService());
  });

  describe('health', () => {
    it('should return API health information', () => {
      const result = appController.getHealth();

      expect(result).toMatchObject({
        status: 'ok',
        service: 'proximity-wifi-api',
        version: '0.1.0',
      });

      expect(result.timestamp).toBeDefined();
      expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
    });
  });
});
