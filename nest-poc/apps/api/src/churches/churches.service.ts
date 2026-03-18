import { Injectable } from '@nestjs/common';
import { ChurchesRepository } from './churches.repository';
import type { ChurchRecord } from './churches.types';

@Injectable()
export class ChurchesService {
  constructor(private readonly churchesRepository: ChurchesRepository) {}

  findById(churchId: string): ChurchRecord | undefined {
    return this.churchesRepository.findById(churchId);
  }

  findAll(): ChurchRecord[] {
    return this.churchesRepository.findAll();
  }
}
