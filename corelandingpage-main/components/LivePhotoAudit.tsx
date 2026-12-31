import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  analyzeSandboxImage,
  APP_LINKS,
  MAX_SANDBOX_FILE_BYTES,
  readFileAsDataUrl,
  SANDBOX_PRESETS,
  SandboxAnalyzeResult,
  SandboxPresetId,
  SandboxRateLimitError,
} from '../lib/coreApi';

export const LivePhotoAudit: React.FC = () => {
  const [preset, setPreset] = useState<SandboxPresetId>('general');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [result, setResult] = useState<SandboxAnalyzeResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const runAnalysis = async (dataUrl: string, selectedPreset: SandboxPresetId) => {
    setLoading(true);
    setError(null);
    setIsRateLimited(false);
    try {
      const response = await analyzeSandboxImage(dataUrl, selectedPreset);
      setResult(response);
    } catch (err) {
      if (err instanceof SandboxRateLimitError) {
        setIsRateLimited(true);
        setError(err.message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Unable to analyze image right now. Please try again.');
      }
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFile = async (file: File) => {
    setError(null);
    setIsRateLimited(false);

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (JPG, PNG, or WebP).');
      return;
    }

    if (file.size > MAX_SANDBOX_FILE_BYTES) {
      setError(
        'Image exceeds the 4 MB sandbox limit. Create a free account to analyze images up to 10 MB and videos up to 50 MB.'
      );
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setPreviewUrl(dataUrl);
      setFileName(file.name);
      await runAnalysis(dataUrl, preset);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load image.');
    }
  };

  const handlePresetChange = (nextPreset: SandboxPresetId) => {
    setPreset(nextPreset);
    if (previewUrl && !loading) {
      void runAnalysis(previewUrl, nextPreset);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleFile(file);
    }
  };

  const handleReset = () => {
    setPreviewUrl(null);
    setFileName('');
    setResult(null);
    setError(null);
    setIsRateLimited(false);
  };

  return (
    <section
      id="sandbox"
      className="py-20 md:py-28 px-4 sm:px-6 bg-white border-b border-[#E4E4E7]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E8E3E] mb-3">
            Live Photo Audit
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] mb-4">
            Try CORE on a real photo
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Pick an industry preset and drop any real photo to see live object detection, scene reasoning, and an automated audit scorecard.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-[#F8F9FA] border border-[#E4E4E7] rounded-2xl p-6 sm:p-8">
          {/* Preset Selector Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Audit preset">
              {SANDBOX_PRESETS.map((item) => {
                const active = preset === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handlePresetChange(item.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 border ${
                      active
                        ? 'bg-[#0F172A] text-white border-[#0F172A]'
                        : 'bg-white text-slate-700 border-[#E4E4E7] hover:border-slate-300 hover:text-[#0F172A]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {previewUrl && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm font-medium text-slate-700 hover:text-[#0F172A] transition-colors duration-150"
                >
                  Upload another
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-sm font-medium text-slate-500 hover:text-[#0F172A] transition-colors duration-150"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleInputChange}
            className="sr-only"
            aria-label="Upload photo for live audit"
          />

          {/* Pre-Upload Clean Dropzone */}
          {!previewUrl ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              role="button"
              tabIndex={0}
              className={`bg-white border border-dashed rounded-xl py-14 px-6 text-center cursor-pointer transition-colors duration-200 ${
                isDragging
                  ? 'border-[#34A853] bg-[#34A853]/[0.03]'
                  : 'border-[#D4D4D8] hover:border-slate-400'
              }`}
            >
              <div className="w-11 h-11 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center mx-auto mb-4 text-slate-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                  />
                </svg>
              </div>
              <p className="text-base font-semibold text-[#0F172A] mb-1.5">
                Drop any site, shelf, CCTV, or inspection photo — no signup required
              </p>
              <p className="text-sm text-slate-500">
                Click to browse or drag and drop · JPG, PNG, WebP up to 4 MB
              </p>
            </div>
          ) : (
            /* Uploaded Photo + Live Result */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Photo + Understated Hairline Bounding Boxes */}
              <div className="lg:col-span-7 bg-white border border-[#E4E4E7] rounded-xl p-3">
                <div className="relative w-full overflow-hidden rounded-lg bg-[#F4F4F5]">
                  <img
                    src={previewUrl}
                    alt={fileName || 'Uploaded audit photo'}
                    className="w-full h-auto block"
                  />

                  {!loading &&
                    result?.objects.map((obj, idx) => {
                      const [x1, y1, x2, y2] = obj.bbox || [0, 0, 0, 0];
                      const left = Math.max(0, Math.min(1, x1)) * 100;
                      const top = Math.max(0, Math.min(1, y1)) * 100;
                      const width = Math.max(0, Math.min(1, x2) - Math.max(0, x1)) * 100;
                      const height = Math.max(0, Math.min(1, y2) - Math.max(0, y1)) * 100;
                      if (width <= 0 || height <= 0) return null;

                      return (
                        <div
                          key={obj.id || `${obj.label}-${idx}`}
                          style={{
                            left: `${left}%`,
                            top: `${top}%`,
                            width: `${width}%`,
                            height: `${height}%`,
                          }}
                          className="absolute border border-[#1E8E3E] bg-[#34A853]/[0.06] pointer-events-none"
                        >
                          <span className="absolute -top-5 left-0 max-w-[180px] truncate bg-[#0F172A]/90 text-white text-[11px] font-mono px-1.5 py-0.5 rounded-sm leading-tight">
                            {obj.label} {Math.round((obj.confidence ?? 0) * 100)}%
                          </span>
                        </div>
                      );
                    })}

                  {loading && (
                    <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px] flex items-center justify-center">
                      <div className="inline-flex items-center gap-3 bg-white border border-[#E4E4E7] rounded-lg px-4 py-2.5 shadow-sm">
                        <span className="w-4 h-4 rounded-full border-2 border-slate-200 border-t-[#1E8E3E] animate-spin" />
                        <span className="text-sm font-medium text-[#0F172A]">
                          Analyzing photo...
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 mt-2.5 px-1">
                  <span className="truncate max-w-[60%] font-mono">{fileName}</span>
                  <span className="font-mono tabular-nums">
                    {result
                      ? `${result.objects.length} detected${
                          typeof result.elapsed_ms === 'number'
                            ? ` · ${(result.elapsed_ms / 1000).toFixed(1)}s`
                            : ''
                        }`
                      : loading
                      ? 'Running inference'
                      : ''}
                  </span>
                </div>
              </div>

              {/* Right Analysis Summary */}
              <div className="lg:col-span-5 bg-white border border-[#E4E4E7] rounded-xl p-6 space-y-5">
                {loading && (
                  <div className="space-y-3 py-4">
                    <div className="h-4 w-32 bg-[#F4F4F5] rounded" />
                    <div className="h-3 w-full bg-[#F4F4F5] rounded" />
                    <div className="h-3 w-5/6 bg-[#F4F4F5] rounded" />
                    <div className="h-16 w-full bg-[#F4F4F5] rounded-lg mt-4" />
                  </div>
                )}

                {!loading && result && (
                  <>
                    {/* Scorecard */}
                    {result.scorecard && (
                      <div className="flex items-center justify-between pb-4 border-b border-[#E4E4E7]">
                        <div>
                          <p className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                            Audit Scorecard
                          </p>
                          <div className="flex items-baseline gap-2 tabular-nums">
                            <span className="text-3xl font-bold text-[#0F172A]">
                              {result.scorecard.score}
                            </span>
                            <span className="text-sm text-slate-500">/ 100</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="inline-block px-3 py-1 rounded-md text-sm font-semibold bg-[#F4F4F5] border border-[#E4E4E7] text-[#0F172A]">
                            Grade {result.scorecard.grade}
                          </span>
                          {result.scorecard.risk_level && (
                            <p className="text-xs text-slate-500 capitalize mt-1">
                              {result.scorecard.risk_level} risk
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Scene Description */}
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">
                        Scene Analysis
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {result.scene_description}
                      </p>
                    </div>

                    {/* Action Items */}
                    {result.scorecard?.action_items && result.scorecard.action_items.length > 0 && (
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">
                          Recommended Actions
                        </p>
                        <ul className="space-y-2">
                          {result.scorecard.action_items.slice(0, 3).map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#1E8E3E] mt-1.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
                      {typeof result.sandbox_remaining === 'number' ? (
                        <span className="text-xs font-mono text-slate-500 tabular-nums">
                          {result.sandbox_remaining} free runs remaining this hour
                        </span>
                      ) : (
                        <span />
                      )}
                      <a
                        href={APP_LINKS.signup}
                        className="text-sm font-semibold text-[#1E8E3E] hover:text-[#166d2e] transition-colors duration-150"
                      >
                        Open full workspace &amp; video audits →
                      </a>
                    </div>
                  </>
                )}

                {!loading && !result && !error && (
                  <p className="text-sm text-slate-500">
                    Select a preset above to run a live audit on this photo.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Error / 429 Notice */}
          {error && (
            <div className="mt-4 bg-white border border-[#E4E4E7] rounded-xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-slate-700">{error}</p>
              <a
                href={APP_LINKS.signup}
                className="text-sm font-semibold text-[#1E8E3E] hover:text-[#166d2e] whitespace-nowrap transition-colors duration-150"
              >
                {isRateLimited ? 'Create a free account →' : 'Open full workspace →'}
              </a>
            </div>
          )}

          {/* Footer Link Row */}
          {!previewUrl && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
              <span>Need video tracking, batch inspection (30 photos), or PDF exports?</span>
              <a
                href={APP_LINKS.signup}
                className="font-semibold text-[#1E8E3E] hover:text-[#166d2e] transition-colors duration-150"
              >
                Open full workspace &amp; video audits →
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
};
