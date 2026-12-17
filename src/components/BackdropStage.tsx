import forestStudioBg from '../assets/images/forest_home_theater_1794652035767.jpg';

export function BackdropStage() {
  return (
    <div
      className="fixed inset-0 z-0 studio-canvas-bg pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle misty Forest Home Theater ambient silhouette */}
      <img
        src={forestStudioBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.13] saturate-125 scale-[1.03]"
      />

      {/* Deep Midnight Indigo-Violet Vignette & Atmospheric Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 70% at 50% 25%, rgba(18, 22, 58, 0.56) 0%, rgba(5, 5, 16, 0.92) 72%, #050510 100%)',
        }}
      />

      {/* Soft Purple & Electric Blue Aurora Orbs */}
      <div
        className="absolute -top-28 left-1/4 w-[36rem] h-[36rem] rounded-full opacity-80"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(99, 102, 241, 0.06) 46%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-32 right-1/5 w-[38rem] h-[38rem] rounded-full opacity-80"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(59, 130, 246, 0.06) 46%, transparent 72%)',
        }}
      />
    </div>
  );
}
