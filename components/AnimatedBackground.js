"use client";

export default function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#000000]"
    >
      {/* Green square grid */}
      <div className="bg-anim-grid static-grid absolute inset-0 opacity-60" />
    </div>
  );
}