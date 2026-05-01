export default function Aurora() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-ink-900" />
      <div className="absolute -top-1/3 left-1/4 h-[800px] w-[800px] rounded-full bg-brand-violet/30 blur-[140px] animate-aurora" />
      <div
        className="absolute right-0 top-1/4 h-[700px] w-[700px] rounded-full bg-brand-pink/25 blur-[140px] animate-aurora"
        style={{ animationDelay: '-7s' }}
      />
      <div
        className="absolute -bottom-1/4 left-1/3 h-[700px] w-[700px] rounded-full bg-brand-cyan/25 blur-[140px] animate-aurora"
        style={{ animationDelay: '-14s' }}
      />
      <div className="absolute inset-0 bg-grid bg-[length:60px_60px] opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_70%)]" />
      <div className="absolute inset-0 opacity-[0.025] mix-blend-overlay bg-noise" />
    </div>
  )
}
