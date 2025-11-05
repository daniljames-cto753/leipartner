import { Module } from '@nestjs/common';
import { EventEmitterModule as CoreEventEmitterModule } from '@nestjs/event-emitter';
@Module({
  imports: [
    CoreEventEmitterModule.forRoot({
      wildcard: true,
      delimiter: '.',
      newListener: false,
      removeListener: false,
      maxListeners: 10,
      verboseMemoryLeak: true,
      ignoreErrors: false,
    }),
  ],
})
export class EventEmitterModule {}
