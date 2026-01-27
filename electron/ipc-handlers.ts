import { ipcMain, BrowserWindow } from "electron";
import {
  compressVideo,
  cancelCompression,
  CompressionOptions,
} from "./ffmpeg-service";

export function registerIpcHandlers(mainWindowFn: () => BrowserWindow | null) {
  ipcMain.on(
    "compress-video",
    (
      event,
      {
        inputPath,
        options,
      }: { inputPath: string; options: CompressionOptions },
    ) => {
      const mainWindow = mainWindowFn();
      if (!mainWindow) return;

      console.log(
        "Main Process Received Input:",
        inputPath,
        "Options:",
        options,
      );

      compressVideo(inputPath, options, {
        onProgress: (progress) => {
          const win = mainWindowFn();
          if (win) win.webContents.send("compression-progress", progress);
        },
        onComplete: (outputPath) => {
          const win = mainWindowFn();
          if (win) win.webContents.send("compression-complete", outputPath);
        },
        onError: (error) => {
          const win = mainWindowFn();
          if (win) win.webContents.send("compression-error", error);
        },
      });
    },
  );

  ipcMain.on("cancel-compression", () => {
    cancelCompression();
  });

  ipcMain.handle("get-video-metadata", async (event, inputPath: string) => {
    try {
      const { getVideoMetadata } = require("./ffmpeg-service");
      return await getVideoMetadata(inputPath);
    } catch (e) {
      console.error("Failed to get metadata:", e);
      throw e;
    }
  });
}
