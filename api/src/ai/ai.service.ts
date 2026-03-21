import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class AIService {
  private openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1', // ✅ IMPORTANT
    apiKey: process.env.OPENROUTER_API_KEY, // ✅ CHANGE ENV NAME
    defaultHeaders: {
      'HTTP-Referer': 'http://localhost:3000', // optional but recommended
      'X-Title': 'AI Startup Builder', // optional
    },
  });

  async generate(prompt: string) {
    const MODEL = process.env.LLM_MODEL || 'openai/gpt-3.5-turbo';
    const response = await this.openai.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
    });

    return response.choices[0]?.message?.content || '';
  }

  async chat(
    messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
  ) {
    const MODEL = process.env.LLM_MODEL || 'openai/gpt-3.5-turbo';
    const response = await this.openai.chat.completions.create({
      model: MODEL,
      messages,
    });

    return response.choices[0]?.message?.content || '';
  }

  async generateJSON<T = unknown>(prompt: string): Promise<T> {
    const MODEL = process.env.LLM_MODEL || 'openai/gpt-3.5-turbo';
    const response = await this.openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'Return ONLY valid JSON. No explanation, no extra text.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const text = response.choices[0]?.message?.content || '{}';

    try {
      return JSON.parse(text) as T;
    } catch {
      console.error('Invalid JSON:', text);

      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          return JSON.parse(match[0]) as T;
        } catch {
          // fallback to empty value
        }
      }

      return {} as T;
    }
  }
}
