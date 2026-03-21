import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { StartupService } from './startup.service';

@Controller('startup')
export class StartupController {
  constructor(private readonly startupService: StartupService) {}

  @Post('generate')
  async generate(
    @Body() body: { idea: string; userEmail: string },
  ): Promise<ReturnType<StartupService['generateStartup']>> {
    console.log('HIT API');
    return this.startupService.generateStartup(body.idea, body.userEmail);
  }

  @Post('generate/market')
  async generateMarket(
    @Body() body: { idea: string },
  ): Promise<ReturnType<StartupService['generateMarket']>> {
    console.log('HIT MARKET AGENT');
    return this.startupService.generateMarket(body.idea);
  }

  @Post('generate/product')
  async generateProduct(
    @Body() body: { idea: string },
  ): Promise<ReturnType<StartupService['generateProduct']>> {
    console.log('HIT PRODUCT AGENT');
    return this.startupService.generateProduct(body.idea);
  }

  @Post('generate/architect')
  async generateArchitect(
    @Body() body: { idea: string },
  ): Promise<ReturnType<StartupService['generateArchitect']>> {
    console.log('HIT ARCHITECT AGENT');
    return this.startupService.generateArchitect(body.idea);
  }

  @Post('save')
  async save(
    @Body()
    body: {
      idea: string;
      userEmail: string;
      market: unknown;
      features: unknown;
      futureScope: unknown;
      tech: unknown;
    },
  ) {
    const saved = await this.startupService.saveStartup(body);
    return { id: saved.id };
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.startupService.getStartup(id);
  }

  @Get()
  async getUserStartups(@Query('userEmail') userEmail: string) {
    if (!userEmail) {
      return [];
    }

    return this.startupService.getStartupsByUserEmail(userEmail);
  }

  @Post('chat')
  async chat(
    @Body()
    body: {
      messages: { role: 'system' | 'user' | 'assistant'; content: string }[];
    },
  ) {
    return this.startupService.chat(body.messages);
  }
}
