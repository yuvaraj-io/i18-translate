import type { TranslationProvider } from './TranslationProvider';

const sampleTranslations: Record<string, Record<string, string>> = {
  fr: {
    Hello: 'Bonjour',
    Cancel: 'Annuler',
    Save: 'Enregistrer',
    Delete: 'Supprimer',
    Home: 'Accueil',
    Welcome: 'Bienvenue',
    January: 'Janvier',
    February: 'Février',
  },
  es: {
    Hello: 'Hola',
    Cancel: 'Cancelar',
    Save: 'Guardar',
    Delete: 'Eliminar',
    Home: 'Inicio',
    Welcome: 'Bienvenido',
    January: 'Enero',
    February: 'Febrero',
  },
  de: {
    Hello: 'Hallo',
    Cancel: 'Abbrechen',
    Save: 'Speichern',
    Delete: 'Loeschen',
    Home: 'Startseite',
    Welcome: 'Willkommen',
    January: 'Januar',
    February: 'Februar',
  },
  hi: {
    Hello: 'Namaste',
    Cancel: 'Radd karein',
    Save: 'Sahejen',
    Delete: 'Mitaen',
    Home: 'Ghar',
    Welcome: 'Swagat hai',
  },
  ta: {
    Hello: 'Vanakkam',
    Cancel: 'Raththu',
    Save: 'Saemi',
    Delete: 'Neekku',
    Home: 'Mugappu',
    Welcome: 'Varaverpu',
  },
};

const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Translation cancelled.', 'AbortError'));
      return;
    }

    const timeout = window.setTimeout(resolve, ms);
    signal?.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timeout);
        reject(new DOMException('Translation cancelled.', 'AbortError'));
      },
      { once: true },
    );
  });

export class MockTranslationProvider implements TranslationProvider {
  async translate(
    texts: string[],
    _source: string,
    target: string,
    signal?: AbortSignal,
  ): Promise<string[]> {
    await sleep(Math.min(900, 180 + texts.length * 25), signal);
    const dictionary = sampleTranslations[target] ?? {};

    return texts.map((text) => dictionary[text] ?? `[${target}] ${text}`);
  }
}
