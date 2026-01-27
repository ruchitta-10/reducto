export { };

declare global {
    interface Window {
        electron: {
            getFilePath: (file: File) => string;
            compressVideo: (inputPath: string, options: {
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
            }) => void;
            onProgress: (callback: (progress: number) => void) => void;
            onComplete: (callback: (outputPath: string) => void) => void;
            onError: (callback: (error: string) => void) => void;
            cancelCompression: () => void;
            getVideoMetadata: (inputPath: string) => Promise<{ width: number; height: number }>;
            removeAllListeners: () => void;
        };
    }
}
