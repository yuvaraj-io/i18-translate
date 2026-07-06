import type { TranslationProvider } from '../services/TranslationProvider';
import type { JsonValue, TranslationProgress, TranslationResult } from '../types/translation';
import { TranslationCache } from './cache';
import { extractStrings, mapStrings } from './jsonTraversal';
import { protectPlaceholders, restorePlaceholders } from './placeholderProtection';

interface TranslateJsonOptions {
  provider: TranslationProvider;
  data: JsonValue;
  source: string;
  target: string;
  batchSize?: number;
  signal?: AbortSignal;
  onProgress?: (progress: TranslationProgress) => void;
}

export const translateJsonValues = async ({
  provider,
  data,
  source,
  target,
  batchSize = 50,
  signal,
  onProgress,
}: TranslateJsonOptions): Promise<TranslationResult> => {
  const strings = extractStrings(data);
  const uniqueValues = [...new Set(strings.map((item) => item.value))];
  const cache = new TranslationCache();
  let translated = 0;

  onProgress?.({ translated, total: uniqueValues.length });

  for (let start = 0; start < uniqueValues.length; start += batchSize) {
    if (signal?.aborted) {
      throw new DOMException('Translation cancelled.', 'AbortError');
    }

    const batch = uniqueValues.slice(start, start + batchSize);
    const protectedBatch = batch.map(protectPlaceholders);
    const providerResults = await provider.translate(
      protectedBatch.map((item) => item.text),
      source,
      target,
      signal,
    );

    if (providerResults.length !== batch.length) {
      throw new Error('Translation provider returned an unexpected number of results.');
    }

    providerResults.forEach((result, index) => {
      cache.set(batch[index], restorePlaceholders({ ...protectedBatch[index], text: result }));
    });

    translated += batch.length;
    onProgress?.({ translated, total: uniqueValues.length });
  }

  return {
    data: mapStrings(data, (value) => cache.get(value) ?? value),
    translatedStrings: strings.length,
    uniqueStrings: uniqueValues.length,
  };
};
