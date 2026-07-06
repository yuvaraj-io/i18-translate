import axios from 'axios';
import type { TranslationProvider } from './TranslationProvider';

type GoogleTranslateResponse = [
  Array<[translatedText: string, sourceText: string, ...unknown[]]>,
  ...unknown[],
];

export class GoogleTranslationProvider implements TranslationProvider {
  private readonly endpoint = 'https://translate.googleapis.com/translate_a/single';

  async translate(
    texts: string[],
    source: string,
    target: string,
    signal?: AbortSignal,
  ): Promise<string[]> {
    return Promise.all(texts.map((text) => this.translateOne(text, source, target, signal)));
  }

  private async translateOne(
    text: string,
    source: string,
    target: string,
    signal?: AbortSignal,
  ): Promise<string> {
    if (!text.trim()) {
      return text;
    }

    const response = await axios.get<GoogleTranslateResponse>(this.endpoint, {
      params: {
        client: 'gtx',
        sl: source === 'auto' ? 'auto' : source,
        tl: target,
        dt: 't',
        q: text,
      },
      signal,
    });

    const translated = response.data[0]?.map((segment) => segment[0]).join('');

    if (typeof translated !== 'string') {
      throw new Error('Google Translate returned an unexpected response.');
    }

    return translated;
  }
}
