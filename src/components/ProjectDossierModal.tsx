import { useEffect, useState } from 'react';
import { ArrowRight, SlidersHorizontal, X } from 'lucide-react';
import { ArchitecturalProject } from '../data/studioData';
import { ArchitecturalSceneArtwork } from './ArchitecturalSceneCard';

interface ProjectDossierModalProps {
  project: ArchitecturalProject | null;
  onClose: () => void;
  onRequestSimilar: (project: ArchitecturalProject) => void;
}

export function ProjectDossierModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectDossierModalProps) {
  const [revealPercent, setRevealPercent] = useState<number>(68);

  useEffect(() => {
    setRevealPercent(68);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-[#FAF7F2] text-[#171411] border border-[#DDD4C4] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E5DDD0]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6155]">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.areaSqFt.toLocaleString('en-IN')} sq.ft</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>
            <h3 id="dossier-title" className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#171411]">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="p-2 rounded-lg border border-[#DDD4C4] text-[#171411] hover:bg-[#EFE9DF] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 max-h-[84vh] overflow-y-auto">
          {/* Interactive Before / After Spatial Comparison */}
          <div className="space-y-2.5">
            <div className="relative h-[240px] sm:h-[310px] w-full rounded-xl overflow-hidden border border-[#DDD4C4] bg-[#1A1510]">
              {/* After layer (Full finished render) */}
              <div className="absolute inset-0">
                <ArchitecturalSceneArtwork project={project} mode="after" />
              </div>

              {/* Before layer clipped to left percentage */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - revealPercent}% 0 0)` }}
              >
                <ArchitecturalSceneArtwork project={project} mode="before" />
              </div>

              {/* Divider line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#FAF7F2] pointer-events-none"
                style={{ left: `${revealPercent}%` }}
              />

              {/* Subtle Labels */}
              <div className="absolute bottom-3 left-3 rounded-md bg-[#171411]/85 px-2.5 py-1 text-[11px] font-mono text-[#E5DDD0]">
                Before: Raw Shell
              </div>
              <div className="absolute bottom-3 right-3 rounded-md bg-[#171411]/85 px-2.5 py-1 text-[11px] font-mono text-[#E6BA66]">
                After: IshanKon Finish
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 text-xs text-[#5B5247]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#B5812D]" aria-hidden="true" />
                <label htmlFor="before-after-slider" className="font-medium">
                  Spatial Transformation Comparison
                </label>
              </div>
              <div className="flex items-center gap-3 sm:w-64">
                <span className="text-xs font-mono tabular-nums text-[#6B6155] w-10">
                  {revealPercent}%
                </span>
                <input
                  id="before-after-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={revealPercent}
                  onChange={(e) => setRevealPercent(Number(e.target.value))}
                  className="w-full accent-[#B5812D] cursor-pointer"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5B5247] bg-[#F2EDE4] rounded-xl p-3.5">
              <div>
                <span className="font-semibold text-[#171411]">Site Condition: </span>
                {project.beforeNotes}
              </div>
              <div>
                <span className="font-semibold text-[#171411]">Executed Intervention: </span>
                {project.afterNotes}
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-3 gap-4 border-y border-[#E5DDD0] py-4">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-xl sm:text-2xl font-medium tabular-nums text-[#171411]">
                  {m.value}
                </div>
                <div className="mt-0.5 text-xs text-[#6B6155]">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Spatial Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#6B6155]">Architectural Brief & Challenge</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#2C2620]">{project.challenge}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#6B6155]">IshanKon Execution & Outcome</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#2C2620]">{project.outcome}</p>
            </div>
          </div>

          {/* Curated Material Specifications */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E5DDD0]">
            <div>
              <div className="text-xs font-semibold text-[#6B6155]">Specified Material Palette</div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#171411]">
                {project.materials.map((mat, i) => (
                  <span key={mat} className="inline-flex items-center gap-3">
                    <span>{mat}</span>
                    {i < project.materials.length - 1 && (
                      <span className="text-[#B5812D]" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171411] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#2F2821] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Commission Similar Space</span>
              <ArrowRight className="w-4 h-4 text-[#E6BA66]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
