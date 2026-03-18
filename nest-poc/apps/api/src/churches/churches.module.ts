import { Module } from '@nestjs/common';
import { ChurchesRepository } from './churches.repository';
import { ChurchesService } from './churches.service';

@Module({
  providers: [ChurchesRepository, ChurchesService],
  exports: [ChurchesService],
})
export class ChurchesModule {}
