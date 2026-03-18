import { Injectable } from '@nestjs/common';
import { demoChurches } from './churches.mock';
import type { ChurchRecord } from './churches.types';

@Injectable()
export class ChurchesRepository {
  findById(churchId: string): ChurchRecord | undefined {
    return demoChurches.find((church) => church.id === churchId);
  }

  findAll(): ChurchRecord[] {
    return demoChurches;
  }
}
