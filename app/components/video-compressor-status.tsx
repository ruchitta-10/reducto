"use client";

import { FileUpload } from "./file-upload";
import { Download, FileVideo, X, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoCompressorStatusProps {
  file: File | null;
  status: "idle" | "compressing" | "done" | "error";
  progress: number;
  outputUrl: string | null;
  errorMsg: string;
  onFileSelect: (file: File) => void;
  onReset: () => void;
  onCancel: () => void;
}

export function VideoCompressorStatus({
  file,
  status,
  progress,
  outputUrl,
  errorMsg,
  onFileSelect,
  onReset,
  onCancel,
}: VideoCompressorStatusProps) {
  return (
    <div className="lg:col-span-7 h-full">
      <div className="glass-card rounded-[32px] overflow-hidden p-6 h-full min-h-[500px] flex flex-col relative group transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(100,0,100,0.3)]">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col"
            >
              <FileUpload onFileSelect={onFileSelect} />
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="flex-1 flex flex-col justify-center items-center w-full relative"
            >
              {/* Close Button */}
              {status === "idle" && (
                <button
                  onClick={onReset}
                  className="absolute top-0 right-0 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}

              <div className="relative group w-full max-w-lg aspect-video bg-black/40 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/80 to-transparent opacity-60" />

                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <div className="p-4 bg-white/5 backdrop-blur-md rounded-full mb-4 shadow-[0_0_30px_-5px_rgba(220,38,38,0.4)] border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    <FileVideo className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-2 max-w-full truncate px-4">
                    {file.name}
                  </h3>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-black/40 border border-white/5 text-xs text-white/60 font-mono">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </div>
                </div>

                {/* Progress Overlay */}
                {status === "compressing" && (
                  <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-8">
                    <div className="w-full max-w-xs space-y-4">
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-white/80">
                          Crunching pixels...
                        </span>
                        <span className="text-white font-mono">
                          {progress}%
                        </span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-red-500 to-purple-500 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.8)]"
                          style={{
                            width: `${progress}%`,
                            transition: "width 0.2s ease-out",
                          }}
                        />
                      </div>
                      <button
                        onClick={onCancel}
                        className="mt-6 text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Done State */}
              {status === "done" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 w-full max-w-lg bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md rounded-2xl p-6 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-500 rounded-full text-white shadow-lg shadow-emerald-500/30">
                      <Download className="w-6 h-6" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-bold text-emerald-100">Success!</p>
                      <p className="text-xs text-emerald-200/60 truncate max-w-[200px]">
                        {outputUrl}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={onReset}
                    className="p-2 hover:bg-emerald-500/20 rounded-lg transition-colors text-emerald-200"
                    title="Compress Another"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {/* Error State */}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 w-full max-w-lg bg-red-500/10 border border-red-500/20 backdrop-blur-md rounded-2xl p-6 text-center"
                >
                  <p className="font-bold text-red-200">Compression Failed</p>
                  <p className="text-sm text-red-200/60 mt-1">{errorMsg}</p>
                  <button
                    onClick={onReset}
                    className="mt-4 px-6 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-full text-sm text-red-100 transition-all"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
