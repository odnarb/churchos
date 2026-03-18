import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from '../auth/auth.module';
import { ChurchesModule } from '../churches/churches.module';
import { DashboardModule } from '../dashboard/dashboard.module';
import { EventsModule } from '../events/events.module';
import { FollowUpModule } from '../follow-up/follow-up.module';
import { MembershipsModule } from '../memberships/memberships.module';
import { TeamsModule } from '../teams/teams.module';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ChurchesModule,
    MembershipsModule,
    UsersModule,
    AuthModule,
    EventsModule,
    DashboardModule,
    FollowUpModule,
    TeamsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
