import { bodyTemplates } from '../data/bodyTemplates';
import { Sparkles, Eye, EyeOff, LayoutGrid } from 'lucide-react';

interface SkinTonePickerProps {
  skinColor: string;
  onSkinColorChange: (color: string) => void;
  selectedTemplateId: string;
  onTemplateChange: (id: string) => void;
  showAnatomyLines: boolean;
  onToggleAnatomyLines: (show: boolean) => void;
  anatomyLinesOpacity: number;
  onAnatomyLinesOpacityChange: (opacity: number) => void;
}

export const SKIN_TONES = [
  { name: 'Pale Ivory', hex: '#FFF3EA' },
  { name: 'Soft Peach', hex: '#FADEC9' },
  { name: 'Warm Beige', hex: '#EBC2A4' },
  { name: 'Olive Golden', hex: '#D4A381' },
  { name: 'Rich Bronze', hex: '#AF7B57' },
  { name: 'Dark Cocoa', hex: '#653E2A' },
  { name: 'Deep Espresso', hex: '#3C2417' },
];

export default function SkinTonePicker({
  skinColor,
  onSkinColorChange,
  selectedTemplateId,
  onTemplateChange,
  showAnatomyLines,
  onToggleAnatomyLines,
  anatomyLinesOpacity,
  onAnatomyLinesOpacityChange,
}: SkinTonePickerProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-6">
      {/* Placement Selector */}
      <div className="space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Select Body Placement
        </label>
        <div className="grid grid-cols-2 gap-2">
          {bodyTemplates.map((template) => (
            <button
              key={template.id}
              onClick={() => onTemplateChange(template.id)}
              className={`flex flex-col items-start px-3.5 py-2.5 rounded-xl border text-left transition-all ${
                selectedTemplateId === template.id
                  ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
              }`}
            >
              <span className="text-xs font-semibold">{template.name}</span>
              <span className="text-[10px] opacity-75 mt-0.5">{template.category}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Skin Tone Presets */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Skin Tone Canvas
          </label>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-zinc-500 font-mono">{skinColor}</span>
            <input
              type="color"
              value={skinColor}
              onChange={(e) => onSkinColorChange(e.target.value)}
              className="w-5 h-5 rounded cursor-pointer border-none bg-transparent"
              title="Custom skin color"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 justify-between">
          {SKIN_TONES.map((tone) => (
            <button
              key={tone.hex}
              onClick={() => onSkinColorChange(tone.hex)}
              style={{ backgroundColor: tone.hex }}
              className={`w-7 h-7 rounded-full border transition-all ${
                skinColor.toLowerCase() === tone.hex.toLowerCase()
                  ? 'ring-2 ring-indigo-500 scale-110 border-white'
                  : 'border-zinc-800 hover:scale-105'
              }`}
              title={tone.name}
            />
          ))}
        </div>
      </div>

      {/* Anatomy Lines Visibility & Strength */}
      <div className="space-y-4 pt-4 border-t border-zinc-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-zinc-500" />
            <span className="text-xs font-semibold text-zinc-300">Anatomy Grid Guidelines</span>
          </div>
          <button
            onClick={() => onToggleAnatomyLines(!showAnatomyLines)}
            className={`p-1.5 rounded-lg border transition-all ${
              showAnatomyLines
                ? 'bg-indigo-600/10 border-indigo-500/50 text-indigo-400'
                : 'bg-zinc-950 border-zinc-850 text-zinc-500 hover:text-zinc-300'
            }`}
            title={showAnatomyLines ? 'Hide anatomy outline' : 'Show anatomy outline'}
          >
            {showAnatomyLines ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>

        {showAnatomyLines && (
          <div className="space-y-2 animate-fadeIn">
            <div className="flex justify-between text-[11px] text-zinc-500 font-mono">
              <span>Outline Strength</span>
              <span>{Math.round(anatomyLinesOpacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.8"
              step="0.05"
              value={anatomyLinesOpacity}
              onChange={(e) => onAnatomyLinesOpacityChange(parseFloat(e.target.value))}
              className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        )}

        <div className="bg-zinc-950 border border-zinc-800/80 p-3 rounded-xl flex gap-2">
          <Sparkles className="w-4.5 h-4.5 text-yellow-500 shrink-0 mt-0.5" />
          <p className="text-[10px] text-zinc-500 leading-normal">
            Toggle the outline off to view your completed design seamlessly mapped onto the skin tones.
          </p>
        </div>
      </div>
    </div>
  );
}
