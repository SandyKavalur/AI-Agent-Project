import { Injectable } from '@nestjs/common';
import { AIService } from '../ai/ai.service';

export type MarketResult = {
  marketSize: string;
  targetAudience: string;
  competitors: string[];
  opportunity: string;
  risks: string[];
};

export type ProductResult = {
  features: string[];
  futureScope: string[];
};

export type ArchitectResult = {
  frontend: string;
  backend: string;
  database: string;
  infrastructure: string;
  architectureNotes: string;
};

@Injectable()
export class AgentsService {
  constructor(private ai: AIService) {}

  async runAgents(idea: string) {
    const market = await this.marketAgent(idea);
    const product = await this.productAgent(idea);
    const tech = await this.architectAgent(idea);

    return {
      idea,
      market,
      features: product.features,
      futureScope: product.futureScope,
      tech,
    };
  }

  async marketAgent(idea: string): Promise<MarketResult> {
    return this.ai.generateJSON<MarketResult>(`
      You are a startup market analyst.

      Analyze this idea:
      ${idea}

      Return JSON in this format:
      {
        "marketSize": "string",
        "targetAudience": "string",
        "competitors": ["string"],
        "opportunity": "string",
        "risks": ["string"]
      }
    `);
  }

  async productAgent(idea: string): Promise<ProductResult> {
    return this.ai.generateJSON<ProductResult>(`
      You are a product manager.

      For this idea:
      ${idea}

      Generate MVP features.

      Return JSON:
      {
        "features": ["string"],
        "futureScope": ["string"]
      }
    `);
  }

  async architectAgent(idea: string): Promise<ArchitectResult> {
    return this.ai.generateJSON<ArchitectResult>(`
      You are a senior system architect.

      For this startup idea:
      ${idea}

      Suggest a modern scalable tech architecture.

      Return JSON:
      {
        "frontend": "string",
        "backend": "string",
        "database": "string",
        "infrastructure": "string",
        "architectureNotes": "string"
      }
    `);
  }

  async chat(
    messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
  ) {
    return this.ai.chat(messages);
  }
}
