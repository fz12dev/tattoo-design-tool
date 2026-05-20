import React, { useRef, useState } from 'react';
import { Trash2, RotateCw, RefreshCw, Copy } from 'lucide-react';
import { bodyTemplates } from '../data/bodyTemplates';
import { flashArtLibrary } from '../data/flashArt';

export interface ActiveTattoo {
  id: string;
  type: 'flash' | 'text' | 'uploaded';
  flashId?: string;
  text?: string;
  fontFamily?: string;
  x: number; // X position in 500px virtual canvas coord
  y: number; // Y position in 600px virtual canvas coord
  width: number; // width in pixels
  height: number; // height in pixels
  rotation: number; // in degrees
  opacity: number; // 0.1 to 1.0
  colorMode: 'color' | 'black' | 'stencil' | 'custom';
  customColor: string;
  flipped: boolean;
  blendMode: 'multiply' | 'normal' | 'screen' | 'overlay';
  uploadedSrc?: string;
}

interface TattooCanvasProps {
  bodyTemplateId: string;
  skinColor: string;
  activeTattoos: ActiveTattoo[];
  selectedTattooId: string | null;
  onSelectTattoo: (id: string | null) => void;
  onUpdateTattoo: (id: string, updates: Partial<ActiveTattoo>) => void;
  onDeleteTattoo: (id: string) => void;
  onDuplicateTattoo: (id: string) => void;
  showAnatomyLines: boolean;
  anatomyLinesOpacity: number;
}

export default function TattooCanvas({
  bodyTemplateId,
  skinColor,
  activeTattoos,
  selectedTattooId,
  onSelectTattoo,
  onUpdateTattoo,
  onDeleteTattoo,
  onDuplicateTattoo,
  showAnatomyLines,
  anatomyLinesOpacity,
}: TattooCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeTemplate = bodyTemplates.find((t) => t.id === bodyTemplateId) || bodyTemplates[0];

  // Dragging, scaling, rotating state
  const [interactionState, setInteractionState] = useState<{
    type: 'idle' | 'drag' | 'scale' | 'rotate';
    tattooId: string;
    startPointerX: number;
    startPointerY: number;
    startTattooX: number;
    startTattooY: number;
    startWidth: number;
    startHeight: number;
    startRotation: number;
    centerX: number;
    centerY: number;
    startDist: number;
    startAngle: number;
  } | null>(null);

  // Compute color values based on skinColor selection
  const outlineColor = showAnatomyLines ? '#2d1810' : 'transparent';
  const shadowColor = '#1a0d00';

  // Helper to calculate distance and angle from tattoo center
  const getPointerPos = (e: PointerEvent | React.PointerEvent<any>) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    // Convert client coords to virtual canvas 500x600 space
    const x = ((e.clientX - rect.left) / rect.width) * 500;
    const y = ((e.clientY - rect.top) / rect.height) * 600;
    return { x, y };
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    tattoo: ActiveTattoo,
    mode: 'drag' | 'scale' | 'rotate'
  ) => {
    e.stopPropagation();
    onSelectTattoo(tattoo.id);

    const pointer = getPointerPos(e);
    const centerX = tattoo.x;
    const centerY = tattoo.y;
    const dx = pointer.x - centerX;
    const dy = pointer.y - centerY;
    const startDist = Math.sqrt(dx * dx + dy * dy);
    const startAngle = Math.atan2(dy, dx);

    setInteractionState({
      type: mode,
      tattooId: tattoo.id,
      startPointerX: pointer.x,
      startPointerY: pointer.y,
      startTattooX: tattoo.x,
      startTattooY: tattoo.y,
      startWidth: tattoo.width,
      startHeight: tattoo.height,
      startRotation: tattoo.rotation,
      centerX,
      centerY,
      startDist,
      startAngle,
    });

    // Set pointer capture to capture move events outside the component
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactionState) return;
    e.stopPropagation();

    const pointer = getPointerPos(e);
    const { type, tattooId, startPointerX, startPointerY, startTattooX, startTattooY, startWidth, startHeight, startRotation, centerX, centerY, startDist, startAngle } = interactionState;

    if (type === 'drag') {
      const dx = pointer.x - startPointerX;
      const dy = pointer.y - startPointerY;
      // Clamp values so tattoo doesn't slide completely off canvas
      const newX = Math.max(-50, Math.min(550, startTattooX + dx));
      const newY = Math.max(-50, Math.min(650, startTattooY + dy));
      onUpdateTattoo(tattooId, { x: newX, y: newY });
    } else if (type === 'scale') {
      const dx = pointer.x - centerX;
      const dy = pointer.y - centerY;
      const currentDist = Math.sqrt(dx * dx + dy * dy);
      
      // Calculate scaling factor
      const ratio = startDist > 0 ? currentDist / startDist : 1;
      
      // Enforce min and max scale sizes (min 30px, max 450px)
      const newWidth = Math.max(30, Math.min(450, startWidth * ratio));
      // Keep aspect ratio
      const aspectRatio = startHeight / startWidth;
      const newHeight = newWidth * aspectRatio;

      onUpdateTattoo(tattooId, {
        width: newWidth,
        height: newHeight,
      });
    } else if (type === 'rotate') {
      const dx = pointer.x - centerX;
      const dy = pointer.y - centerY;
      const currentAngle = Math.atan2(dy, dx);
      
      // Convert to degrees
      const angleDiff = ((currentAngle - startAngle) * 180) / Math.PI;
      const newRotation = (startRotation + angleDiff) % 360;

      onUpdateTattoo(tattooId, {
        rotation: newRotation,
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactionState) {
      e.stopPropagation();
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch (err) {
        // ignore if element is unmounted or reference lost
      }
      setInteractionState(null);
    }
  };

  const renderTattooContent = (tattoo: ActiveTattoo) => {
    if (tattoo.type === 'flash') {
      const flash = flashArtLibrary.find((f) => f.id === tattoo.flashId);
      if (!flash) return null;

      // Color scheme processing
      if (tattoo.colorMode === 'color') {
        return (
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            dangerouslySetInnerHTML={{ __html: flash.colorSvg }}
          />
        );
      } else {
        // Outline / Black / Stencil / Custom Mode
        let color = '#000000';
        if (tattoo.colorMode === 'stencil') {
          color = '#3b4ba6'; // Classic purple-blue tattoo stencil ink
        } else if (tattoo.colorMode === 'custom') {
          color = tattoo.customColor;
        }

        return (
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            style={{ color }}
            dangerouslySetInnerHTML={{ __html: flash.outlineSvg }}
          />
        );
      }
    } else if (tattoo.type === 'text') {
      let color = '#000000';
      if (tattoo.colorMode === 'stencil') {
        color = '#3b4ba6';
      } else if (tattoo.colorMode === 'custom') {
        color = tattoo.customColor;
      }

      return (
        <div
          className="w-full h-full flex items-center justify-center break-words leading-tight text-center select-none"
          style={{
            fontFamily: tattoo.fontFamily,
            color,
            fontSize: `${tattoo.width * 0.15}px`, // Scaled text font size
            fontWeight: 'bold',
          }}
        >
          {tattoo.text}
        </div>
      );
    } else if (tattoo.type === 'uploaded' && tattoo.uploadedSrc) {
      // Apply filters if needed for custom uploaded files (like stencil blue/purple)
      const filterStyle: React.CSSProperties = {};
      if (tattoo.colorMode === 'stencil') {
        // SVG Color matrix filter or css filter to tint uploaded photo/logo
        // We can simulate stencil with opacity and contrast or simple drop shadow tinting
        filterStyle.filter = 'contrast(200%) grayscale(100%) sepia(100%) hue-rotate(200deg) saturate(300%)';
      } else if (tattoo.colorMode === 'black') {
        filterStyle.filter = 'grayscale(100%) contrast(150%) brightness(80%)';
      } else if (tattoo.colorMode === 'custom') {
        // Roughly colorize via overlay filter
        filterStyle.filter = `drop-shadow(0 0 0 ${tattoo.customColor}) brightness(80%)`;
      }

      return (
        <img
          src={tattoo.uploadedSrc}
          alt="Uploaded tattoo"
          className="w-full h-full object-contain pointer-events-none"
          style={filterStyle}
        />
      );
    }
    return null;
  };

  // Close selection when clicking body template background
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || e.target === containerRef.current) {
      onSelectTattoo(null);
    }
  };

  // Convert SVG string to render correctly inline
  const rawSvgData = activeTemplate.render(skinColor, outlineColor, shadowColor);

  return (
    <div className="relative w-full max-w-[450px] mx-auto select-none bg-slate-100 rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-700/10" id="tattoo-workspace-canvas">
      {/* Outer Info overlay */}
      <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg z-20 text-[11px] text-zinc-300 pointer-events-none font-mono">
        <span className="font-semibold text-zinc-100 uppercase">{activeTemplate.name}</span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span>Pain:</span>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${
                  i < activeTemplate.painLevel
                    ? 'bg-rose-500 shadow-sm shadow-rose-500/50'
                    : 'bg-zinc-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full aspect-5/6 cursor-crosshair overflow-hidden touch-none"
        onClick={handleCanvasClick}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* Render body vector background */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          viewBox="0 0 500 600"
          style={{
            color: outlineColor,
          }}
        >
          {/* We inject the custom rendering output */}
          <g
            style={{ opacity: showAnatomyLines ? 1 : 0.8 }}
            dangerouslySetInnerHTML={{
              __html: rawSvgData
                .replace(
                  `stroke="${outlineColor}"`,
                  `stroke="${outlineColor}" stroke-opacity="${anatomyLinesOpacity}"`
                )
                .replace(
                  /opacity="0.35"/g,
                  `opacity="${anatomyLinesOpacity * 0.7}"`
                )
                .replace(
                  /opacity="0.25"/g,
                  `opacity="${anatomyLinesOpacity * 0.5}"`
                )
                .replace(
                  /opacity="0.2"/g,
                  `opacity="${anatomyLinesOpacity * 0.4}"`
                )
                .replace(
                  /opacity="0.3"/g,
                  `opacity="${anatomyLinesOpacity * 0.6}"`
                ),
            }}
          />
        </svg>

        {/* Grid Overlay option */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Active Tattoos Container */}
        {activeTattoos.map((tattoo, index) => {
          const isSelected = selectedTattooId === tattoo.id;

          // Compute style transforms
          const transformStyles: React.CSSProperties = {
            position: 'absolute',
            left: `${tattoo.x}px`,
            top: `${tattoo.y}px`,
            width: `${tattoo.width}px`,
            height: `${tattoo.height}px`,
            transform: `translate(-50%, -50%) rotate(${tattoo.rotation}deg) scaleX(${
              tattoo.flipped ? -1 : 1
            })`,
            opacity: tattoo.opacity,
            mixBlendMode: tattoo.blendMode,
            zIndex: index + 10,
            touchAction: 'none',
          };

          return (
            <div
              key={tattoo.id}
              style={transformStyles}
              onPointerDown={(e) => handlePointerDown(e, tattoo, 'drag')}
              className={`group select-none cursor-grab active:cursor-grabbing ${
                isSelected ? 'ring-2 ring-indigo-500 ring-offset-1 rounded-sm' : ''
              }`}
            >
              {/* Inner Tattoo Graphic */}
              <div className="w-full h-full relative">
                {renderTattooContent(tattoo)}
              </div>

              {/* Transformation Overlay & Handles (Only when selected) */}
              {isSelected && (
                <>
                  {/* Selector border box */}
                  <div className="absolute -inset-1 border border-dashed border-indigo-500 pointer-events-none" />

                  {/* Top Rotate Handle */}
                  <div
                    onPointerDown={(e) => handlePointerDown(e, tattoo, 'rotate')}
                    className="absolute -top-7 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-indigo-600 border-2 border-white shadow-md flex items-center justify-center cursor-alias text-white hover:bg-indigo-700 active:scale-95 transition-transform"
                    title="Rotate"
                  >
                    <RotateCw className="w-3.5 h-3.5 pointer-events-none" />
                  </div>

                  {/* Bottom-Right Scale Handle */}
                  <div
                    onPointerDown={(e) => handlePointerDown(e, tattoo, 'scale')}
                    className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-indigo-600 border-2 border-white shadow-md flex items-center justify-center cursor-se-resize text-white hover:bg-indigo-700 active:scale-95 transition-transform"
                    title="Resize"
                  >
                    <RefreshCw className="w-3 h-3 pointer-events-none" />
                  </div>

                  {/* Top-Right Delete Action */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteTattoo(tattoo.id);
                    }}
                    className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-rose-600 border-2 border-white shadow-md flex items-center justify-center text-white hover:bg-rose-700 active:scale-95 transition-transform cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3 pointer-events-none" />
                  </button>

                  {/* Bottom-Left Duplicate Action */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicateTattoo(tattoo.id);
                    }}
                    className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-emerald-600 border-2 border-white shadow-md flex items-center justify-center text-white hover:bg-emerald-700 active:scale-95 transition-transform cursor-pointer"
                    title="Duplicate"
                  >
                    <Copy className="w-3 h-3 pointer-events-none" />
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
