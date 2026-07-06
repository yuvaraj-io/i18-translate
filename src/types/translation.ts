export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

export interface UploadedJsonFile {
  name: string;
  size: number;
  rawText: string;
  data: JsonValue;
  indentation: number | '\t';
  hasTrailingNewline: boolean;
}

export interface TranslationProgress {
  translated: number;
  total: number;
}

export interface TranslationResult {
  data: JsonValue;
  translatedStrings: number;
  uniqueStrings: number;
}
