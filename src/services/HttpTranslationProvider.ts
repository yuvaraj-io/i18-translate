import axios, { type AxiosInstance } from 'axios';
import type { TranslationProvider } from './TranslationProvider';

interface TranslationResponse {
  translations: string[];
}

export class HttpTranslationProvider implements TranslationProvider {
  private readonly client: AxiosInstance;

  constructor(baseURL: string) {
    this.client = axios.create({ baseURL });
  }

  async translate(
    texts: string[],
    source: string,
    target: string,
    signal?: AbortSignal,
  ): Promise<string[]> {
    const response = await this.client.post<TranslationResponse>(
      '/translate',
      { texts, source, target },
      { signal },
    );

    return response.data.translations;
  }
}
