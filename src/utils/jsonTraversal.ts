import type { JsonValue } from '../types/translation';

export interface ExtractedString {
  id: number;
  value: string;
}

export const extractStrings = (value: JsonValue): ExtractedString[] => {
  const strings: ExtractedString[] = [];
  let id = 0;

  const visit = (node: JsonValue): void => {
    if (typeof node === 'string') {
      strings.push({ id, value: node });
      id += 1;
      return;
    }

    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }

    if (node && typeof node === 'object') {
      Object.values(node).forEach(visit);
    }
  };

  visit(value);
  return strings;
};

export const mapStrings = (
  value: JsonValue,
  translateString: (value: string, id: number) => string,
): JsonValue => {
  let id = 0;

  const visit = (node: JsonValue): JsonValue => {
    if (typeof node === 'string') {
      const translated = translateString(node, id);
      id += 1;
      return translated;
    }

    if (Array.isArray(node)) {
      return node.map(visit);
    }

    if (node && typeof node === 'object') {
      return Object.fromEntries(Object.entries(node).map(([key, child]) => [key, visit(child)]));
    }

    return node;
  };

  return visit(value);
};

export const detectIndentation = (rawText: string): number | '\t' => {
  const match = rawText.match(/\n(\s+)"/);

  if (!match?.[1]) {
    return 2;
  }

  return match[1].includes('\t') ? '\t' : match[1].length;
};
