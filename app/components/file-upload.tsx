"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import { clsx } from "clsx";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export function FileUpload({ onFileSelect, disabled }: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles?.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "video/*": [],
    },
    disabled,
    maxFiles: 1,
  });

  return (
    <div
      {...getRootProps()}
      className={clsx(
        "relative group cursor-pointer w-full h-full min-h-[300px] rounded-[24px] transition-all duration-300 ease-out flex flex-col items-center justify-center p-6 border border-white/5 bg-white/[0.02]",
        isDragActive
          ? "bg-red-500/10 border-red-500/50 shadow-[0_0_30px_rgba(220,38,38,0.2)]"
          : "hover:bg-white/[0.05] hover:border-white/10",
        disabled && "opacity-50 cursor-not-allowed pointer-events-none",
      )}
    >
      <input {...getInputProps()} />

      {/* Pulsing Glow Background */}
      <div className="absolute inset-0 rounded-[24px] bg-gradient-to-tr from-purple-500/10 to-red-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="flex flex-col items-center gap-6 text-center z-10">
        <div
          className={clsx(
            "p-6 rounded-full bg-gradient-to-tr from-zinc-800 to-black shadow-xl border border-white/5 transition-transform duration-300",
            isDragActive ? "scale-110" : "group-hover:scale-105",
          )}
        >
          <Upload
            className={clsx(
              "w-8 h-8 transition-colors",
              isDragActive ? "text-red-400" : "text-white/80",
            )}
          />
        </div>
        <div className="space-y-2">
          <p className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            {isDragActive
              ? "Drop it like it's hot"
              : "Upload Video to Compress"}
          </p>
          <p className="text-sm text-white/40 font-medium">
            MP4, MOV, MKV, AVI, WEBM
          </p>
        </div>
      </div>
    </div>
  );
}
