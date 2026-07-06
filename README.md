# React i18n Translation Studio

A frontend-only React 19 app for translating JSON i18n string values while preserving JSON structure, keys, arrays, objects, non-string values, HTML tags, interpolation placeholders, and ICU-style syntax.

## Run locally

```bash
npm install
npm run dev
```

The app uses `GoogleTranslationProvider` by default through the Google Translate web endpoint. The UI still depends only on the `TranslationProvider` interface, so Google Cloud Translation, DeepL, Azure Translator, OpenAI, LibreTranslate, or a backend API can be plugged in without changing the screen flow.
# i18-translate
# i18-translate
