import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ChurchFollowUpController } from './church-follow-up.controller';
import { FollowUpRepository } from './follow-up.repository';
import { FollowUpService } from './follow-up.service';

@Module({
  imports: [AuthModule],
  controllers: [ChurchFollowUpController],
  providers: [FollowUpRepository, FollowUpService],
  exports: [FollowUpService],
})
export class FollowUpModule {}
