import { Language, Preset, Translation } from './types';

export const TRANSLATIONS: Record<Language, Translation> = {
  en: {
    title: 'AI PHONE WALLPAPER',
    subtitle: 'TRANSFORM YOUR REALITY',
    uploadTitle: 'Upload Source Image',
    uploadDesc: 'Drag & drop or click to upload (Max 50MB)',
    quickMode: 'Quick Style',
    customMode: 'Custom Prompt',
    presets: 'Select Style',
    enterPrompt: 'Describe your dream wallpaper...',
    generate: 'Generate Wallpaper',
    regenerate: 'Regenerate',
    download: 'Download 4K PNG',
    newUpload: 'Upload New Image',
    aspectRatio: 'Screen Ratio',
    style: 'Art Style',
    loading: 'INITIALIZING NEURAL LINK...',
    error: 'System Malfunction. Try again.',
    toggles: {
      centerFocus: 'Center Focus',
      autoCrop: 'Smart Crop',
      softBokeh: 'Blur BG',
    },
  },
  ar: {
    title: 'الرسام النمساوي',
    subtitle: 'حول واقعك إلى خيال',
    uploadTitle: 'رفع الصورة الأصلية',
    uploadDesc: 'اسحب وأفلت أو انقر للرفع (حد أقصى ٥٠ ميجابايت)',
    quickMode: 'نمط سريع',
    customMode: 'وصف مخصص',
    presets: 'اختر النمط',
    enterPrompt: 'اكتب وصف الخلفية التي تحلم بها...',
    generate: 'إنشاء الخلفية',
    regenerate: 'إعادة الإنشاء',
    download: 'تحميل بجودة عالية',
    newUpload: 'صورة جديدة',
    aspectRatio: 'أبعاد الشاشة',
    style: 'النمط الفني',
    loading: 'جاري المعالجة...',
    error: 'حدث خطأ في النظام. حاول مرة أخرى.',
    toggles: {
      centerFocus: 'تركيز مركزي',
      autoCrop: 'قص ذكي',
      softBokeh: 'تمويه الخلفية',
    },
  },
};

export const PRESETS: Preset[] = [
  {
    id: 'cyberpunk',
    name: { en: 'Cyberpunk', ar: 'سايبر بانك' },
    prompt: 'futuristic cyberpunk anime style, neon lights, high tech, rain sleek streets, glitch effect',
    color: 'from-pink-500 to-cyan-500',
  },
  {
    id: 'ghibli',
    name: { en: 'Studio Ghibli', ar: 'استوديو جيبلي' },
    prompt: 'studio ghibli style, lush green nature, fluffy clouds, whimsical, detailed watercolor texture, peaceful',
    color: 'from-green-400 to-blue-400',
  },
  {
    id: 'vaporwave',
    name: { en: 'Vaporwave', ar: 'فيبورويف' },
    prompt: 'vaporwave aesthetic, retro 80s, pastel gradients, greek statues, grid background, lo-fi',
    color: 'from-purple-400 to-pink-300',
  },
  {
    id: 'dark_fantasy',
    name: { en: 'Dark Fantasy', ar: 'خيال مظلم' },
    prompt: 'dark fantasy anime, gothic architecture, ominous atmosphere, detailed shadows, glowing runes, epic',
    color: 'from-gray-800 to-red-900',
  },
  {
    id: 'mecha',
    name: { en: 'Mecha', ar: 'ميكا (آليين)' },
    prompt: 'mecha anime style, giant robots, metallic surfaces, sparks, battle ready, intricate mechanical details',
    color: 'from-blue-700 to-gray-200',
  },
  {
    id: 'shigen',
    name: { en: 'Shigen', ar: 'شيجين' },
    prompt: 'shigen makoto style, hyper realistic anime background, vibrant blue skies, detailed lighting, emotional',
    color: 'from-blue-500 to-indigo-600',
  },
];
