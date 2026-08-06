'use client';
import React, { useState, useRef, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Props {
  imageUrl: string;
  isDuplicate: boolean;
}

export default function ImageViewer({ imageUrl, isDuplicate }: Props) {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const clampZoom = (z: number) => Math.min(Math.max(z, 0.5), 5);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setZoom(z => clampZoom(z - e.deltaY * 0.001));
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  }, [offset]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isPanning) return;
    setOffset({
      x: panStart.current.ox + (e.clientX - panStart.current.x),
      y: panStart.current.oy + (e.clientY - panStart.current.y),
    });
  }, [isPanning]);

  const handleMouseUp = useCallback(() => setIsPanning(false), []);

  const resetView = () => { setZoom(1); setOffset({ x: 0, y: 0 }); };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border shrink-0">
        <span className="text-xs text-muted-foreground">Image Preview</span>
        <div className="ml-auto flex items-center gap-1">
          <button onClick={() => setZoom(z => clampZoom(z - 0.25))} className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors" aria-label="Zoom out">
            <Icon name="MinusIcon" size={14} variant="outline" className="text-muted-foreground" />
          </button>
          <span className="text-xs text-mono text-muted-foreground w-10 text-center">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(z => clampZoom(z + 0.25))} className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors" aria-label="Zoom in">
            <Icon name="PlusIcon" size={14} variant="outline" className="text-muted-foreground" />
          </button>
          <button onClick={resetView} className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors ml-1" aria-label="Reset view">
            <Icon name="ArrowsPointingInIcon" size={14} variant="outline" className="text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        className="flex-1 overflow-hidden relative"
        style={{ cursor: isPanning ? 'grabbing' : 'grab' }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`, transformOrigin: 'center', transition: isPanning ? 'none' : 'transform 0.1s ease' }}
        >
          <AppImage
            src={imageUrl}
            alt="Uploaded invoice document for review and data extraction"
            width={500}
            height={700}
            className="max-w-none rounded-lg shadow-2xl"
            unoptimized
          />
        </div>

        {/* Duplicate badge */}
        {isDuplicate && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-danger/20 border border-danger/40">
            <Icon name="ExclamationCircleIcon" size={14} variant="solid" className="text-danger" />
            <span className="text-xs font-semibold text-danger">Duplicate Detected</span>
          </div>
        )}
      </div>
    </div>
  );
}