import React, { useState } from 'react';
import { Type, Image as ImageIcon, Sparkles, Upload, HelpCircle } from 'lucide-react';
import { flashArtLibrary, FlashArtItem } from '../data/flashArt';

interface SidebarProps {
  onAddFlash: (flash: FlashArtItem) => void;
  onAddText: (text: string, fontFamily: string) => void;
  onAddUploaded: (dataUrl: string) => void;
}

const TATTOO_FONTS = [
  { id: 'Pirata One', name: 'Blackletter Gothic', class: 'font-gothic' },
  { id: 'Alex Brush', name: 'Elegant Script', class: 'font-script' },
  { id: 'UnifrakturMaguntia', name: 'Medieval Gothic', class: 'font-medieval' },
  { id: 'Dancing Script', name: 'Casual Cursive', class: 'font-casual' },
  { id: 'Special Elite', name: 'Retro Typewriter', class: 'font-typewriter' },
  { id: 'Cinzel', name: 'Classic Roman Serif', class: 'font-serif' },
  { id: 'Montserrat', name: 'Minimalist Sans', class: 'font-sans' },
];

export default function Sidebar({ onAddFlash, onAddText, onAddUploaded }: SidebarProps) {
  const [activeTab, setActiveTab] = useState<'flash' | 'text' | 'upload'>('flash');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [customText, setCustomText] = useState('');
  const [selectedFont, setSelectedFont] = useState(TATTOO_FONTS[0].id);

  // Categories list
  const categories = ['All', 'Traditional', 'Japanese', 'Gothic & Dark', 'Fine Line', 'Minimalist'];

  const filteredFlash = selectedCategory === 'All'
    ? flashArtLibrary
    : flashArtLibrary.filter((f) => f.category === selectedCategory);

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    onAddText(customText.trim(), selectedFont);
    setCustomText('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        onAddUploaded(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl h-full">
      {/* Sidebar Tabs */}
      <div className="flex bg-zinc-950 border-b border-zinc-800">
        <button
          onClick={() => setActiveTab('flash')}
          className={`flex-1 py-4 text-xs font-semibold tracking-wider uppercase border-b-2 flex items-center justify-center gap-2 transition-all ${
            activeTab === 'flash'
              ? 'border-indigo-500 text-indigo-400 bg-zinc-900/50'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Flash Art
        </button>
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-4 text-xs font-semibold tracking-wider uppercase border-b-2 flex items-center justify-center gap-2 transition-all ${
            activeTab === 'text'
              ? 'border-indigo-500 text-indigo-400 bg-zinc-900/50'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Type className="w-4 h-4" />
          Lettering
        </button>
        <button
          onClick={() => setActiveTab('upload')}
          className={`flex-1 py-4 text-xs font-semibold tracking-wider uppercase border-b-2 flex items-center justify-center gap-2 transition-all ${
            activeTab === 'upload'
              ? 'border-indigo-500 text-indigo-400 bg-zinc-900/50'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          Custom Upload
        </button>
      </div>

      {/* Tab Panels */}
      <div className="flex-1 p-5 overflow-y-auto min-h-0">
        {activeTab === 'flash' && (
          <div className="space-y-4">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-1.5 pb-2 border-b border-zinc-800">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25 font-semibold'
                      : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Flash Art Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {filteredFlash.map((flash) => (
                <button
                  key={flash.id}
                  onClick={() => onAddFlash(flash)}
                  className="group relative flex flex-col bg-zinc-950 border border-zinc-800 rounded-xl p-3 hover:border-indigo-500 hover:shadow-lg transition-all text-left"
                >
                  {/* SVG Thumbnail Container */}
                  <div className="aspect-square w-full bg-zinc-900 rounded-lg p-2 flex items-center justify-center border border-zinc-800 group-hover:bg-zinc-800/40 transition-colors">
                    <svg
                      className="w-full h-full text-zinc-100 group-hover:scale-105 transition-transform"
                      viewBox="0 0 100 100"
                      dangerouslySetInnerHTML={{ __html: flash.colorSvg }}
                    />
                  </div>

                  <div className="mt-2.5">
                    <h3 className="text-sm font-semibold text-zinc-200 group-hover:text-indigo-400 transition-colors truncate">
                      {flash.title}
                    </h3>
                    <div className="flex justify-between items-center mt-1 text-[10px] text-zinc-500">
                      <span>{flash.difficulty}</span>
                      <span>{flash.sizeInches}" approx.</span>
                    </div>
                  </div>

                  {/* Add icon overlay on hover */}
                  <div className="absolute top-2 right-2 bg-indigo-600/90 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'text' && (
          <form onSubmit={handleTextSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Enter Lettering / Quote
              </label>
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="e.g. Carpe Diem, Memento Mori..."
                rows={3}
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Choose Tattoo Font Style
              </label>
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 border border-zinc-800 rounded-xl p-2 bg-zinc-950">
                {TATTOO_FONTS.map((font) => (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() => setSelectedFont(font.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left transition-all ${
                      selectedFont === font.id
                        ? 'bg-indigo-600 text-white'
                        : 'text-zinc-300 hover:bg-zinc-900'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-[10px] opacity-60 font-mono">{font.name}</span>
                      <span
                        className="text-lg mt-0.5 tracking-wide"
                        style={{ fontFamily: font.id }}
                      >
                        {customText.trim() ? customText.slice(0, 15) + (customText.length > 15 ? '...' : '') : 'Lettering'}
                      </span>
                    </div>
                    {selectedFont === font.id && (
                      <span className="w-2 h-2 rounded-full bg-white shadow-sm" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={!customText.trim()}
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-semibold rounded-xl text-sm transition-all shadow-lg hover:shadow-indigo-600/20 active:scale-[0.98] cursor-pointer"
            >
              Add Lettering to Canvas
            </button>
          </form>
        )}

        {activeTab === 'upload' && (
          <div className="space-y-5">
            <div className="border-2 border-dashed border-zinc-800 hover:border-indigo-500 rounded-xl p-6 text-center cursor-pointer transition-colors relative bg-zinc-950">
              <input
                type="file"
                accept="image/png, image/jpeg, image/svg+xml"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Upload className="w-10 h-10 text-zinc-500 mx-auto mb-3" />
              <h3 className="text-sm font-semibold text-zinc-200 mb-1">
                Upload custom artwork
              </h3>
              <p className="text-xs text-zinc-500 max-w-[200px] mx-auto leading-relaxed">
                PNG (transparent background recommended), JPG, or SVG formats
              </p>
            </div>

            {/* Quick tips */}
            <div className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-4 flex gap-3 text-left">
              <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">
                  Tattoo Artist Tip
                </h4>
                <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                  For the best placement preview, use designs with a transparent background. You can change uploaded image styles (like turning them into solid black ink or stencils) using the editor tools!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
