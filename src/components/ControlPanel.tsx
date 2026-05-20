import { ActiveTattoo } from './TattooCanvas';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Copy,
  FlipHorizontal,
  Palette,
  Sliders,
  Trash2,
} from 'lucide-react';

interface ControlPanelProps {
  selectedTattoo: ActiveTattoo | null;
  onUpdateTattoo: (id: string, updates: Partial<ActiveTattoo>) => void;
  onDeleteTattoo: (id: string) => void;
  onDuplicateTattoo: (id: string) => void;
}

const COLOR_PRESETS = [
  '#000000', // Deep Black
  '#2a3e5c', // Navy Blue Ink
  '#d32f2f', // Crimson Red
  '#2e7d32', // Hunter Green
  '#7b1fa2', // Rich Purple
  '#e65100', // Burnt Orange
];

export default function ControlPanel({
  selectedTattoo,
  onUpdateTattoo,
  onDeleteTattoo,
  onDuplicateTattoo,
}: ControlPanelProps) {
  if (!selectedTattoo) {
    return (
      <div className="flex flex-col items-center justify-center bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center h-full shadow-xl">
        <div className="w-12 h-12 rounded-full bg-zinc-850 flex items-center justify-center text-zinc-500 mb-4 border border-zinc-800">
          <Sliders className="w-5 h-5" />
        </div>
        <h3 className="text-zinc-300 font-semibold text-sm">No Tattoo Selected</h3>
        <p className="text-zinc-500 text-xs mt-1.5 max-w-[240px] leading-relaxed">
          Select any tattoo or lettering on the body canvas to modify its color, size, rotation, opacity, and layering.
        </p>
      </div>
    );
  }

  const isFlash = selectedTattoo.type === 'flash';
  const nudgeTattoo = (axis: 'x' | 'y', amount: number) => {
    const min = axis === 'x' ? -50 : -50;
    const max = axis === 'x' ? 550 : 650;
    const current = selectedTattoo[axis];

    onUpdateTattoo(selectedTattoo.id, {
      [axis]: Math.max(min, Math.min(max, current + amount)),
    });
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="bg-zinc-950 px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400" />
          <h3 className="text-zinc-200 text-xs font-semibold uppercase tracking-wider">
            Tattoo Customizer
          </h3>
        </div>
        <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded font-mono uppercase">
          {selectedTattoo.type}
        </span>
      </div>

      {/* Settings Sections */}
      <div className="flex-1 p-5 overflow-y-auto space-y-6 pb-8">
        {/* Ink Style & Color Mode */}
        <div className="space-y-3">
          <h4 className="text-zinc-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-zinc-500" />
            Ink Style & Color
          </h4>

          <div className="grid grid-cols-2 gap-2">
            {/* Show color option only for SVG flash and uploaded custom images */}
            {isFlash && (
              <button
                onClick={() => onUpdateTattoo(selectedTattoo.id, { colorMode: 'color' })}
                className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-all ${
                  selectedTattoo.colorMode === 'color'
                    ? 'bg-indigo-600 border-indigo-500 text-white'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
                }`}
              >
                Original Color
              </button>
            )}

            <button
              onClick={() => onUpdateTattoo(selectedTattoo.id, { colorMode: 'black' })}
              className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-all ${
                selectedTattoo.colorMode === 'black'
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
              }`}
            >
              Solid Black Ink
            </button>

            <button
              onClick={() => onUpdateTattoo(selectedTattoo.id, { colorMode: 'stencil' })}
              className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-all ${
                selectedTattoo.colorMode === 'stencil'
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
              }`}
              title="Purple carbon transfer stencil paper look"
            >
              Stencil Blue
            </button>

            <button
              onClick={() => onUpdateTattoo(selectedTattoo.id, { colorMode: 'custom' })}
              className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-all ${
                selectedTattoo.colorMode === 'custom'
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
              }`}
            >
              Custom Tint
            </button>
          </div>

          {/* Color pickers for custom tint */}
          {selectedTattoo.colorMode === 'custom' && (
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl space-y-3 mt-2 animate-fadeIn">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-zinc-500">Preset Tints</span>
                <input
                  type="color"
                  value={selectedTattoo.customColor}
                  onChange={(e) => onUpdateTattoo(selectedTattoo.id, { customColor: e.target.value })}
                  className="w-7 h-7 rounded-md cursor-pointer border-none bg-transparent"
                  title="Choose custom color"
                />
              </div>
              <div className="flex gap-2">
                {COLOR_PRESETS.map((color) => (
                  <button
                    key={color}
                    onClick={() => onUpdateTattoo(selectedTattoo.id, { customColor: color })}
                    style={{ backgroundColor: color }}
                    className={`w-6 h-6 rounded-full border transition-transform ${
                      selectedTattoo.customColor === color
                        ? 'border-indigo-400 scale-110 ring-2 ring-indigo-500/35'
                        : 'border-zinc-800 hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Ink Depth / Opacity */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <span>Ink Depth (Opacity)</span>
            <span className="text-zinc-300 font-mono">{Math.round(selectedTattoo.opacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={selectedTattoo.opacity}
            onChange={(e) => onUpdateTattoo(selectedTattoo.id, { opacity: parseFloat(e.target.value) })}
            className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <p className="text-[9px] text-zinc-500 leading-normal">
            *Lowering opacity simulates ink embedded deeper within the epidermis, looking more realistic.
          </p>
        </div>

        {/* Sizing & Positioning */}
        <div className="space-y-4">
          <h4 className="text-zinc-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
            Dimensions & Angle
          </h4>

          {/* Size Scale slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <span>Tattoo Size</span>
              <span className="text-zinc-300 font-mono">{Math.round(selectedTattoo.width)} px</span>
            </div>
            <input
              type="range"
              min="30"
              max="450"
              value={selectedTattoo.width}
              onChange={(e) => {
                const newWidth = parseInt(e.target.value);
                const ratio = selectedTattoo.height / selectedTattoo.width;
                onUpdateTattoo(selectedTattoo.id, {
                  width: newWidth,
                  height: newWidth * ratio,
                });
              }}
              className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Rotate slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <span>Rotation</span>
              <span className="text-zinc-300 font-mono">{Math.round(selectedTattoo.rotation)}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={selectedTattoo.rotation}
              onChange={(e) => onUpdateTattoo(selectedTattoo.id, { rotation: parseInt(e.target.value) })}
              className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        </div>

        {/* Position buttons provide precise nudging without dragging. */}
        <div className="space-y-3">
          <h4 className="text-zinc-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
            Position Nudge
          </h4>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => nudgeTattoo('y', -10)}
              className="flex items-center justify-center gap-1.5 py-2 px-3 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-300 hover:bg-zinc-850 hover:border-indigo-500/60 hover:text-indigo-300 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-zinc-400" />
              <span>Move Up</span>
            </button>

            <button
              onClick={() => nudgeTattoo('y', 10)}
              className="flex items-center justify-center gap-1.5 py-2 px-3 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-300 hover:bg-zinc-850 hover:border-indigo-500/60 hover:text-indigo-300 transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5 text-zinc-400" />
              <span>Move Down</span>
            </button>

            <button
              onClick={() => nudgeTattoo('x', -10)}
              className="flex items-center justify-center gap-1.5 py-2 px-3 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-300 hover:bg-zinc-850 hover:border-indigo-500/60 hover:text-indigo-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-zinc-400" />
              <span>Move Left</span>
            </button>

            <button
              onClick={() => nudgeTattoo('x', 10)}
              className="flex items-center justify-center gap-1.5 py-2 px-3 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-300 hover:bg-zinc-850 hover:border-indigo-500/60 hover:text-indigo-300 transition-colors"
            >
              <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
              <span>Move Right</span>
            </button>
          </div>

          <p className="text-[9px] text-zinc-500 leading-normal">
            Use these buttons for small placement adjustments when dragging is too rough.
          </p>
        </div>

        {/* Placement Blending */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Skin Blend Mode
          </label>
          <select
            value={selectedTattoo.blendMode}
            onChange={(e) => onUpdateTattoo(selectedTattoo.id, { blendMode: e.target.value as any })}
            className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="multiply">Multiply (Recommended - Realistic ink sink)</option>
            <option value="normal">Normal (Solid stencil overlay)</option>
            <option value="overlay">Overlay (Soft tint integration)</option>
            <option value="screen">Screen (Inverted glow)</option>
          </select>
        </div>

        {/* Flip & Duplicate Tools */}
        <div className="space-y-3 pt-4 border-t border-zinc-800">
          <h4 className="text-zinc-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Copy className="w-3.5 h-3.5 text-zinc-500" />
            Tools
          </h4>

          <div className="flex gap-2">
            {/* Mirror / Flip */}
            <button
              onClick={() => onUpdateTattoo(selectedTattoo.id, { flipped: !selectedTattoo.flipped })}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-300 hover:bg-zinc-850 hover:border-zinc-700 transition-colors"
            >
              <FlipHorizontal className="w-3.5 h-3.5 text-zinc-400" />
              <span>Mirror Horizontal</span>
            </button>

            {/* Duplicate */}
            <button
              onClick={() => onDuplicateTattoo(selectedTattoo.id)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-300 hover:bg-zinc-850 hover:border-zinc-700 transition-colors"
            >
              <Copy className="w-3.5 h-3.5 text-zinc-400" />
              <span>Duplicate</span>
            </button>
          </div>
        </div>
      </div>

      {/* Delete / Clear Selected */}
      <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex gap-2 mt-auto">
        <button
          onClick={() => onDeleteTattoo(selectedTattoo.id)}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-rose-600/90 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl transition-colors active:scale-[0.98]"
        >
          <Trash2 className="w-4 h-4" />
          <span>Remove Tattoo</span>
        </button>
      </div>
    </div>
  );
}
