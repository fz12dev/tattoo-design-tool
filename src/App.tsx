import { useState, useEffect } from 'react';
import { Sparkles, Trash2, HelpCircle, RotateCcw, PenTool, CheckCircle } from 'lucide-react';
import TattooCanvas, { ActiveTattoo } from './components/TattooCanvas';
import Sidebar from './components/Sidebar';
import ControlPanel from './components/ControlPanel';
import SkinTonePicker from './components/SkinTonePicker';
import EstimateCalculator from './components/EstimateCalculator';
import ExportPanel from './components/ExportPanel';
import { bodyTemplates } from './data/bodyTemplates';
import { FlashArtItem } from './data/flashArt';
import { generateTattooMockup } from './utils/exportPng';

const LOCAL_STORAGE_KEY = 'inkpulse_tattoo_canvas';

// Default layout items to greet the user
// These overlap intentionally so layer up/down is visible on load
const DEFAULT_TATTOOS: ActiveTattoo[] = [
  {
    id: 'default-1',
    type: 'flash',
    flashId: 'sacred-heart',
    x: 250,
    y: 260,
    width: 150,
    height: 150,
    rotation: 0,
    opacity: 0.9,
    colorMode: 'color',
    customColor: '#000000',
    flipped: false,
    blendMode: 'multiply',
  },
  {
    id: 'default-2',
    type: 'text',
    text: 'STAY TRUE',
    fontFamily: 'Pirata One',
    x: 250,
    y: 330,
    width: 180,
    height: 60,
    rotation: -4,
    opacity: 0.95,
    colorMode: 'black',
    customColor: '#000000',
    flipped: false,
    blendMode: 'multiply',
  },
  {
    id: 'default-3',
    type: 'flash',
    flashId: 'minimalist-crescent',
    x: 310,
    y: 210,
    width: 80,
    height: 80,
    rotation: 15,
    opacity: 0.85,
    colorMode: 'color',
    customColor: '#000000',
    flipped: false,
    blendMode: 'multiply',
  },
];

export default function App() {
  const [skinColor, setSkinColor] = useState('#FADEC9'); // Default: Soft Peach
  const [bodyTemplateId, setBodyTemplateId] = useState('forearm');
  const [activeTattoos, setActiveTattoos] = useState<ActiveTattoo[]>([]);
  const [selectedTattooId, setSelectedTattooId] = useState<string | null>(null);
  
  const [showAnatomyLines, setShowAnatomyLines] = useState(true);
  const [anatomyLinesOpacity, setAnatomyLinesOpacity] = useState(0.25);
  
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [exportPreview, setExportPreview] = useState<{ svg: string; pngUrl: string } | null>(null);

  // Initialize and load from local storage
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.activeTattoos && parsed.activeTattoos.length > 0) {
          setActiveTattoos(parsed.activeTattoos);
          setSkinColor(parsed.skinColor || '#FADEC9');
          setBodyTemplateId(parsed.bodyTemplateId || 'forearm');
          return;
        }
      } catch (e) {
        console.error('Failed to load saved state:', e);
      }
    }
    // Fallback to defaults
    setActiveTattoos(DEFAULT_TATTOOS);
  }, []);

  // Save changes to localStorage on edit
  const saveState = (tattoosList: ActiveTattoo[], skin: string, template: string) => {
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ activeTattoos: tattoosList, skinColor: skin, bodyTemplateId: template })
    );
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Add Flash Art to Canvas
  const handleAddFlash = (flash: FlashArtItem) => {
    const activeTemplate = bodyTemplates.find((t) => t.id === bodyTemplateId) || bodyTemplates[0];
    const newTattoo: ActiveTattoo = {
      id: `flash-${Date.now()}`,
      type: 'flash',
      flashId: flash.id,
      x: 250,
      y: 280,
      width: activeTemplate.suggestedWidth,
      height: activeTemplate.suggestedWidth, // square proportion
      rotation: 0,
      opacity: 0.9,
      colorMode: 'color',
      customColor: '#000000',
      flipped: false,
      blendMode: 'multiply',
    };

    const updated = [...activeTattoos, newTattoo];
    setActiveTattoos(updated);
    setSelectedTattooId(newTattoo.id);
    saveState(updated, skinColor, bodyTemplateId);
    showToast(`Added ${flash.title} to canvas`);
  };

  // Add Custom Text to Canvas
  const handleAddText = (text: string, fontFamily: string) => {
    const newTattoo: ActiveTattoo = {
      id: `text-${Date.now()}`,
      type: 'text',
      text,
      fontFamily,
      x: 250,
      y: 320,
      width: 140,
      height: 40,
      rotation: 0,
      opacity: 0.9,
      colorMode: 'black',
      customColor: '#000000',
      flipped: false,
      blendMode: 'multiply',
    };

    const updated = [...activeTattoos, newTattoo];
    setActiveTattoos(updated);
    setSelectedTattooId(newTattoo.id);
    saveState(updated, skinColor, bodyTemplateId);
    showToast('Added lettering to canvas');
  };

  // Add Custom Uploaded Photo/SVG
  const handleAddUploaded = (dataUrl: string) => {
    const newTattoo: ActiveTattoo = {
      id: `upload-${Date.now()}`,
      type: 'uploaded',
      uploadedSrc: dataUrl,
      x: 250,
      y: 300,
      width: 160,
      height: 160,
      rotation: 0,
      opacity: 0.85,
      colorMode: 'black',
      customColor: '#000000',
      flipped: false,
      blendMode: 'multiply',
    };

    const updated = [...activeTattoos, newTattoo];
    setActiveTattoos(updated);
    setSelectedTattooId(newTattoo.id);
    saveState(updated, skinColor, bodyTemplateId);
    showToast('Added uploaded design');
  };

  // Update Tattoo property
  const handleUpdateTattoo = (id: string, updates: Partial<ActiveTattoo>) => {
    const updated = activeTattoos.map((t) => (t.id === id ? { ...t, ...updates } : t));
    setActiveTattoos(updated);
    saveState(updated, skinColor, bodyTemplateId);
  };

  // Delete Tattoo
  const handleDeleteTattoo = (id: string) => {
    const updated = activeTattoos.filter((t) => t.id !== id);
    setActiveTattoos(updated);
    if (selectedTattooId === id) {
      setSelectedTattooId(null);
    }
    saveState(updated, skinColor, bodyTemplateId);
    showToast('Removed design element');
  };

  // Duplicate Tattoo
  const handleDuplicateTattoo = (id: string) => {
    const tattooToClone = activeTattoos.find((t) => t.id === id);
    if (!tattooToClone) return;

    const cloned: ActiveTattoo = {
      ...tattooToClone,
      id: `${tattooToClone.type}-${Date.now()}`,
      x: Math.min(480, tattooToClone.x + 20), // offset so user sees it
      y: Math.min(580, tattooToClone.y + 20),
    };

    const updated = [...activeTattoos, cloned];
    setActiveTattoos(updated);
    setSelectedTattooId(cloned.id);
    saveState(updated, skinColor, bodyTemplateId);
    showToast('Duplicated design element');
  };

  // Clear Canvas
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your current canvas design?')) {
      setActiveTattoos([]);
      setSelectedTattooId(null);
      saveState([], skinColor, bodyTemplateId);
      showToast('Canvas cleared');
    }
  };

  // Reset to default template
  const handleResetToDefault = () => {
    if (window.confirm('Reset workspace back to original sample layout?')) {
      setActiveTattoos(DEFAULT_TATTOOS);
      setSkinColor('#FADEC9');
      setBodyTemplateId('forearm');
      setSelectedTattooId(null);
      saveState(DEFAULT_TATTOOS, '#FADEC9', 'forearm');
      showToast('Workspace reset');
    }
  };

  // Trigger download of the unified SVG mockup
  const handleExportMockup = async () => {
    showToast('Generating high-res mockup files...');
    try {
      const result = await generateTattooMockup(bodyTemplateId);
      setExportPreview(result);
      showToast('Mockup generated! Preview is open.');
    } catch (e) {
      showToast('Error generating mockup. Try again.');
      console.error(e);
    }
  };

  // Manual save layout button
  const handleManualSave = () => {
    saveState(activeTattoos, skinColor, bodyTemplateId);
    showToast('Project layout saved successfully!');
  };

  const selectedTattoo = activeTattoos.find((t) => t.id === selectedTattooId) || null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Header Navbar */}
      <header className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center justify-between sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-indigo-400/20">
            <PenTool className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-zinc-100 via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                InkPulse Studio
              </h1>
            </div>
            <p className="text-[10px] text-zinc-500 font-medium">Tattoo Placement & Flash Studio</p>
          </div>
        </div>

        {/* Global Action Tools */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsHelpOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 hover:text-white rounded-lg text-xs font-semibold transition-colors border border-zinc-700 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Guide</span>
          </button>
          
          <button
            onClick={handleResetToDefault}
            className="flex items-center gap-1.5 px-3 py-2 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 hover:text-white rounded-lg text-xs font-semibold transition-colors border border-zinc-700 cursor-pointer"
            title="Restore default rose & lettering blueprint"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo</span>
          </button>

          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-3 py-2 bg-zinc-800/50 hover:bg-rose-950/20 text-zinc-400 hover:text-rose-400 rounded-lg text-xs font-semibold transition-colors border border-zinc-800 hover:border-rose-900/50 cursor-pointer"
            title="Remove all tattoos"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Canvas</span>
          </button>
        </div>
      </header>

      {/* Main Studio Grid */}
      <main className="flex-1 max-w-[1500px] w-full mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        {/* Left Column: Canvas Setup (Skin tone/Template) & Estimates (4 cols) */}
        <section className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-1">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">1. Canvas Config</h2>
            <p className="text-xs text-zinc-400">Select placement body outline and tone.</p>
          </div>
          <SkinTonePicker
            skinColor={skinColor}
            onSkinColorChange={(color) => {
              setSkinColor(color);
              saveState(activeTattoos, color, bodyTemplateId);
            }}
            selectedTemplateId={bodyTemplateId}
            onTemplateChange={(id) => {
              setBodyTemplateId(id);
              setSelectedTattooId(null);
              saveState(activeTattoos, skinColor, id);
            }}
            showAnatomyLines={showAnatomyLines}
            onToggleAnatomyLines={setShowAnatomyLines}
            anatomyLinesOpacity={anatomyLinesOpacity}
            onAnatomyLinesOpacityChange={setAnatomyLinesOpacity}
          />
          <div className="space-y-1 pt-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">3. Booking Estimate</h2>
            <p className="text-xs text-zinc-400">View session pain score and shop quote.</p>
          </div>
          <EstimateCalculator activeTattoos={activeTattoos} bodyTemplateId={bodyTemplateId} />
          
          <div className="space-y-1 pt-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">4. Save & Export</h2>
            <p className="text-xs text-zinc-400">Download your design or save project progress.</p>
          </div>
          <ExportPanel
            onExportSVG={handleExportMockup}
            onSaveProject={handleManualSave}
            activeTemplate={bodyTemplates.find((t) => t.id === bodyTemplateId) || bodyTemplates[0]}
            activeTattoos={activeTattoos}
          />
        </section>

        {/* Middle Column: Virtual Preview Canvas (5 cols) */}
        <section className="lg:col-span-5 flex flex-col items-center justify-center bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-4 right-4 flex items-center gap-1.5 text-zinc-500 bg-zinc-950/80 border border-zinc-800 px-3 py-1.5 rounded-lg z-10">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-semibold tracking-wider uppercase font-mono">Live Workspace</span>
          </div>

          <div className="w-full flex-1 flex items-center justify-center py-16">
            <TattooCanvas
              bodyTemplateId={bodyTemplateId}
              skinColor={skinColor}
              activeTattoos={activeTattoos}
              selectedTattooId={selectedTattooId}
              onSelectTattoo={setSelectedTattooId}
              onUpdateTattoo={handleUpdateTattoo}
              onDeleteTattoo={handleDeleteTattoo}
              onDuplicateTattoo={handleDuplicateTattoo}
              showAnatomyLines={showAnatomyLines}
              anatomyLinesOpacity={anatomyLinesOpacity}
            />
          </div>
          

          {/* Quick UI Guide Tip */}
          <div className="text-center mt-3 text-xs text-zinc-500">
            {selectedTattooId ? (
              <span className="animate-fadeIn text-indigo-400 flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Drag centers to reposition. Pull bottom-right corner to scale. Pull top ring to rotate.
              </span>
            ) : (
              <span>Click on any placed tattoo or lettering element on the skin preview to edit it.</span>
            )}
          </div>
          
        </section>
        

        {/* Right Column: Library & Sizing / Customizer controls (4 cols) */}
        <section className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto pl-1">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">2. Element Customizer</h2>
            <p className="text-xs text-zinc-400">Tune size, rotation, transparency and blend modes.</p>
          </div>
          
          {/* Selective Customizer Properties Panel */}
          <ControlPanel
            selectedTattoo={selectedTattoo}
            onUpdateTattoo={handleUpdateTattoo}
            onDeleteTattoo={handleDeleteTattoo}
            onDuplicateTattoo={handleDuplicateTattoo}
          />

          <div className="space-y-1 pt-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Adding Elements</h2>
            <p className="text-xs text-zinc-400">Choose flash library, create text, or upload images.</p>
          </div>

          {/* Sidebar selector */}
          <Sidebar
            onAddFlash={handleAddFlash}
            onAddText={handleAddText}
            onAddUploaded={handleAddUploaded}
          />
        </section>
      </main>

      {/* Footer Info bar */}
      <footer className="bg-zinc-900 border-t border-zinc-800/80 px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-zinc-500 text-xs">
        <div className="flex items-center gap-2">
          <span>&copy; {new Date().getFullYear()} InkPulse Studio. Made for tattoo creators.</span>
        </div>
        <div className="flex gap-4 mt-2 sm:mt-0 font-medium">
          <span className="text-zinc-400">Design Tool: SVG Scaling & Stencil Engine</span>
        </div>
      </footer>

      {/* Guide / Help Onboarding Modal */}
      {isHelpOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="bg-zinc-950 p-5 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-400 font-bold">
                <Sparkles className="w-5 h-5" />
                <h3 className="text-zinc-200">How to use InkPulse Studio</h3>
              </div>
              <button
                onClick={() => setIsHelpOpen(false)}
                className="text-zinc-500 hover:text-zinc-300 font-bold text-lg leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 text-sm text-zinc-400 leading-relaxed max-h-[420px] overflow-y-auto">
              <div className="space-y-2">
                <h4 className="text-zinc-200 font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  1. Choose a Body Placement
                </h4>
                <p>
                  Use the left column to choose which part of the body you want to preview (e.g. Forearm, Upper Arm, Back, Chest, Hand, Thigh, or Ankle). You can also adjust the skin tone to match yours!
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-zinc-200 font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  2. Add Tattoos / Text
                </h4>
                <p>
                  Browse the flash library for pre-made vector designs, type custom lettering using tattoo fonts (like Gothic or Cursive), or upload your own transparent image file.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-zinc-200 font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  3. Drag, Resize & Rotate
                </h4>
                <p>
                  Click on any tattoo on the body canvas. Use the top handle to rotate, the bottom-right handle to scale, or simply drag the design around the skin area.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-zinc-200 font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  4. Toggle Ink & Stencil Modes
                </h4>
                <p>
                  Use the editor panel to select <strong>Solid Black</strong>, <strong>Full Color</strong>, or <strong>Stencil Blue</strong> (which displays a classic purple transfer carbon look). Adjust the opacity slider to blend the ink into the skin texture naturally!
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-zinc-200 font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  5. Save & Export Files
                </h4>
                <p>
                  Scroll down to the <strong>Save & Export</strong> panel on the left sidebar. Click <strong>Download SVG & PNG to Downloads Folder</strong> to save your design as two files:
                  <br />
                  • <strong>SVG</strong> (vector file - best for printing)
                  <br />
                  • <strong>PNG</strong> (image file - easy to view on any device)
                  <br />
                  Both files will be saved to your computer's Downloads folder, ready to show your tattoo artist!
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-zinc-950 p-4 border-t border-zinc-800 flex justify-end">
              <button
                onClick={() => setIsHelpOpen(false)}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Let's Start Creating!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Preview Modal (Ensures image/svg is visible even if direct browser downloads are blocked) */}
      {exportPreview && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="bg-zinc-950 p-5 border-b border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="text-zinc-200 font-bold flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  Design Generated Successfully!
                </h3>
                <p className="text-[11px] text-zinc-500 mt-1">If your browser blocked the automatic download, save the preview below.</p>
              </div>
              <button
                onClick={() => setExportPreview(null)}
                className="text-zinc-500 hover:text-zinc-300 font-bold text-lg leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Left Side: Mockup Image View */}
              <div className="space-y-3 text-center">
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 aspect-[5/6] max-h-[320px] mx-auto flex items-center justify-center overflow-hidden">
                  <img
                    src={exportPreview.pngUrl}
                    alt="Tattoo Design Mockup"
                    className="max-w-full max-h-full object-contain rounded shadow-lg"
                  />
                </div>
                <p className="text-[10px] text-zinc-500 italic">
                  💡 Tip: Right-click the preview above and choose <strong>"Save Image As..."</strong> to save manually.
                </p>
              </div>

              {/* Right Side: Options & Alternative Links */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Export Formats</h4>
                  <p className="text-[11px] text-zinc-500">Your design contains the body silhouette, skin tone, and your custom tattoo elements.</p>
                </div>

                <div className="space-y-2">
                  {/* Download PNG link */}
                  <a
                    href={exportPreview.pngUrl}
                    download={`inkpulse-tattoo-design-${bodyTemplateId}.png`}
                    className="flex items-center justify-between p-3.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 rounded-xl text-left transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-zinc-200 block">Download PNG Image</span>
                      <span className="text-[10px] text-zinc-500 block mt-0.5">High-quality bitmap image, fits any mobile screen</span>
                    </div>
                    <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded">
                      Get PNG
                    </span>
                  </a>

                  {/* Download SVG link */}
                  <a
                    href={`data:image/svg+xml;utf8,${encodeURIComponent(exportPreview.svg)}`}
                    download={`inkpulse-tattoo-design-${bodyTemplateId}.svg`}
                    className="flex items-center justify-between p-3.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 rounded-xl text-left transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-zinc-200 block">Download SVG Vector</span>
                      <span className="text-[10px] text-zinc-500 block mt-0.5">Infinite resolution, scalable to any printable size</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded">
                      Get SVG
                    </span>
                  </a>
                </div>

                <div className="bg-zinc-950/40 p-3 rounded-xl border border-zinc-800 text-[10px] text-zinc-400 leading-normal">
                  📌 <strong>Note:</strong> SVG files are best for tattoo artists to resize the printout template. PNG files are best for viewing instantly on phone photo albums.
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-zinc-950 p-4 border-t border-zinc-800 flex justify-end">
              <button
                onClick={() => setExportPreview(null)}
                className="px-5 py-2 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 hover:text-white text-xs font-semibold rounded-xl transition-all cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Status Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-zinc-900 border border-zinc-800 text-zinc-200 px-4 py-3.5 rounded-xl shadow-2xl flex items-center gap-2.5 z-50 animate-fadeIn">
          <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
