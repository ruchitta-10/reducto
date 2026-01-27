"use client";

import {
  VolumeX,
  Monitor,
  Clock,
  ChevronDown,
  Diamond,
  Weight,
  FileType,
} from "lucide-react";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { CompressionOptions } from "../hooks/use-video-compression";

interface VideoCompressorSettingsProps {
  options: CompressionOptions;
  updateOption: <K extends keyof CompressionOptions>(
    key: K,
    value: CompressionOptions[K],
  ) => void;
  onCompress: () => void;
  canCompress: boolean;
  isCompressing: boolean;
}

export function VideoCompressorSettings({
  options,
  updateOption,
  onCompress,
  canCompress,
  isCompressing,
}: VideoCompressorSettingsProps) {
  const qualityPresets = [
    { label: "Original", value: 100 },
    { label: "Balanced", value: 60 },
    { label: "Small", value: 30 },
  ];

  const activePreset = qualityPresets.reduce((prev, curr) =>
    Math.abs(curr.value - options.qualityValue) <
    Math.abs(prev.value - options.qualityValue)
      ? curr
      : prev,
  );

  return (
    <div className="lg:col-span-5">
      <div className="glass-card rounded-[32px] p-6 text-white space-y-8 sticky top-8">
        {/* Visual Quality Selector */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-white/50 pl-1">
            Quality Profile
          </label>
          <div className="grid grid-cols-3 bg-black/40 p-1 rounded-2xl border border-white/5 relative">
            {/* Selected Indicator */}
            <motion.div
              className="absolute top-1 bottom-1 bg-zinc-800/80 rounded-xl shadow-lg border border-white/10"
              initial={false}
              animate={{
                left: `${qualityPresets.findIndex((p) => p.label === activePreset.label) * 33.33}%`,
                width: "33.33%",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />

            {qualityPresets.map((preset) => (
              <button
                key={preset.label}
                onClick={() => updateOption("qualityValue", preset.value)}
                className={clsx(
                  "relative z-10 py-2 text-sm font-medium transition-colors duration-200",
                  activePreset.label === preset.label
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-300",
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-wider">
              <Weight className="w-3 h-3" />
              <span>Weight</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-wider">
              <span>Quality</span>
              <Diamond className="w-3 h-3" />
            </div>
          </div>

          <div className="relative h-6 group cursor-pointer group">
            {/* Track */}
            <div className="absolute top-1/2 left-0 w-full h-1.5 bg-zinc-800 rounded-full -translate-y-1/2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-red-400 group-hover:from-red-500 group-hover:to-red-300 transition-colors"
                style={{ width: `${options.qualityValue}%` }}
              />
            </div>

            {/* Thumb */}
            <input
              type="range"
              min="1"
              max="100"
              value={options.qualityValue}
              onChange={(e) =>
                updateOption("qualityValue", Number(e.target.value))
              }
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
            <div
              className="absolute top-1/2 -mt-3 w-6 h-6 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.3)] border-4 border-black pointer-events-none transition-transform group-hover:scale-110 z-10"
              style={{ left: `calc(${options.qualityValue}% - 12px)` }}
            >
              <div className="absolute inset-0 bg-red-500 rounded-full scale-0 group-active:scale-50 transition-transform" />
            </div>
          </div>

          <div className="text-center">
            <span className="text-xs bg-white/5 px-2 py-1 rounded text-white/40">
              Est. Quality: {options.qualityValue}%
            </span>
          </div>
        </div>

        <div className="h-px bg-white/5 w-full" />

        {/* Advanced Tweaks Accordions */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-white/50 pl-1 mb-3">
            Advanced Tweaks
          </p>

          <AccordionItem
            icon={<VolumeX className="w-4 h-4" />}
            label="Mute Audio"
            isOpen={options.muteAudio}
            onToggle={(v) => updateOption("muteAudio", v)}
            isToggle
          >
            <div className="p-3 bg-black/20 rounded-xl mt-2 border border-white/5">
              <p className="text-sm text-zinc-400">
                Audio will be removed from the output file.
              </p>
            </div>
          </AccordionItem>

          <AccordionItem
            icon={<Monitor className="w-4 h-4" />}
            label="Dimensions"
            isOpen={options.resize}
            onToggle={(v) => updateOption("resize", v)}
            isToggle
          >
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-zinc-500 pl-1">Width</label>
                <input
                  type="number"
                  value={options.width}
                  onChange={(e) =>
                    updateOption("width", Number(e.target.value))
                  }
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:border-red-500/50 focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-zinc-500 pl-1">Height</label>
                <input
                  type="number"
                  value={options.height}
                  onChange={(e) =>
                    updateOption("height", Number(e.target.value))
                  }
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:border-red-500/50 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </AccordionItem>

          <AccordionItem
            icon={<Clock className="w-4 h-4" />}
            label="Frame Rate"
            isOpen={options.changeFps}
            onToggle={(v) => updateOption("changeFps", v)}
            isToggle
          >
            <div className="mt-2 text-sm text-zinc-400 bg-black/20 rounded-xl p-1 space-y-1">
              {[24, 30, 60].map((fps) => (
                <button
                  key={fps}
                  onClick={() => updateOption("fps", fps)}
                  className={clsx(
                    "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors",
                    options.fps === fps
                      ? "bg-white/10 text-white"
                      : "hover:bg-white/5 text-zinc-500",
                  )}
                >
                  <span>{fps} FPS</span>
                  {options.fps === fps && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  )}
                </button>
              ))}
            </div>
          </AccordionItem>

          {/* Extension Selector */}
          <div className="bg-white/[0.03] border border-white/5 rounded-xl overflow-hidden p-4 flex items-center justify-between transition-colors hover:bg-white/[0.05]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-white/5 text-zinc-400">
                <FileType className="w-4 h-4" />
              </div>
              <span className="font-medium text-zinc-400">Format</span>
            </div>

            <div className="relative group">
              {/* Liquid Glass Background for Select */}
              <div className="absolute inset-0 bg-red-500/10 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <select
                value={options.format}
                onChange={(e) => updateOption("format", e.target.value)}
                className="relative z-10 appearance-none bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg pl-3 pr-9 py-2 text-sm text-white focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 cursor-pointer transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
              >
                <option value="mp4" className="bg-zinc-900 text-white">
                  MP4
                </option>
                <option value="original" className="bg-zinc-900 text-white">
                  Original
                </option>
                <option value="mkv" className="bg-zinc-900 text-white">
                  MKV
                </option>
                <option value="mov" className="bg-zinc-900 text-white">
                  MOV
                </option>
                <option value="avi" className="bg-zinc-900 text-white">
                  AVI
                </option>
                <option value="webm" className="bg-zinc-900 text-white">
                  WEBM
                </option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none z-20 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Compress Button */}
        <div className="space-y-4 pt-4">
          <button
            onClick={onCompress}
            disabled={!canCompress || isCompressing}
            className="w-full relative group overflow-hidden rounded-2xl p-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-red-600 group-hover:animate-gradient-x" />
            <div className="relative bg-black rounded-[14px] px-6 py-4 flex items-center justify-center gap-2 group-hover:bg-black/90 transition-colors">
              <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-red-200 to-pink-200">
                {isCompressing ? "Compressing..." : "Compress"}
              </span>
              {!isCompressing && (
                <span className="text-white group-hover:translate-x-1 transition-transform">
                  →
                </span>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// Liquid Glass Toggle Component
function LiquidToggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onChange(!checked);
      }}
      className={clsx(
        "w-12 h-7 rounded-full relative transition-all duration-300 shadow-inner overflow-hidden",
        checked
          ? "bg-red-500/20 box-shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] border border-red-500/30"
          : "bg-zinc-800/50 border border-white/5",
      )}
    >
      {/* Liquid Blob Background */}
      {checked && (
        <motion.div
          layoutId="liquid-bg"
          className="absolute inset-0 bg-red-600 blur-md opacity-50"
        />
      )}

      {/* Thumb */}
      <motion.div
        initial={false}
        animate={{
          x: checked ? 20 : 2,
        }}
        className={clsx(
          "absolute top-1 left-0 w-5 h-5 rounded-full shadow-lg backdrop-blur-md flex items-center justify-center z-10",
          checked
            ? "bg-red-500 border border-red-400"
            : "bg-zinc-400 border border-zinc-300",
        )}
      >
        {checked && (
          <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_5px_white]" />
        )}
      </motion.div>
    </button>
  );
}

function AccordionItem({
  icon,
  label,
  isOpen,
  onToggle,
  children,
  isToggle = false,
}: {
  icon: React.ReactNode;
  label: string;
  isOpen: boolean;
  onToggle: (v: boolean) => void;
  children: React.ReactNode;
  isToggle?: boolean;
}) {
  return (
    <div
      className={clsx(
        "bg-white/[0.03] border rounded-xl overflow-hidden transition-all duration-300",
        isOpen
          ? "border-red-500/30 bg-red-500/[0.02]"
          : "border-white/5 hover:bg-white/[0.05]",
      )}
    >
      <div
        className="w-full flex items-center justify-between p-4 cursor-pointer"
        onClick={() => onToggle(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <div
            className={clsx(
              "p-2 rounded-full transition-colors",
              isOpen
                ? "bg-red-500/20 text-red-400"
                : "bg-white/5 text-zinc-400",
            )}
          >
            {icon}
          </div>
          <span
            className={clsx(
              "font-medium transition-colors",
              isOpen ? "text-white" : "text-zinc-400",
            )}
          >
            {label}
          </span>
        </div>

        {isToggle ? (
          <LiquidToggle checked={isOpen} onChange={onToggle} />
        ) : (
          <ChevronDown
            className={clsx(
              "w-4 h-4 text-zinc-500 transition-transform duration-300",
              isOpen && "rotate-180",
            )}
          />
        )}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-4 pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
