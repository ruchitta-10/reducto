export function VideoCompressorHeader() {
  return (
    <div className="text-center space-y-4 mb-12 relative z-10">
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
        Video Compressor & Converter
      </h1>
      <p className="text-lg text-zinc-400 max-w-lg mx-auto leading-relaxed">
        <span className="text-sm text-zinc-600">Secure. Fast. Private.</span>
      </p>

      {/* Horizontal Glow Line */}
      <div className="mx-auto mt-8 w-24 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50 blur-sm rounded-full" />
    </div>
  );
}
