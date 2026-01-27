import { useEffect, useState } from "react";

export interface CompressionOptions {
  shouldCompress: boolean;
  preset: string;
  muteAudio: boolean;
  useCustomQuality: boolean;
  qualityValue: number;
  resize: boolean;
  width: number;
  height: number;
  changeFps: boolean;
  fps: number;
  format: string;
}

export function useVideoCompression() {
  const [file, setFile] = useState<File | null>(null);
  const [filePath, setFilePath] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<
    "idle" | "compressing" | "done" | "error"
  >("idle");
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // --- Advanced Options State ---
  const [options, setOptions] = useState<CompressionOptions>({
    shouldCompress: true,
    preset: "medium",
    muteAudio: false,
    useCustomQuality: true,
    qualityValue: 50,
    resize: false,
    width: 1920,
    height: 1080,
    changeFps: false,
    fps: 60,
    format: "mp4",
  });

  const updateOption = <K extends keyof CompressionOptions>(
    key: K,
    value: CompressionOptions[K],
  ) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const getCrfFromQuality = (q: number) => {
    // Map 0-100 to CRF 35-15 (approximately)
    return Math.round(35 - (q / 100) * 20);
  };

  useEffect(() => {
    if (typeof window !== "undefined" && window.electron) {
      window.electron.onProgress((p) => setProgress(Math.round(p)));
      window.electron.onComplete((outputPath) => {
        setStatus("done");
        setOutputUrl(outputPath);
      });
      window.electron.onError((err) => {
        console.error("Compression error:", err);
        setErrorMsg(err);
        setStatus("error");
      });
      return () => {
        window.electron.removeAllListeners();
      };
    }
  }, []);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    if (window.electron) {
      const path = window.electron.getFilePath(selectedFile);
      setFilePath(path);
    }
  };

  const compress = () => {
    if (!filePath) return;
    setStatus("compressing");
    setProgress(0);
    setErrorMsg("");

    const compressionConfig = {
      shouldCompress: options.shouldCompress,
      preset: options.preset, // Always sent if compressing
      quality: options.useCustomQuality
        ? getCrfFromQuality(options.qualityValue)
        : undefined,
      muteAudio: options.muteAudio,
      resize: options.resize,
      width: options.width,
      height: options.height,
      changeFps: options.changeFps,
      fps: options.fps,
      format: options.format,
    };

    window.electron.compressVideo(filePath, compressionConfig);
  };

  const reset = () => {
    setFile(null);
    setFilePath("");
    setStatus("idle");
    setProgress(0);
    setOutputUrl(null);
    setErrorMsg("");
  };

  const cancel = () => {
    if (window.electron) {
      window.electron.cancelCompression();
    }
    setStatus("idle");
    setProgress(0);
    setErrorMsg("");
  };

  return {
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
  };
}
