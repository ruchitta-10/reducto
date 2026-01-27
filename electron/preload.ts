import { contextBridge, ipcRenderer, webUtils } from "electron";

contextBridge.exposeInMainWorld("electron", {
  getFilePath: (file: File) => webUtils.getPathForFile(file),
  compressVideo: (inputPath: string, options: any) => {
    ipcRenderer.send("compress-video", { inputPath, options });
  },
  onProgress: (callback: (progress: number) => void) => {
    ipcRenderer.on("compression-progress", (_event, progress) =>
      callback(progress),
    );
  },
  onComplete: (callback: (outputPath: string) => void) => {
    ipcRenderer.on("compression-complete", (_event, outputPath) =>
      callback(outputPath),
    );
  },
  onError: (callback: (error: string) => void) => {
    ipcRenderer.on("compression-error", (_event, error) => callback(error));
  },
  cancelCompression: () => {
    ipcRenderer.send("cancel-compression");
  },
  getVideoMetadata: (inputPath: string) =>
    ipcRenderer.invoke("get-video-metadata", inputPath),
  removeAllListeners: () => {
    ipcRenderer.removeAllListeners("compression-progress");
    ipcRenderer.removeAllListeners("compression-complete");
    ipcRenderer.removeAllListeners("compression-error");
  },
});
