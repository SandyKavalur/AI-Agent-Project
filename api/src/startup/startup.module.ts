import { Module } from '@nestjs/common';
import { StartupController } from './startup.controller';
import { StartupService } from './startup.service';
import { AgentsService } from './agents.service';
import { AIModule } from '../ai/ai.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [AIModule, PrismaModule],
  controllers: [StartupController],
  providers: [StartupService, AgentsService],
})
export class StartupModule {}
