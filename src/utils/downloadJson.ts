import { saveAs } from 'file-saver';
import type { JsonValue } from '../types/translation';

export const stringifyJson = (
  data: JsonValue,
  indentation: number | '\t' = 2,
  hasTrailingNewline = true,
): string => `${JSON.stringify(data, null, indentation)}${hasTrailingNewline ? '\n' : ''}`;

export const downloadJson = (data: JsonValue, filename: string, indentation: number | '\t'): void => {
  const blob = new Blob([stringifyJson(data, indentation)], {
    type: 'application/json;charset=utf-8',
  });

  saveAs(blob, filename);
};
