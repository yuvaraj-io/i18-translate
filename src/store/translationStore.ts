import { create } from 'zustand';
import type { JsonValue, TranslationProgress, UploadedJsonFile } from '../types/translation';

interface TranslationState {
  uploadedFile: UploadedJsonFile | null;
  translatedData: JsonValue | null;
  progress: TranslationProgress;
  setUploadedFile: (file: UploadedJsonFile | null) => void;
  setTranslatedData: (data: JsonValue | null) => void;
  setProgress: (progress: TranslationProgress) => void;
  reset: () => void;
}

export const useTranslationStore = create<TranslationState>((set) => ({
  uploadedFile: null,
  translatedData: null,
  progress: { translated: 0, total: 0 },
  setUploadedFile: (uploadedFile) =>
    set({ uploadedFile, translatedData: null, progress: { translated: 0, total: 0 } }),
  setTranslatedData: (translatedData) => set({ translatedData }),
  setProgress: (progress) => set({ progress }),
  reset: () =>
    set({
      uploadedFile: null,
      translatedData: null,
      progress: { translated: 0, total: 0 },
    }),
}));
