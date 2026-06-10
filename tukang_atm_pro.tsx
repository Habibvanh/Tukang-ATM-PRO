import React, { useState, useRef } from 'react';

const CopyIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>;
const UploadCloudIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/></svg>;
const YoutubeIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>;
const LinkIconSVG = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>;
const LoaderIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>;
const PlaySquareIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="m9 8 6 4-6 4Z"/></svg>;
const SparklesIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>;
const CopyTextIcon = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>;

const AppLogo = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer Glow Filter */}
    <filter id="luxury-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
    
    <defs>
      <linearGradient id="gold-main" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="35%" stopColor="#D97706" />
        <stop offset="70%" stopColor="#B45309" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
      <linearGradient id="gold-light" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="50%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
      <linearGradient id="bg-dark" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#050505" />
      </linearGradient>
      <radialGradient id="center-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FDE047" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Center Ambient Glow */}
    <circle cx="24" cy="24" r="20" fill="url(#center-glow)" />

    {/* Base Shield / Hexagon */}
    <path d="M24 2L44 14V34L24 46L4 34V14L24 2Z" fill="url(#bg-dark)" stroke="url(#gold-main)" strokeWidth="1.5" />
    
    {/* Inner Facets */}
    <path d="M24 8L38 16V32L24 40L10 32V16L24 8Z" fill="none" stroke="url(#gold-light)" strokeWidth="0.75" strokeOpacity="0.6"/>
    <path d="M24 2L24 8 M44 14L38 16 M44 34L38 32 M24 46L24 40 M4 34L10 32 M4 14L10 16" stroke="url(#gold-main)" strokeWidth="0.75" strokeOpacity="0.4"/>
    
    {/* Center Crown / "A" Motif */}
    <path d="M24 14L34 30H28L24 22L20 30H14L24 14Z" fill="url(#gold-main)" filter="url(#luxury-glow)"/>
    <path d="M20 34H28L24 40L20 34Z" fill="url(#gold-light)" />
    
    {/* Sparkles & Accents */}
    <circle cx="24" cy="14" r="1.5" fill="#FFFFFF" className="animate-pulse" />
    <circle cx="34" cy="18" r="1" fill="#FDE047" className="animate-ping" style={{animationDuration: '3s'}} />
    <circle cx="14" cy="18" r="1" fill="#FEF08A" className="animate-ping" style={{animationDuration: '2s', animationDelay: '1s'}} />
  </svg>
);

const apiKey = "";

export default function App() {
  const [activeTab, setActiveTab] = useState('youtube');
  const [url, setUrl] = useState('https://www.youtube.com/watch?v=r7dXyDyR_c');
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [metadata, setMetadata] = useState(null);
  const [generatedData, setGeneratedData] = useState(null);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  
  const [filePreview, setFilePreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError('');
    setGeneratedData(null);
    setMetadata(null);
    setFilePreview(null);
  };

  const copyToClipboard = (text, id) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Gagal menyalin', err);
    }
    document.body.removeChild(textArea);
  };

  const getBase64ImageFromUrl = async (imageUrl) => {
    try {
      const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(imageUrl)}`;
      const response = await fetch(proxyUrl, { headers: { 'Accept': 'image/jpeg, image/png, image/webp' }});
      if (!response.ok) return null;
      const blob = await response.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result.split(',')[1]);
        };
        reader.readAsDataURL(blob);
      });
    } catch (err) {
      return null;
    }
  };

  const processWithGemini = async (promptText, base64Data) => {
    const parts = [{ text: promptText }];
    if (base64Data) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Data
        }
      });
    }

    const delays = [1000, 2000, 4000, 8000, 16000];
    let resultText = "";
    
    for (let i = 0; i < 5; i++) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: parts }],
            generationConfig: { responseMimeType: "application/json" }
          })
        });
        
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const resJson = await response.json();
        resultText = resJson.candidates?.[0]?.content?.parts?.[0]?.text;
        break; 
      } catch (err) {
        if (i === 4) throw err; 
        await new Promise(r => setTimeout(r, delays[i]));
      }
    }

    if (resultText) {
      setGeneratedData(JSON.parse(resultText));
    }
  };

  const generateAIStrategy = async (metadataObj) => {
    setIsGenerating(true);
    try {
      let base64Image = null;
      if (metadataObj.thumbnail_url) {
        base64Image = await getBase64ImageFromUrl(metadataObj.thumbnail_url);
      }

      const promptText = `Sebagai pakar "Reverse Engineering Visual" tingkat Dewa. Misi Anda adalah mendeskripsikan ulang gambar thumbnail video "${metadataObj.title}" oleh "${metadataObj.author_name}" agar bisa ditiru 100% (identik secara fotorealistik) oleh AI Image Generator.
      
      ${base64Image ? "SANGAT PENTING: Anda sedang MELIHAT gambar aslinya. JANGAN MENGARANG CERITA. Lakukan observasi absolut dan harfiah (Subjek secara spesifik, usia, ras, detail lipatan pakaian, elemen background yang akurat, arah pencahayaan, tone warna dominan). Wajib tambahkan keyword kamera realisme tinggi: 'raw photo, 8k uhd, dslr, masterpiece, highly detailed'." : "Bayangkan gaya visual berdasarkan judul dengan fotorealisme tingkat tinggi."}
      
      Berikan JSON dengan struktur berikut:
      {
        "visualPrompt": "Prompt visual super harfiah & detail (comma-separated). [Subjek sangat spesifik], [Aksi], [Lingkungan absolut], [Pencahayaan], [Gaya Fotorealistik/Lensa].",
        "negativePrompt": "Negative prompt kuat untuk mencegah cacat (text, watermark, ugly, bad anatomy, extra limbs, poorly drawn, blurry).",
        "thumbnailPrompt": "Prompt visual seperti di atas namun dengan elemen kontras tinggi, hyper-sharp, dan warna clickbait.",
        "instrumentalPrompt": "Prompt AI Music untuk instrumen BGM yang sesuai dengan nuansa (100% akurat).",
        "seoTitle": "Judul clickbait SEO (maks 60 kar)",
        "seoDescription": "Deskripsi ringkas",
        "tags": "tag1, tag2",
        "hashtags": "#hash1 #hash2",
        "uploadTime": "Jam upload rekomendasi",
        "targetCountry": "Negara target"
      }`;

      await processWithGemini(promptText, base64Image);
    } catch (err) {
      setError('Gagal memproses strategi AI.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Mohon unggah file gambar yang valid (JPG/PNG/WEBP).');
      return;
    }

    setError('');
    setIsGenerating(true);
    setGeneratedData(null);
    setMetadata(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result;
      setFilePreview(base64String); 
      
      const base64Data = base64String.split(',')[1];
      const promptText = `Anda adalah pakar "Reverse Engineering Visual" tingkat Dewa. Saya mengunggah sebuah gambar. Deskripsikan ulang gambar ini agar bisa ditiru 100% (identik fotorealistik) oleh AI Image Generator. 
      
      SANGAT PENTING: Lakukan observasi absolut dan harfiah. JANGAN MENGARANG CERITA. Deskripsikan persis apa yang Anda lihat (Subjek spesifik, usia, pose, detail pakaian, elemen background, pencahayaan, dan tone warna). Tambahkan parameter realisme: 'raw photo, 8k uhd, highly detailed, masterpiece'.
      
      Berikan JSON dengan struktur berikut:
      {
        "visualPrompt": "Prompt visual super harfiah & detail (comma-separated). [Subjek spesifik], [Pose/Aksi], [Lingkungan absolut], [Pencahayaan], [Gaya Kamera].",
        "negativePrompt": "Negative prompt ekstensif (text, watermark, ugly, bad anatomy, poorly drawn, extra limbs, jpeg artifacts).",
        "thumbnailPrompt": "Prompt visual dengan kontras warna tinggi dan ketajaman fokus untuk thumbnail.",
        "instrumentalPrompt": "Prompt AI Music untuk instrumen BGM yang nuansanya 100% cocok dengan gambar.",
        "seoTitle": "Ide judul clickbait SEO berdasarkan gambar (maks 60 kar)",
        "seoDescription": "Deskripsi ringkas berdasarkan gambar",
        "tags": "tag1, tag2",
        "hashtags": "#hash1 #hash2",
        "uploadTime": "Jam upload rekomendasi",
        "targetCountry": "Negara target"
      }`;

      try {
        await processWithGemini(promptText, base64Data);
      } catch (err) {
        setError('Gagal memproses gambar yang diunggah.');
      } finally {
        setIsGenerating(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFetch = async () => {
    if (!url) return;
    setIsLoading(true);
    setIsGenerating(false);
    setError('');
    setMetadata(null);
    setGeneratedData(null);

    try {
      const response = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(url)}`);
      const data = await response.json();

      if (data.error) {
        setError('Gagal mengambil metadata. Pastikan URL YouTube valid.');
        setIsLoading(false);
      } else {
        setMetadata(data);
        setIsLoading(false); 
        await generateAIStrategy(data); 
      }
    } catch (err) {
      setError('Terjadi kesalahan jaringan.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-yellow-500/30 relative overflow-hidden">
      
      {/* Ultra Luxury Background Elements */}
      {/* 1. Subtle Tech Grid Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(234,179,8,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(234,179,8,0.02)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_100%_100%_at_50%_0%,#000_40%,transparent_100%)] pointer-events-none z-0"></div>
      
      {/* 2. Massive Ambient Glows (Slow Pulse) */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-gradient-to-br from-yellow-500/10 via-amber-600/5 to-transparent rounded-full blur-[100px] animate-[pulse_7s_ease-in-out_infinite] pointer-events-none mix-blend-screen z-0"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-gradient-to-tl from-yellow-700/10 via-red-900/5 to-transparent rounded-full blur-[120px] animate-[pulse_9s_ease-in-out_infinite] pointer-events-none mix-blend-screen z-0" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[40vw] h-[40vw] bg-yellow-400/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen z-0"></div>
      
      {/* 3. Stardust Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-overlay z-0"></div>

      <header className="flex items-center justify-between px-4 py-3 border-b border-yellow-500/10 bg-[#0a0a0a]/60 backdrop-blur-md relative z-10">
        <div className="flex items-center gap-3 text-white font-semibold text-lg tracking-wide">
          <AppLogo className="w-9 h-9 drop-shadow-[0_0_15px_rgba(234,179,8,0.3)]" />
          <span>Tukang <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-amber-600 font-extrabold">ATM PRO</span></span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-12 flex flex-col items-center relative z-10">
        
        <div className="text-center mb-10 flex flex-col items-center">
          <div className="relative mb-6 group">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/30 to-amber-600/30 blur-2xl rounded-full group-hover:blur-3xl transition-all duration-700"></div>
            <AppLogo className="w-28 h-28 relative z-10 drop-shadow-2xl transform transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-1" />
          </div>
          
          <h1 className="text-5xl font-black mb-4 tracking-tight drop-shadow-lg flex flex-wrap justify-center gap-3">
            <span className="text-white">Tukang</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-yellow-200 via-yellow-500 to-amber-700">ATM PRO</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base mb-6 font-medium tracking-wide">
            Platform Replikasi Visual & Strategi Konten Premium
          </p>
          
          <div className="flex items-center gap-2 text-xs font-bold bg-gradient-to-r from-black to-[#111] border border-yellow-500/30 shadow-[0_0_20px_rgba(234,179,8,0.15)] px-6 py-2.5 rounded-full text-gray-400 cursor-default uppercase tracking-widest">
            <span className="text-gray-500">BY</span> <span className="text-yellow-500 drop-shadow-[0_0_5px_rgba(234,179,8,0.5)]">HABIB VANH</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-8 bg-black/40 backdrop-blur-xl p-1.5 rounded-2xl border border-yellow-500/10 shadow-2xl shadow-black/80">
          <button
            onClick={() => handleTabChange('file')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
              activeTab === 'file'
                ? 'bg-gradient-to-b from-[#2a2f3e] to-[#1a1d26] text-white shadow-lg ring-1 ring-white/10'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <UploadCloudIcon className="w-4 h-4" />
            Unggah File
          </button>
          
          <button
            onClick={() => handleTabChange('youtube')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
              activeTab === 'youtube'
                ? 'bg-gradient-to-b from-red-600 to-red-800 text-white shadow-lg shadow-red-900/50 ring-1 ring-red-400/50'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <YoutubeIcon className="w-4 h-4" />
            URL YouTube
          </button>
        </div>

        <div className="w-full bg-black/40 backdrop-blur-2xl border border-yellow-500/20 rounded-3xl p-6 md:p-8 shadow-[0_0_50px_rgba(234,179,8,0.05)] relative overflow-hidden ring-1 ring-white/5">
          {/* Top Edge Inner Glow for Glass Effect */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent opacity-50"></div>
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-500/10 blur-[100px] rounded-full pointer-events-none mix-blend-screen"></div>
          
          {activeTab === 'youtube' ? (
            <div className="flex flex-col items-center w-full relative z-10">
              <div className="mb-8 p-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-400">
                <LinkIconSVG className="w-5 h-5" />
              </div>

              <div className="w-full relative group mb-4">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-yellow-500 transition-colors">
                  <PlaySquareIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Masukkan URL YouTube..."
                  className="w-full bg-[#0b0f19] border border-white/10 text-gray-300 text-sm rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 transition-all"
                  disabled={isLoading || isGenerating}
                />
              </div>

              <button
                onClick={handleFetch}
                disabled={isLoading || isGenerating || !url}
                className={`w-full py-3.5 rounded-xl text-sm font-bold tracking-wide flex items-center justify-center gap-2 transition-all duration-300 ${
                  isLoading || isGenerating
                    ? 'bg-[#2a2515] text-[#d6a848] border border-[#d6a848]/20 cursor-wait'
                    : 'bg-gradient-to-r from-yellow-500 to-yellow-400 text-yellow-950 hover:to-yellow-300 hover:shadow-lg hover:shadow-yellow-500/20 active:scale-[0.98]'
                }`}
              >
                {isLoading ? (
                  <>
                    <LoaderIcon className="w-4 h-4 animate-spin" /> Mengambil metadata...
                  </>
                ) : isGenerating ? (
                  <>
                    <SparklesIcon className="w-4 h-4 animate-pulse" /> Meracik Strategi...
                  </>
                ) : (
                  'Ambil Metadata & Buat Strategi'
                )}
              </button>

              {error && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg text-center w-full">
                  {error}
                </div>
              )}

              {metadata && (
                <div className="mt-6 w-full p-4 bg-[#0b0f19]/80 border border-white/10 rounded-xl flex flex-col items-center gap-4 shadow-inner">
                  <img 
                    src={metadata.thumbnail_url} 
                    alt="Thumbnail YouTube" 
                    className="w-full rounded-lg shadow-md aspect-video object-cover border border-white/5"
                  />
                  <div className="text-center w-full px-2">
                    <h3 className="text-white font-semibold text-sm md:text-base leading-snug">{metadata.title}</h3>
                    <p className="text-gray-400 text-xs mt-2 font-medium bg-white/5 inline-block px-3 py-1 rounded-full border border-white/5">
                      👤 {metadata.author_name}
                    </p>
                  </div>

                  <div className="w-full mt-2">
                    <div className="flex gap-2 w-full mb-3">
                      <button onClick={() => window.open(metadata.thumbnail_url, '_blank')} className="flex-1 py-2.5 bg-[#1a2235] hover:bg-[#2a3655] border border-white/5 rounded-lg text-xs font-bold transition-colors text-white flex items-center justify-center gap-2 shadow-lg">
                        <LinkIconSVG className="w-3 h-3" /> Buka Gambar Asli
                      </button>
                      <button onClick={() => copyToClipboard(metadata.thumbnail_url, 'thumburl')} className="flex-1 py-2.5 bg-[#1a2235] hover:bg-[#2a3655] border border-white/5 rounded-lg text-xs font-bold transition-colors text-white flex items-center justify-center gap-2 shadow-lg">
                        {copiedId === 'thumburl' ? <span className="text-green-400">Tersalin!</span> : <><CopyTextIcon className="w-3 h-3" /> Salin URL Gambar</>}
                      </button>
                    </div>
                    {/* MODUL RAHASIA 100% AKURAT */}
                    <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/10 border border-yellow-500/30 rounded-xl p-4 w-full text-xs text-yellow-100/90 leading-relaxed shadow-inner">
                      <span className="font-bold text-yellow-400 text-sm flex items-center gap-2 mb-1">
                        <SparklesIcon className="w-4 h-4" /> Kunci Rahasia 100% Identik:
                      </span>
                      Teks Prompt AI saja tidak cukup. Anda <b>WAJIB</b> menyalin URL Gambar di atas, lalu masukkan sebagai <b>Image Reference / Image-to-Image</b> (di Leonardo AI/Stable Diffusion) atau tambahkan parameter <code className="bg-black/50 px-1 py-0.5 rounded text-yellow-300 font-mono">--sref [PASTE_URL] --v 6.0</code> di akhir prompt teks Anda (Jika menggunakan Midjourney).
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center w-full relative z-10">
              {!filePreview && !isGenerating && (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center py-16 px-6 border-2 border-dashed border-yellow-500/30 hover:border-yellow-500/60 rounded-xl bg-black/20 backdrop-blur-sm transition-all cursor-pointer group w-full"
                >
                  <UploadCloudIcon className="w-12 h-12 text-gray-500 group-hover:text-yellow-500 mb-4 transition-all duration-300 group-hover:scale-110 drop-shadow-lg" />
                  <h3 className="text-gray-200 font-medium mb-1 group-hover:text-yellow-400 transition-colors">Klik untuk mengunggah gambar</h3>
                  <p className="text-gray-500 text-sm">Format yang didukung: JPG, PNG, WEBP</p>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept="image/*" 
                    className="hidden" 
                  />
                </div>
              )}

              {isGenerating && !generatedData && (
                <div className="py-16 flex flex-col items-center justify-center text-yellow-500 gap-4">
                   <SparklesIcon className="w-10 h-10 animate-pulse drop-shadow-lg" />
                   <p className="font-semibold tracking-wide animate-pulse">AI Sedang Menganalisis Gambar...</p>
                </div>
              )}

              {error && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg text-center w-full">
                  {error}
                </div>
              )}

              {filePreview && (
                <div className="mt-2 w-full p-4 bg-[#0b0f19]/80 border border-white/10 rounded-xl flex flex-col items-center gap-4 shadow-inner">
                  <div className="relative w-full mb-2">
                    <img 
                      src={filePreview} 
                      alt="Preview Unggahan" 
                      className="w-full rounded-lg shadow-md aspect-video object-cover border border-white/5"
                    />
                    <button 
                      onClick={() => handleTabChange('file')} 
                      className="absolute top-2 right-2 bg-black/60 hover:bg-red-500/90 text-white p-2 rounded-lg text-xs font-medium backdrop-blur-md transition-colors border border-white/10"
                    >
                      Hapus & Ganti
                    </button>
                  </div>
                  
                  {/* MODUL RAHASIA 100% AKURAT FILE */}
                  <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/10 border border-yellow-500/30 rounded-xl p-4 w-full text-xs text-yellow-100/90 leading-relaxed shadow-inner">
                    <span className="font-bold text-yellow-400 text-sm flex items-center gap-2 mb-1">
                      <SparklesIcon className="w-4 h-4" /> Kunci Rahasia 100% Identik:
                    </span>
                    Untuk hasil replikasi sempurna, jadikan gambar asli yang Anda unggah ini sebagai lampiran <b>Image Guidance / Image-to-Image</b> di mesin AI Generator Anda, lalu gabungkan dengan hasil racikan <i>Visual Prompt</i> di bawah ini.
                  </div>
                </div>
              )}
            </div>
          )}

          {generatedData && (
            <div className="mt-8 w-full space-y-5 animate-in slide-in-from-bottom-4 duration-500 border-t border-white/10 pt-8">
              <div className="flex items-center gap-2 text-yellow-500 mb-2">
                <SparklesIcon className="w-6 h-6" />
                <h2 className="font-bold text-lg tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Strategi Eksekusi AI</h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-[#1a2235]/80 backdrop-blur-sm p-5 rounded-xl border border-white/5 shadow-lg relative group">
                  <div className="flex justify-between items-start mb-3 border-b border-white/5 pb-2">
                    <h4 className="text-sm font-semibold text-gray-200 flex items-center gap-2">🖼️ Visual Prompt (100% Realis)</h4>
                    <button onClick={() => copyToClipboard(generatedData.visualPrompt, 'visual')} className="text-gray-500 hover:text-yellow-400 transition-colors" title="Salin Prompt">
                      {copiedId === 'visual' ? <span className="text-xs text-green-400 font-medium">Tersalin!</span> : <CopyTextIcon className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-300 bg-black/40 p-3 rounded-lg overflow-y-auto font-mono mb-3 leading-relaxed">
                    {generatedData.visualPrompt}
                  </p>
                  
                  {generatedData.negativePrompt && (
                    <div className="pt-2">
                       <div className="flex justify-between items-start mb-2">
                        <h5 className="text-xs font-semibold text-red-400/80 flex items-center gap-1">🚫 Negative Prompt</h5>
                        <button onClick={() => copyToClipboard(generatedData.negativePrompt, 'negative')} className="text-gray-500 hover:text-white transition-colors">
                          {copiedId === 'negative' ? <span className="text-xs text-green-400 font-medium">Tersalin!</span> : <CopyTextIcon className="w-3 h-3" />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 bg-black/40 p-2 rounded-lg font-mono leading-relaxed">
                        {generatedData.negativePrompt}
                      </p>
                    </div>
                  )}
                </div>

                <div className="bg-[#1a2235]/80 backdrop-blur-sm p-5 rounded-xl border border-white/5 shadow-lg relative group">
                  <div className="flex justify-between items-start mb-3 border-b border-white/5 pb-2">
                    <h4 className="text-sm font-semibold text-gray-200 flex items-center gap-2">🔥 Thumbnail Prompt</h4>
                    <button onClick={() => copyToClipboard(generatedData.thumbnailPrompt, 'thumb')} className="text-gray-500 hover:text-yellow-400 transition-colors" title="Salin Prompt">
                      {copiedId === 'thumb' ? <span className="text-xs text-green-400 font-medium">Tersalin!</span> : <CopyTextIcon className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-300 bg-black/40 p-3 rounded-lg overflow-y-auto font-mono leading-relaxed">
                    {generatedData.thumbnailPrompt}
                  </p>
                </div>

                <div className="bg-[#1a2235]/80 backdrop-blur-sm p-5 rounded-xl border border-white/5 shadow-lg relative group md:col-span-2">
                  <div className="flex justify-between items-start mb-3 border-b border-white/5 pb-2">
                    <h4 className="text-sm font-semibold text-gray-200 flex items-center gap-2">🎵 Instrumental BGM Prompt</h4>
                    <button onClick={() => copyToClipboard(generatedData.instrumentalPrompt, 'instrumental')} className="text-gray-500 hover:text-yellow-400 transition-colors" title="Salin Prompt">
                      {copiedId === 'instrumental' ? <span className="text-xs text-green-400 font-medium">Tersalin!</span> : <CopyTextIcon className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-300 bg-black/40 p-3 rounded-lg overflow-y-auto font-mono leading-relaxed">
                    {generatedData.instrumentalPrompt}
                  </p>
                </div>
              </div>

              <div className="bg-[#1a2235]/80 backdrop-blur-sm p-5 rounded-xl border border-white/5 shadow-lg space-y-5">
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Judul Baru (SEO & Clickbait)</h4>
                  <p className="text-sm text-yellow-400 font-medium bg-black/40 border border-yellow-500/10 p-3 rounded-lg shadow-inner">{generatedData.seoTitle}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Deskripsi Video</h4>
                  <p className="text-xs text-gray-300 bg-black/40 p-3 rounded-lg leading-relaxed shadow-inner">{generatedData.seoDescription}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <div className="flex-1">
                    <h4 className="text-xs font-semibold text-gray-400 mb-1">Tags (YouTube):</h4>
                    <p className="text-xs text-blue-400 bg-blue-500/5 p-2 rounded-lg border border-blue-500/10">{generatedData.tags}</p>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-semibold text-gray-400 mb-1">Hashtags:</h4>
                    <p className="text-xs text-purple-400 bg-purple-500/5 p-2 rounded-lg border border-purple-500/10">{generatedData.hashtags}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-gradient-to-br from-[#1a2235]/90 to-[#0b0f19]/90 backdrop-blur-md p-5 rounded-xl border border-blue-500/20 shadow-lg flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 text-2xl shadow-inner border border-blue-500/10">⏰</div>
                  <div>
                    <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider">Jam Upload</h4>
                    <p className="text-base font-bold text-white mt-1">{generatedData.uploadTime}</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#1a2235]/90 to-[#0b0f19]/90 backdrop-blur-md p-5 rounded-xl border border-green-500/20 shadow-lg flex items-center gap-4">
                  <div className="p-3 bg-green-500/10 rounded-xl text-green-400 text-2xl shadow-inner border border-green-500/10">🌍</div>
                  <div>
                    <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider">Target Negara</h4>
                    <p className="text-base font-bold text-white mt-1">{generatedData.targetCountry}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}