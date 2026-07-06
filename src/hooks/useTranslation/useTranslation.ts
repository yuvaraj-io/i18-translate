import { useMemo, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { GoogleTranslationProvider } from '../../services/GoogleTranslationProvider';
import type { TranslationProvider } from '../../services/TranslationProvider';
import type { JsonValue, TranslationProgress, TranslationResult } from '../../types/translation';
import { translateJsonValues } from '../../utils/batchTranslator';

interface TranslateRequest {
  data: JsonValue;
  source: string;
  target: string;
  onProgress: (progress: TranslationProgress) => void;
}

export const useTranslation = (provider?: TranslationProvider) => {
  const activeProvider = useMemo(() => provider ?? new GoogleTranslationProvider(), [provider]);
  const abortControllerRef = useRef<AbortController | null>(null);

  const mutation = useMutation<TranslationResult, Error, TranslateRequest>({
    mutationFn: async ({ data, source, target, onProgress }) => {
      abortControllerRef.current = new AbortController();

      return translateJsonValues({
        provider: activeProvider,
        data,
        source,
        target,
        signal: abortControllerRef.current.signal,
        onProgress,
      });
    },
    onSettled: () => {
      abortControllerRef.current = null;
    },
  });

  return {
    ...mutation,
    cancel: () => abortControllerRef.current?.abort(),
  };
};
