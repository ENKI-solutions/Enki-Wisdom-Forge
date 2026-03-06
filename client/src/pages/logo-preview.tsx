import { EnkiMark, EnkiLogo, downloadEnkiSVG } from "@/components/logo-mark";

export default function LogoPreview() {
  return (
    <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center p-12 gap-16">
      <p className="text-[#FAD6A5]/40 text-xs uppercase tracking-[0.4em]">Logo Mark Preview</p>

      {/* Side-by-side preview */}
      <div className="flex flex-col sm:flex-row gap-10 w-full max-w-3xl">

        {/* Version 1 — Dark mark on light background */}
        <div
          className="flex-1 rounded-2xl flex flex-col items-center justify-center gap-10 py-16 px-10"
          style={{ background: "#FAD6A5" }}
        >
          <p className="text-[#1a1a1a]/50 text-[10px] uppercase tracking-widest font-semibold">
            Version 1 — Light surface
          </p>
          <EnkiMark color="#1a1a1a" size={100} />
          <EnkiLogo variant="dark" size={48} />
          <button
            onClick={() => downloadEnkiSVG("#1a1a1a", "enki-mark-dark.svg")}
            className="text-[10px] uppercase tracking-widest font-semibold text-[#1a1a1a]/50 hover:text-[#1a1a1a] border border-[#1a1a1a]/20 hover:border-[#1a1a1a]/50 rounded px-4 py-2 transition-colors"
            data-testid="button-download-dark"
          >
            Download SVG
          </button>
        </div>

        {/* Version 2 — Beige mark on dark background */}
        <div
          className="flex-1 rounded-2xl flex flex-col items-center justify-center gap-10 py-16 px-10"
          style={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="text-[#FAD6A5]/40 text-[10px] uppercase tracking-widest font-semibold">
            Version 2 — Dark surface
          </p>
          <EnkiMark color="#FAD6A5" size={100} />
          <EnkiLogo variant="light" size={48} />
          <button
            onClick={() => downloadEnkiSVG("#FAD6A5", "enki-mark-light.svg")}
            className="text-[10px] uppercase tracking-widest font-semibold text-[#FAD6A5]/40 hover:text-[#FAD6A5] border border-[#FAD6A5]/20 hover:border-[#FAD6A5]/50 rounded px-4 py-2 transition-colors"
            data-testid="button-download-light"
          >
            Download SVG
          </button>
        </div>
      </div>

      {/* Size variations */}
      <div className="flex flex-col items-center gap-6">
        <p className="text-[#FAD6A5]/30 text-[10px] uppercase tracking-[0.4em]">Size variations</p>
        <div className="flex items-end gap-8">
          {[20, 28, 40, 56, 72].map((s) => (
            <EnkiMark key={s} color="#FAD6A5" size={s} />
          ))}
        </div>
      </div>

      <p className="text-[#FAD6A5]/20 text-xs text-center max-w-sm">
        SVG files download at 500×500px on a transparent background — ready for any use.
      </p>
    </div>
  );
}
