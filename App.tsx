import React, { useState, useRef, useEffect } from 'react';
import { generateWallpaper } from './services/geminiService';
import StarField from './components/StarField';
import LoadingAnimation from './components/LoadingAnimation';
import { TRANSLATIONS, PRESETS } from './constants';
import { Language, AspectRatio, GenerationConfig } from './types';
import { Download, RefreshCw, Upload, Image as ImageIcon, Zap, Edit3, Settings, Monitor, Smartphone, Crop, Aperture } from 'lucide-react';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'quick' | 'custom'>('quick');
  const [selectedPreset, setSelectedPreset] = useState<string>(PRESETS[0].id);
  const [customPrompt, setCustomPrompt] = useState('');
  const [config, setConfig] = useState<GenerationConfig>({
    prompt: '',
    aspectRatio: '9:16',
    centerFocus: true,
    autoCrop: false,
    softBokeh: false,
  });

  const t = TRANSLATIONS[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-detect direction based on language
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const fontClass = lang === 'ar' ? 'font-cairo' : 'font-orbitron';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      setGeneratedImage(null); // Reset generated image on new upload
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // remove data:image/png;base64, prefix
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleGenerate = async () => {
    if (!file) return;
    setLoading(true);
    setGeneratedImage(null);

    try {
      const base64Data = await fileToBase64(file);
      const mimeType = file.type;

      // Construct prompt based on mode and toggles
      let finalPrompt = '';
      if (mode === 'quick') {
        const preset = PRESETS.find(p => p.id === selectedPreset);
        finalPrompt = preset ? preset.prompt : '';
      } else {
        finalPrompt = customPrompt;
      }

      // Append toggle modifiers
      if (config.centerFocus) finalPrompt += ', centered composition, main subject in focus';
      if (config.softBokeh) finalPrompt += ', blurred background, bokeh effect, depth of field';
      if (config.autoCrop) finalPrompt += ', portrait crop';
      
      // Language specifics
      if (lang === 'ar' && mode === 'custom') {
         // Assuming model handles mixed language, but good to ensure style is enforced
         finalPrompt += ' , arabic aesthetic hints if applicable';
      }

      const result = await generateWallpaper(base64Data, mimeType, finalPrompt, config.aspectRatio);
      setGeneratedImage(result);
    } catch (error) {
      console.error(error);
      alert(t.error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `wallpaper-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div dir={dir} className={`min-h-screen bg-slate-950 text-white overflow-x-hidden ${fontClass}`}>
      <StarField />
      
      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center backdrop-blur-md bg-slate-900/40 border-b border-white/10">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-pink-500 rounded-lg transform rotate-3 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.6)]">
                <Smartphone className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-pink-500 uppercase drop-shadow-lg">
            {t.title}
            </h1>
        </div>
        
        <button
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          className="px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-all text-sm md:text-base font-bold flex items-center gap-2 font-sans"
        >
          <span>{lang === 'en' ? 'عربي' : 'English'}</span>
        </button>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8 md:py-12 grid lg:grid-cols-2 gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-8 animate-fade-in-left">
          
          {/* Upload Section */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl opacity-75 group-hover:opacity-100 transition duration-300 blur-sm"></div>
            <div className="relative bg-slate-900 rounded-2xl p-6 md:p-8 border border-white/10">
              {!previewUrl ? (
                <div 
                  className="border-2 border-dashed border-white/20 rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-cyan-400 hover:bg-slate-800/50 transition-all group/upload"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-12 h-12 text-gray-400 mb-4 group-hover/upload:text-cyan-400 group-hover/upload:scale-110 transition-all duration-300" />
                  <h3 className="text-xl font-bold mb-2">{t.uploadTitle}</h3>
                  <p className="text-gray-400 text-sm">{t.uploadDesc}</p>
                </div>
              ) : (
                <div className="relative h-64 rounded-xl overflow-hidden group/preview">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-contain bg-black/40" />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover/preview:opacity-100 transition-opacity">
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all"
                    >
                        <RefreshCw className="w-4 h-4" /> {t.newUpload}
                    </button>
                  </div>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="bg-slate-900/80 backdrop-blur-lg rounded-2xl p-6 md:p-8 border-l-4 border-cyan-500 shadow-2xl space-y-6">
            
            {/* Mode Switcher */}
            <div className="flex p-1 bg-slate-800 rounded-xl mb-6">
              <button
                onClick={() => setMode('quick')}
                className={`flex-1 py-3 rounded-lg text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${mode === 'quick' ? 'bg-gradient-to-r from-cyan-600 to-blue-600 shadow-lg text-white' : 'text-gray-400 hover:text-white'}`}
              >
                <Zap className="w-4 h-4" /> {t.quickMode}
              </button>
              <button
                onClick={() => setMode('custom')}
                className={`flex-1 py-3 rounded-lg text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${mode === 'custom' ? 'bg-gradient-to-r from-pink-600 to-purple-600 shadow-lg text-white' : 'text-gray-400 hover:text-white'}`}
              >
                <Edit3 className="w-4 h-4" /> {t.customMode}
              </button>
            </div>

            {/* Quick Mode Presets */}
            {mode === 'quick' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setSelectedPreset(preset.id)}
                    className={`relative overflow-hidden rounded-xl p-4 text-left transition-all duration-300 border ${selectedPreset === preset.id ? 'border-cyan-400 scale-105 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'border-white/5 hover:border-white/20 bg-slate-800/40'}`}
                  >
                    <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${preset.color} blur-xl opacity-20 rounded-full -mr-4 -mt-4 pointer-events-none`}></div>
                    <span className="relative z-10 font-bold text-sm md:text-base">{lang === 'ar' ? preset.name.ar : preset.name.en}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Custom Mode Input */}
            {mode === 'custom' && (
              <div>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder={t.enterPrompt}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none h-32 resize-none transition-all placeholder:text-gray-600"
                />
              </div>
            )}

            {/* Aspect Ratio & Settings */}
            <div className="pt-4 border-t border-white/5 space-y-4">
               <div className="flex items-center justify-between">
                   <h4 className="flex items-center gap-2 text-gray-300 font-bold text-sm uppercase"><Monitor className="w-4 h-4" /> {t.aspectRatio}</h4>
                   <div className="flex gap-2">
                       {(['9:16', '16:9', '1:1', '3:4'] as AspectRatio[]).map((ratio) => (
                           <button
                             key={ratio}
                             onClick={() => setConfig({...config, aspectRatio: ratio})}
                             className={`px-3 py-1 rounded text-xs font-bold transition-all ${config.aspectRatio === ratio ? 'bg-cyan-500 text-black' : 'bg-slate-800 text-gray-400 hover:bg-slate-700'}`}
                           >
                               {ratio}
                           </button>
                       ))}
                   </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button 
                    onClick={() => setConfig({...config, centerFocus: !config.centerFocus})}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border transition-all ${config.centerFocus ? 'border-pink-500 bg-pink-500/10 text-pink-400' : 'border-white/10 text-gray-500 hover:border-white/30'}`}
                  >
                     <Settings className="w-3 h-3" /> {t.toggles.centerFocus}
                  </button>
                  <button 
                    onClick={() => setConfig({...config, autoCrop: !config.autoCrop})}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border transition-all ${config.autoCrop ? 'border-pink-500 bg-pink-500/10 text-pink-400' : 'border-white/10 text-gray-500 hover:border-white/30'}`}
                  >
                     <Crop className="w-3 h-3" /> {t.toggles.autoCrop}
                  </button>
                  <button 
                    onClick={() => setConfig({...config, softBokeh: !config.softBokeh})}
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border transition-all ${config.softBokeh ? 'border-pink-500 bg-pink-500/10 text-pink-400' : 'border-white/10 text-gray-500 hover:border-white/30'}`}
                  >
                     <Aperture className="w-3 h-3" /> {t.toggles.softBokeh}
                  </button>
               </div>
            </div>

            {/* Generate Button */}
            <button
                onClick={handleGenerate}
                disabled={!file || loading}
                className={`w-full py-4 rounded-xl font-black text-lg uppercase tracking-widest shadow-lg transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                    bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]
                `}
            >
                {loading ? '...' : t.generate}
            </button>
          </div>

        </div>

        {/* Right Column: Result */}
        <div className="relative animate-fade-in-right">
             <div className="sticky top-24 min-h-[600px] flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-purple-500/10 rounded-3xl blur-3xl -z-10"></div>
                
                {loading ? (
                    <LoadingAnimation text={t.loading} />
                ) : generatedImage ? (
                    <div className="relative group w-full max-w-md mx-auto">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800/50">
                            <img src={generatedImage} alt="Generated Wallpaper" className="w-full h-auto object-cover" />
                            {/* Overlay Controls */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <div className="flex gap-4">
                                    <button 
                                        onClick={handleDownload}
                                        className="flex-1 bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-cyan-50 transition-colors"
                                    >
                                        <Download className="w-5 h-5" /> {t.download}
                                    </button>
                                    <button 
                                        onClick={handleGenerate}
                                        className="w-14 bg-slate-800/80 backdrop-blur text-white rounded-xl flex items-center justify-center hover:bg-slate-700 transition-colors"
                                    >
                                        <RefreshCw className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                         {/* Decorative Glow */}
                        <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500 to-pink-500 rounded-[2rem] -z-10 blur-xl opacity-40 animate-pulse"></div>
                    </div>
                ) : (
                    <div className="text-center p-12 border border-white/5 rounded-3xl bg-slate-900/30 backdrop-blur-sm w-full max-w-md">
                        <ImageIcon className="w-20 h-20 text-white/10 mx-auto mb-6" />
                        <h3 className="text-2xl font-bold text-white/30 uppercase tracking-widest">
                            {t.subtitle}
                        </h3>
                    </div>
                )}
             </div>
        </div>

      </main>
      
      {/* Footer decorative element */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-50"></div>
    </div>
  );
};

export default App;
