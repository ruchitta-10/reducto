import ffmpeg from "fluent-ffmpeg";
import ffmpegStatic from "ffmpeg-static";
import path from "path";
import fs from "fs";

if (ffmpegStatic) {
  ffmpeg.setFfmpegPath(ffmpegStatic);
}

let currentCommand: ffmpeg.FfmpegCommand | null = null;
let currentOutputPath: string | null = null;

export interface CompressionOptions {
  shouldCompress?: boolean;
  preset?: string;
  quality?: number;
  muteAudio?: boolean;
  resize?: boolean;
  width?: number;
  height?: number;
  changeFps?: boolean;
  fps?: number;
  format?: string;
}

export interface CompressionCallbacks {
  onProgress: (progress: number) => void;
  onComplete: (outputPath: string) => void;
  onError: (error: string) => void;
}

export function compressVideo(
  inputPath: string,
  options: CompressionOptions,
  callbacks: CompressionCallbacks,
) {
  const {
    shouldCompress = true,
    preset = "medium",
    quality,
    muteAudio = false,
    resize = false,
    width,
    height,
    changeFps = false,
    fps,
    format = "mp4",
  } = options;

  // Determine output extension
  const inputExt = path.extname(inputPath);
  const targetExt = format === "original" ? inputExt : `.${format}`;
  const dir = path.dirname(inputPath);
  const name = path.basename(inputPath, inputExt);
  const baseOutputName = `${name}_processed`;

  let outputPath = path.join(dir, `${baseOutputName}${targetExt}`);
  let counter = 1;
  while (fs.existsSync(outputPath)) {
    outputPath = path.join(dir, `${baseOutputName}_${counter}${targetExt}`);
    counter++;
  }

  currentOutputPath = outputPath;

  const command = ffmpeg(inputPath);
  currentCommand = command;

  const ffmpegOutputOptions: string[] = [];
  const videoFilters: string[] = [];

  if (!shouldCompress) {
    command.videoCodec("copy");
    if (muteAudio) {
      command.noAudio();
    } else {
      command.audioCodec("copy");
    }
  } else {
    command.videoCodec("libx264");

    ffmpegOutputOptions.push(`-preset ${preset}`);

    if (quality !== undefined) {
      ffmpegOutputOptions.push(`-crf ${quality}`);
    } else {
      ffmpegOutputOptions.push("-crf 23");
    }

    if (muteAudio) {
      command.noAudio();
    } else {
      command.audioCodec("aac");
      command.audioBitrate("128k");
    }

    if (resize && width && height) {
      videoFilters.push(
        `scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2`,
      );
    }

    if (changeFps && fps) {
      ffmpegOutputOptions.push(`-r ${fps}`);
    }
  }

  if (videoFilters.length > 0) {
    command.outputOptions("-vf", videoFilters.join(","));
  }

  if (ffmpegOutputOptions.length > 0) {
    command.outputOptions(ffmpegOutputOptions);
  }

  command
    .on("progress", (progress) => {
      callbacks.onProgress(progress.percent || 0);
    })
    .on("end", () => {
      currentCommand = null;
      currentOutputPath = null;
      callbacks.onComplete(outputPath);
    })
    .on("error", (err) => {
      // If killed intentionally, we might get an error here too
      if (err.message.includes("SIGKILL")) {
        console.log("Ffmpeg process killed");
        return;
      }
      console.error("FFmpeg error:", err);
      currentCommand = null;
      currentOutputPath = null;
      callbacks.onError(err.message);
    })
    .save(outputPath);
}

export function cancelCompression() {
  console.log("Cancelling compression...");
  if (currentCommand) {
    currentCommand.kill("SIGKILL");
    currentCommand = null;
  }
  if (currentOutputPath && fs.existsSync(currentOutputPath)) {
    try {
      fs.unlinkSync(currentOutputPath);
      console.log("Deleted partial file:", currentOutputPath);
    } catch (e) {
      console.error("Failed to delete partial file:", e);
    }
    currentOutputPath = null;
  }
}

export function getVideoMetadata(
  inputPath: string,
): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(inputPath, (err, metadata) => {
      if (err) {
        console.error("Error getting metadata:", err);
        reject(err);
        return;
      }
      const videoStream = metadata.streams.find(
        (s) => s.codec_type === "video",
      );
      if (videoStream && videoStream.width && videoStream.height) {
        resolve({ width: videoStream.width, height: videoStream.height });
      } else {
        reject(new Error("No video stream or dimensions found"));
      }
    });
  });
}
