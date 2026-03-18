import { Injectable } from '@nestjs/common';
import { FollowUpRepository } from './follow-up.repository';
import type { FollowUpQueue } from './follow-up.types';

@Injectable()
export class FollowUpService {
  constructor(private readonly followUpRepository: FollowUpRepository) {}

  listQueue(): FollowUpQueue {
    return this.followUpRepository.listQueue();
  }

  listQueueByChurch(churchId: string): FollowUpQueue {
    return this.followUpRepository.listQueueByChurchId(churchId);
  }
}
