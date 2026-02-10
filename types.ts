export type Language = 'en' | 'ar';

export interface Translation {
  title: string;
  subtitle: string;
  uploadTitle: string;
  uploadDesc: string;
  quickMode: string;
  customMode: string;
  presets: string;
  enterPrompt: string;
  generate: string;
  regenerate: string;
  download: string;
  newUpload: string;
  aspectRatio: string;
  style: string;
  loading: string;
  error: string;
  toggles: {
    centerFocus: string;
    autoCrop: string;
    softBokeh: string;
  };
}

export interface Preset {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  prompt: string;
  color: string;
}

export type AspectRatio = '9:16' | '3:4' | '1:1' | '4:3' | '16:9';

export interface GenerationConfig {
  prompt: string;
  aspectRatio: AspectRatio;
  centerFocus: boolean;
  autoCrop: boolean;
  softBokeh: boolean;
}
