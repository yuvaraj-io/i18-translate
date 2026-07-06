export interface TranslationProvider {
  translate(texts: string[], source: string, target: string, signal?: AbortSignal): Promise<string[]>;
}
