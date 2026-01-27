"use client";

import { useVideoCompression } from "../hooks/use-video-compression";
import { VideoCompressorHeader } from "./video-compressor-header";
import { VideoCompressorStatus } from "./video-compressor-status";
import { VideoCompressorSettings } from "./video-compressor-settings";

export function VideoCompressor() {
  const {
    file,
    status,
    progress,
    outputUrl,
    errorMsg,
    options,
    updateOption,
    handleFileSelect,
    compress,
    cancel,
    reset,
  } = useVideoCompression();

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-8 animate-in slide-in-from-bottom-5 duration-700 font-sans">
      <VideoCompressorHeader />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <VideoCompressorStatus
          file={file}
          status={status}
          progress={progress}
          outputUrl={outputUrl}
          errorMsg={errorMsg}
          onFileSelect={handleFileSelect}
          onReset={reset}
          onCancel={cancel}
        />

        <VideoCompressorSettings
          options={options}
          updateOption={updateOption}
          onCompress={compress}
          canCompress={!!file}
          isCompressing={status === "compressing"}
        />
      </div>
    </div>
  );
}
