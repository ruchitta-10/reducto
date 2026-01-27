import { VideoCompressor } from "./components/video-compressor";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0f13] text-white flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden relative selection:bg-red-500/30">
      {/* Mesh Gradient Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-red-900/10 blur-[100px]" />
        <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-blue-900/10 blur-[90px]" />

        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <main className="w-full max-w-[1000px] z-10 relative">
        <VideoCompressor />
      </main>
    </div>
  );
}
