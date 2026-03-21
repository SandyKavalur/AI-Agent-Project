import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AgentsService } from './agents.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StartupService {
  constructor(
    private agents: AgentsService,
    private prisma: PrismaService,
  ) {}

  async generateStartup(idea: string, userEmail?: string) {
    const result = await this.agents.runAgents(idea);

    if (!userEmail) {
      throw new Error('userEmail is required to persist startup data.');
    }

    const user = await this.findOrCreateUserByEmail(userEmail);

    const saved = await this.prisma.startup.create({
      data: {
        idea,
        market: result.market as Prisma.InputJsonValue,
        features: result.features as Prisma.InputJsonValue,
        futureScope: result.futureScope as Prisma.InputJsonValue,
        tech: result.tech as Prisma.InputJsonValue,
        user: { connect: { id: user.id } },
      },
    });

    return { id: saved.id, ...result };
  }

  async saveStartup(payload: {
    idea: string;
    userEmail: string;
    market: unknown;
    features: unknown;
    futureScope: unknown;
    tech: unknown;
  }) {
    const user = await this.findOrCreateUserByEmail(payload.userEmail);

    const saved = await this.prisma.startup.create({
      data: {
        idea: payload.idea,
        market: payload.market as Prisma.InputJsonValue,
        features: payload.features as Prisma.InputJsonValue,
        futureScope: payload.futureScope as Prisma.InputJsonValue,
        tech: payload.tech as Prisma.InputJsonValue,
        user: { connect: { id: user.id } },
      },
    });

    return saved;
  }

  async getStartup(id: string) {
    return this.prisma.startup.findUnique({ where: { id } });
  }

  private async findOrCreateUserByEmail(userEmail: string) {
    let user = await this.prisma.user.findUnique({
      where: { email: userEmail },
    });
    if (!user) {
      user = await this.prisma.user.create({ data: { email: userEmail } });
    }
    return user;
  }

  async getStartupsByUserEmail(userEmail: string) {
    return this.prisma.startup.findMany({
      where: { user: { email: userEmail } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async generateMarket(
    idea: string,
  ): Promise<import('./agents.service').MarketResult> {
    return this.agents.marketAgent(idea);
  }

  async generateProduct(
    idea: string,
  ): Promise<import('./agents.service').ProductResult> {
    return this.agents.productAgent(idea);
  }

  async generateArchitect(
    idea: string,
  ): Promise<import('./agents.service').ArchitectResult> {
    return this.agents.architectAgent(idea);
  }

  async chat(
    messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
  ) {
    return this.agents.chat(messages);
  }
}
