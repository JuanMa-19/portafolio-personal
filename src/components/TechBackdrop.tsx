export function TechBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080A09]"
    >
      {/* Subtle flat high-tech CSS grid (#121815) */}
      <div className="bg-tech-grid absolute inset-0 opacity-75" />

      {/* Perspective floor grid fade near top */}
      <div className="absolute inset-x-0 top-0 h-[460px] overflow-hidden opacity-45 [mask-image:linear-gradient(to_bottom,black_10%,transparent_95%)]">
        <div className="bg-tech-perspective mx-auto h-full w-full" />
      </div>

      {/* Soft emerald radial glows */}
      <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#22C55E]/[0.07] blur-[130px]" />
      <div className="absolute top-1/3 -right-24 h-[460px] w-[460px] rounded-full bg-[#10B981]/[0.06] blur-[140px]" />
      <div className="absolute -bottom-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#22C55E]/[0.045] blur-[150px]" />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-transparent to-[#080A09]/85" />
    </div>
  );
}
