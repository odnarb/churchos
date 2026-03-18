import { Injectable } from '@nestjs/common';
import { followUpQueue, followUpQueueByChurchId } from './follow-up.mock';
import type { FollowUpQueue } from './follow-up.types';

@Injectable()
export class FollowUpRepository {
  listQueue(): FollowUpQueue {
    return followUpQueue;
  }

  listQueueByChurchId(churchId: string): FollowUpQueue {
    return followUpQueueByChurchId[churchId] ?? followUpQueue;
  }
}
