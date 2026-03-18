import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

type DataStoreMode = 'memory' | 'firestore';

@Injectable()
export class AppService {
  constructor(private readonly config: ConfigService) {}

  getRootStatus() {
    return {
      name: 'churchos-nest-poc-api',
      environment: this.config.get<string>('NODE_ENV', 'development'),
      mode: this.getDataStoreMode(),
      firestoreEmulatorHost: this.config.get<string>('FIRESTORE_EMULATOR_HOST', ''),
      timestamp: new Date().toISOString(),
    };
  }

  getHealth() {
    return {
      ok: true,
      mode: this.getDataStoreMode(),
      timestamp: new Date().toISOString(),
    };
  }

  private getDataStoreMode(): DataStoreMode {
    const configuredMode = this.config.get<string>('POC_DATA_MODE', 'memory');

    return configuredMode === 'firestore' ? 'firestore' : 'memory';
  }
}
