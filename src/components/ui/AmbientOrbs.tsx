/** Decorative blurred brand-colour orbs used behind hero-style sections. */
export function AmbientOrbs() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, rgba(0,150,199,0.26) 0%, rgba(224,244,252,0) 70%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 -right-24 w-[28rem] h-[28rem] rounded-full blur-3xl animate-float-slow"
        style={{ background: 'radial-gradient(circle, rgba(39,25,83,0.17) 0%, rgba(244,247,251,0) 70%)' }}
      />
    </>
  );
}
