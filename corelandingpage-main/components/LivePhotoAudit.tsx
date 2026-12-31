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
      className="py-16 md:py-24 px-5 sm:px-8 bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-6xl mx-auto"
      >
        {/* Centered Editorial Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-[2.5rem] font-medium tracking-[-0.03em] leading-[1.12] text-[#0B0D0F] mb-4 text-balance">
            Try CORE on a real photo
          </h2>
          <p className="text-base sm:text-[1.0625rem] text-[#52525B] leading-[1.65] font-normal">
            Choose an industry preset and drop any real photo to inspect live object detection, scene reasoning, and an automated audit scorecard.
          </p>
        </div>

        {/* Double-Bezel Studio Gallery Container */}
        <div className="rounded-[28px] bg-[#F7F7F8] p-2.5 sm:p-3.5 border border-black/[0.05]">
          <div className="rounded-[20px] bg-white border border-black/[0.06] p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_12px_32px_rgba(0,0,0,0.03)]">
            {/* Preset Selector Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div
                className="flex flex-wrap items-center gap-2"
                role="radiogroup"
                aria-label="Audit preset"
              >
                {SANDBOX_PRESETS.map((item) => {
                  const active = preset === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => handlePresetChange(item.id)}
                      className={`px-4 py-2 rounded-full text-[13px] sm:text-sm font-medium transition-colors duration-150 ${
                        active
                          ? 'bg-[#0B0D0F] text-white'
                          : 'bg-[#F4F4F5] text-[#52525B] hover:bg-[#EAEAEF] hover:text-[#0B0D0F]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {previewUrl && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-full bg-[#F4F4F5] hover:bg-[#E8E8EC] text-[#0B0D0F] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150"
                  >
                    Upload another
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full px-3 py-1.5 text-xs font-medium text-[#52525B] hover:text-[#0B0D0F] transition-colors duration-150"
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

            {/* Pre-Upload Serene Dropzone */}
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
                className={`rounded-[16px] border border-dashed py-16 px-6 text-center cursor-pointer transition-colors duration-200 ${
                  isDragging
                    ? 'border-[#15803D] bg-[#10B981]/[0.04]'
                    : 'border-black/[0.14] hover:border-black/[0.3] bg-[#FAFAFB]'
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-center justify-center mx-auto mb-5 text-[#0B0D0F]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.65"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                    />
                  </svg>
                </div>
                <p className="text-[15px] font-medium text-[#0B0D0F] mb-1.5">
                  Drop any site, shelf, CCTV, or inspection photo — no signup required
                </p>
                <p className="text-sm text-[#52525B]">
                  Click to browse or drag and drop · JPG, PNG, WebP up to 4 MB
                </p>
              </div>
            ) : (
              /* Uploaded Photo + Live Result */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Photo + Hairline Bounding Boxes */}
                <div className="lg:col-span-7 rounded-[16px] bg-[#F7F7F8] border border-black/[0.06] p-2.5">
                  <div className="relative w-full overflow-hidden rounded-[12px] bg-[#F4F4F5]">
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
                            className="absolute border border-[#10B981] bg-[#10B981]/[0.07] pointer-events-none"
                          >
                            <span className="absolute -top-5 left-0 max-w-[180px] truncate bg-[#0B0D0F]/90 text-white text-[11px] font-mono px-1.5 py-0.5 rounded-[4px] leading-tight">
                              {obj.label} {Math.round((obj.confidence ?? 0) * 100)}%
                            </span>
                          </div>
                        );
                      })}

                    {loading && (
                      <div className="absolute inset-0 bg-white/80 backdrop-blur-[3px] flex items-center justify-center">
                        <div className="inline-flex items-center gap-3 rounded-full bg-white border border-black/[0.08] px-4 py-2 shadow-sm">
                          <span className="w-4 h-4 rounded-full border-2 border-black/10 border-t-[#0B0D0F] animate-spin" />
                          <span className="text-sm font-medium text-[#0B0D0F]">
                            Analyzing photo...
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#71717A] mt-2.5 px-1.5">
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
                <div className="lg:col-span-5 rounded-[16px] bg-[#FAFAFB] border border-black/[0.06] p-6 space-y-6">
                  {loading && (
                    <div className="space-y-3 py-4">
                      <div className="h-4 w-28 bg-black/[0.06] rounded-full" />
                      <div className="h-3 w-full bg-black/[0.05] rounded-full" />
                      <div className="h-3 w-5/6 bg-black/[0.05] rounded-full" />
                      <div className="h-20 w-full bg-black/[0.04] rounded-xl mt-4" />
                    </div>
                  )}

                  {!loading && result && (
                    <>
                      {/* Scorecard */}
                      {result.scorecard && (
                        <div className="flex items-center justify-between pb-5 border-b border-black/[0.06]">
                          <div>
                            <p className="text-xs font-medium text-[#71717A] mb-1">
                              Audit scorecard
                            </p>
                            <div className="flex items-baseline gap-1.5 tabular-nums">
                              <span className="text-[2rem] font-medium tracking-[-0.03em] text-[#0B0D0F] leading-none">
                                {result.scorecard.score}
                              </span>
                              <span className="text-sm text-[#71717A]">/ 100</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-medium bg-white border border-black/[0.08] text-[#0B0D0F]">
                              Grade {result.scorecard.grade}
                            </span>
                            {result.scorecard.risk_level && (
                              <p className="text-xs text-[#71717A] capitalize mt-1.5">
                                {result.scorecard.risk_level} risk
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Scene Description */}
                      <div>
                        <p className="text-xs font-medium text-[#71717A] mb-2">
                          Scene analysis
                        </p>
                        <p className="text-sm text-[#52525B] leading-[1.65]">
                          {result.scene_description}
                        </p>
                      </div>

                      {/* Action Items */}
                      {result.scorecard?.action_items && result.scorecard.action_items.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-[#71717A] mb-2.5">
                            Recommended actions
                          </p>
                          <ul className="space-y-2.5">
                            {result.scorecard.action_items.slice(0, 3).map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm text-[#52525B] leading-[1.55]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] mt-2 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                        {typeof result.sandbox_remaining === 'number' ? (
                          <span className="text-xs font-mono text-[#71717A] tabular-nums">
                            {result.sandbox_remaining} free runs remaining this hour
                          </span>
                        ) : (
                          <span />
                        )}
                        <a
                          href={APP_LINKS.signup}
                          className="text-sm font-medium text-[#15803D] hover:text-[#166534] transition-colors duration-150"
                        >
                          Open full workspace &amp; video audits →
                        </a>
                      </div>
                    </>
                  )}

                  {!loading && !result && !error && (
                    <p className="text-sm text-[#52525B] leading-[1.65]">
                      Select a preset above to run a live audit on this photo.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Error / 429 Notice */}
            {error && (
              <div className="mt-5 rounded-[14px] bg-[#FAFAFB] border border-black/[0.08] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-[#52525B]">{error}</p>
                <a
                  href={APP_LINKS.signup}
                  className="text-sm font-medium text-[#15803D] hover:text-[#166534] whitespace-nowrap transition-colors duration-150"
                >
                  {isRateLimited ? 'Create a free account →' : 'Open full workspace →'}
                </a>
              </div>
            )}

            {/* Quiet Footer Link Row */}
            {!previewUrl && (
              <div className="mt-6 pt-5 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 text-sm text-[#52525B]">
                <span>Need video tracking, batch inspection (30 photos), or PDF exports?</span>
                <a
                  href={APP_LINKS.signup}
                  className="font-medium text-[#15803D] hover:text-[#166534] transition-colors duration-150"
                >
                  Open full workspace &amp; video audits →
                </a>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
