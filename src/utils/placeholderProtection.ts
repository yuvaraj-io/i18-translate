export interface ProtectedText {
  text: string;
  tokens: Map<string, string>;
}

const placeholderPatterns = [
  /<\d+>[\s\S]*?<\/\d+>/g,
  /<\/?[\w:-]+(?:\s+[^<>]*?)?\/?>/g,
  /\{\{[^{}]+\}\}/g,
  /\$\{[^{}]+\}/g,
  /\{[a-zA-Z_][\w.-]*\}/g,
  /\{\d+\}/g,
  /%[sdif]/g,
  /\\[nt]/g,
];

export const protectPlaceholders = (value: string): ProtectedText => {
  const tokens = new Map<string, string>();
  let text = value;
  let index = 0;

  for (const pattern of placeholderPatterns) {
    text = text.replace(pattern, (match) => {
      const token = `__I18N_PROTECTED_${index}__`;
      tokens.set(token, match);
      index += 1;
      return token;
    });
  }

  return { text, tokens };
};

export const restorePlaceholders = ({ text, tokens }: ProtectedText): string => {
  let restored = text;

  for (const [token, original] of tokens) {
    restored = restored.replaceAll(token, original);
  }

  return restored;
};
