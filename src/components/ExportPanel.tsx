import { Download, Save, FileText, FolderOpen, Info } from 'lucide-react';
import { BodyTemplate } from '../data/bodyTemplates';
import { ActiveTattoo } from './TattooCanvas';

interface ExportPanelProps {
  onExportSVG: () => void;
  onSaveProject: () => void;
  activeTemplate: BodyTemplate;
  activeTattoos: ActiveTattoo[];
}

export default function ExportPanel({
  onExportSVG,
  onSaveProject,
  activeTemplate,
  activeTattoos,
}: ExportPanelProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-zinc-950 px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-400" />
          <h3 className="text-zinc-200 text-xs font-semibold uppercase tracking-wider">
            Save & Export
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Export SVG Section */}
          <div className="space-y-3">
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                <Download className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <h4 className="text-zinc-200 text-sm font-semibold mb-1">Export Design Files</h4>
                <p className="text-zinc-500 text-[11px] leading-relaxed">
                  Download both SVG (vector) and PNG (image) files with your body placement and tattoo designs. Perfect for showing your tattoo artist.
                </p>
              </div>
            </div>

            <button
              onClick={onExportSVG}
              disabled={activeTattoos.length === 0}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-zinc-600 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-indigo-600/20 active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              <span>Download SVG & PNG to Downloads Folder</span>
            </button>

            {/* Info box about where files are saved */}
            <div className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-3 flex gap-2.5">
              <FolderOpen className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-zinc-400 leading-relaxed">
                  <strong className="text-zinc-300">Where do they save?</strong> Your browser's default Downloads folder. You'll get two files:
                  <br />
                  <span className="font-mono text-indigo-400">
                    • inkpulse-tattoo-design-{activeTemplate.id}.svg (vector)
                  </span>
                  <br />
                  <span className="font-mono text-emerald-400">
                    • inkpulse-tattoo-design-{activeTemplate.id}.png (image)
                  </span>
                </p>
              </div>
            </div>
          </div>

        {/* Divider */}
        <div className="border-t border-zinc-800 pt-4">
          {/* Save Project Section */}
          <div className="space-y-3">
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <Save className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <h4 className="text-zinc-200 text-sm font-semibold mb-1">Save Project Progress</h4>
                <p className="text-zinc-500 text-[11px] leading-relaxed">
                  Save your current canvas layout to browser storage. Your design will auto-load next time you visit.
                </p>
              </div>
            </div>

            <button
              onClick={onSaveProject}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-zinc-800 hover:bg-zinc-750 text-zinc-200 rounded-xl text-xs font-bold transition-all border border-zinc-700 active:scale-[0.98] cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save to Browser Storage</span>
            </button>

            {/* Info box about browser storage */}
            <div className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-3 flex gap-2.5">
              <Info className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-zinc-400 leading-relaxed">
                  <strong className="text-zinc-300">Auto-save enabled:</strong> Your design is automatically saved as you work. Clear browser data to reset.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-3.5 space-y-2">
          <h5 className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            Current Project Stats
          </h5>
          <div className="grid grid-cols-2 gap-3 text-center">
            <div>
              <div className="text-lg font-bold text-indigo-400 font-mono">
                {activeTattoos.length}
              </div>
              <div className="text-[9px] text-zinc-500 uppercase tracking-wide">
                Design Elements
              </div>
            </div>
            <div>
              <div className="text-lg font-bold text-emerald-400 font-mono">
                {activeTemplate.name.split(' ')[0]}
              </div>
              <div className="text-[9px] text-zinc-500 uppercase tracking-wide">
                Body Placement
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
