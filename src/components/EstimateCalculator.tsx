import { ActiveTattoo } from './TattooCanvas';
import { bodyTemplates } from '../data/bodyTemplates';
import { flashArtLibrary } from '../data/flashArt';
import { DollarSign, Clock, Flame, ShieldAlert, Award, FileText } from 'lucide-react';
import { useState } from 'react';

interface EstimateCalculatorProps {
  activeTattoos: ActiveTattoo[];
  bodyTemplateId: string;
}

const ARTIST_RATES = [
  { level: 'Apprentice', rate: 90, desc: 'Great for simple designs & scripts. Budget-friendly.', icon: Award },
  { level: 'Resident Artist', rate: 160, desc: 'Experienced in custom style. Standard rate.', icon: Award },
  { level: 'Master Artist', rate: 250, desc: 'Award-winning realism, heavy detail, fast speed.', icon: Award },
];

export default function EstimateCalculator({ activeTattoos, bodyTemplateId }: EstimateCalculatorProps) {
  const [selectedArtistIndex, setSelectedArtistIndex] = useState(1); // Default to Resident
  const template = bodyTemplates.find((t) => t.id === bodyTemplateId) || bodyTemplates[0];
  const artist = ARTIST_RATES[selectedArtistIndex];

  if (activeTattoos.length === 0) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl text-center space-y-3">
        <h3 className="text-zinc-300 font-semibold text-xs uppercase tracking-wider">
          Tattoo Estimate & Price Calculator
        </h3>
        <p className="text-zinc-500 text-xs leading-relaxed">
          Add at least one design or lettering script to the body canvas to generate a sizing, pain index, and session cost estimation.
        </p>
      </div>
    );
  }

  // Calculate parameters for each tattoo
  let totalTimeMins = 0;
  let totalCost = 0;
  const tattooDetails = activeTattoos.map((tattoo) => {
    // Map width in pixels to inches (e.g. 120px = 3 inches)
    const sizeInches = parseFloat(((tattoo.width / 100) * 2.5).toFixed(1));
    const sizeCm = parseFloat((sizeInches * 2.54).toFixed(1));

    let complexity: 'Simple' | 'Medium' | 'Detailed' = 'Simple';
    let label = 'Custom Element';

    if (tattoo.type === 'flash') {
      const flash = flashArtLibrary.find((f) => f.id === tattoo.flashId);
      if (flash) {
        complexity = flash.difficulty;
        label = flash.title;
      }
    } else if (tattoo.type === 'text') {
      complexity = tattoo.text && tattoo.text.length > 20 ? 'Medium' : 'Simple';
      label = `"${tattoo.text?.substring(0, 10)}..." Script`;
    } else {
      complexity = 'Detailed';
      label = 'Uploaded Design';
    }

    // Time estimate based on size and complexity
    let timeMins = 30; // base minimum
    if (complexity === 'Simple') {
      timeMins += sizeInches * 10;
    } else if (complexity === 'Medium') {
      timeMins += sizeInches * 20;
    } else {
      timeMins += sizeInches * 35;
    }

    // Color markup
    if (tattoo.colorMode === 'color') {
      timeMins *= 1.25; // 25% extra time for colors blending
    }

    // Round to nearest 15 mins
    timeMins = Math.round(timeMins / 15) * 15;
    totalTimeMins += timeMins;

    // Cost estimate
    // Base cost based on time spent & artist hourly rate
    const hourFactor = timeMins / 60;
    let cost = Math.max(90, hourFactor * artist.rate); // Shop minimum applies
    totalCost += cost;

    return {
      id: tattoo.id,
      label,
      sizeInches,
      sizeCm,
      complexity,
      timeMins,
      cost,
    };
  });

  // Overall calculations
  const totalHours = Math.floor(totalTimeMins / 60);
  const remainingMins = totalTimeMins % 60;
  const timeString = `${totalHours > 0 ? `${totalHours}h ` : ''}${remainingMins}m`;

  // Pain index messages
  const painMessages = [
    'Virtually painless. Feels like a dull tickle or warm scratching.', // level 1
    'Very manageable. Moderate scratching sensation, ideal for beginners.', // level 2
    'Average pain. Sharp pinprick, easily managed with breathing.', // level 3
    'Spicy area! Sharp burning sensation, requires breaks and stamina.', // level 4
    'Intense zone. Heavy nerve endings, bone-rattling vibrations. Stay strong!' // level 5
  ];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-zinc-950 px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-400" />
          <h3 className="text-zinc-200 text-xs font-semibold uppercase tracking-wider">
            Estimate & Shop Guide
          </h3>
        </div>
      </div>

      {/* Main Details */}
      <div className="flex-1 p-5 overflow-y-auto space-y-6">
        {/* Pain Level Panel */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Anatomy Pain Rating
            </span>
            <div className="flex items-center gap-1 bg-rose-950/40 border border-rose-900/50 px-2 py-0.5 rounded text-[10px] text-rose-400 font-semibold uppercase">
              <Flame className="w-3 h-3 fill-rose-400" />
              Level {template.painLevel}/5
            </div>
          </div>
          
          {/* Pain bar */}
          <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-full rounded-full transition-all duration-300 ${
                  i < template.painLevel
                    ? 'bg-gradient-to-r from-orange-500 to-rose-600'
                    : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>

          <p className="text-[11px] text-zinc-400 leading-relaxed">
            {painMessages[template.painLevel - 1]}
          </p>
        </div>

        {/* Artist Tier Rate selection */}
        <div className="space-y-2.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Tattoo Artist Rate Tier
          </label>
          <div className="grid grid-cols-3 gap-2">
            {ARTIST_RATES.map((art, idx) => (
              <button
                key={art.level}
                onClick={() => setSelectedArtistIndex(idx)}
                className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                  selectedArtistIndex === idx
                    ? 'bg-indigo-600/15 border-indigo-500 text-indigo-400'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <span className="text-[10px] font-bold">{art.level}</span>
                <span className="text-xs font-mono font-bold mt-1">${art.rate}/hr</span>
              </button>
            ))}
          </div>
          <p className="text-[9px] text-zinc-500 font-medium">
            * {artist.desc}
          </p>
        </div>

        {/* Individual Tattoos breakdown */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Element Breakdown
          </label>
          <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
            {tattooDetails.map((det) => (
              <div
                key={det.id}
                className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-semibold text-zinc-300 truncate max-w-[130px]">
                    {det.label}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    {det.sizeInches}" x {det.sizeInches}" ({det.sizeCm} cm)
                  </span>
                </div>
                <div className="flex items-center gap-4 text-right text-xs">
                  <div className="flex items-center gap-1 text-zinc-400">
                    <Clock className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{det.timeMins}m</span>
                  </div>
                  <span className="font-semibold text-zinc-200 font-mono">${Math.round(det.cost)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total Summary */}
        <div className="pt-4 border-t border-zinc-800 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400">
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-semibold">Total Session</span>
                <span className="text-sm font-bold text-zinc-200 font-mono">{timeString}</span>
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                <DollarSign className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-semibold">Estimate Price</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">
                  ${Math.round(totalCost)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-indigo-950/20 border border-indigo-900/30 p-3 rounded-xl flex gap-2">
            <ShieldAlert className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
            <p className="text-[10px] text-zinc-400 leading-normal">
              Estimates are typical guidelines based on artist tier hourly rates and shop minimum fees ($90). Actual prices may vary depending on coloring technique, body placement contours, skin stretch, and custom detailing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
