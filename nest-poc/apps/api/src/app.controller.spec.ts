import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app/app.controller';
import { AppService } from './app/app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ isGlobal: true })],
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root status', () => {
    it('should expose an API status payload', () => {
      const status = appController.getRootStatus();

      expect(status.name).toBe('churchos-nest-poc-api');
      expect(['memory', 'firestore']).toContain(status.mode);
      expect(typeof status.timestamp).toBe('string');
    });
  });
});
