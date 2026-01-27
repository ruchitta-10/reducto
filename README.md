# Reducto: Video Compressor & Converter


Reducto is a high-performance, privacy-focused video compression and conversion tool built with **Next.js**, **Electron**, and **FFmpeg**.

## Key Features

- **100% Private**: All processing happens locally on your machine. No data ever leaves your computer.
- **Quality Presets**: Quickly choose between Original, Balanced, or Small file size profiles.
- **Advanced Tweaks**:
    - **Mute Audio**: Strip audio tracks with a single toggle.
    - **Custom Resizing**: Change width and height while maintaining aspect ratios.
    - **FPS Control**: Adjust frame rates (24, 30, 60 FPS) to optimize file size.
    - **Format Conversion**: Convert between MP4, MKV, MOV, AVI, and WEBM.
- **Drag & Drop**: Effortless file selection with real-time compression progress.

## Tech Stack

- **Frontend**: [Next.js](https://nextjs.org/) (App Router), React 19, Tailwind CSS 4
- **Backend/Runtime**: [Electron](https://www.electronjs.org/)
- **Processing Engine**: [FFmpeg](https://ffmpeg.org/) (via [fluent-ffmpeg](https://github.com/fluent-ffmpeg/node-fluent-ffmpeg) and [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static))
- **Animations**: [Framer Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ruchitta10/reducto.git
   cd reducto
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the application in development mode:
```bash
npm run electron:dev
```
This will start the Next.js dev server and launch the Electron application concurrently.

