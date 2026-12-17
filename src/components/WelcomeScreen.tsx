import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, Sliders, Speaker, Cpu } from 'lucide-react';
import forestStudioImg from '../assets/images/forest_home_theater_1794652035767.jpg';

const FINAL_THEATER_IMAGE = '/assets/aistudio/1794649766228_86899eeb.jpg';
const HEADER_EMBLEM = '/assets/aistudio/surround_x_emblem.png';

interface WelcomeScreenProps {
  onEnterStudio: () => void;
  onLaunchWithDemo: () => void;
}

const CAPABILITIES = [
  {
    icon: Speaker,
    title: '3D Acoustic Stage',
    detail: 'Interactive 6-speaker spatial stage with live per-channel level metering and calibration.',
  },
  {
    icon: Sliders,
    title: 'Precision Channel Matrix',
    detail: 'Cinema Pro, Ambient Hall, and Direct Discrete upmixing with individual fader trims.',
  },
  {
    icon: Cpu,
    title: 'Local WASM Mastering',
    detail: 'Encode 48 kHz Dolby Digital AC3, DTS, FLAC, and 360° 8D binaural tracks locally.',
  },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function WelcomeScreen({ onEnterStudio, onLaunchWithDemo }: WelcomeScreenProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [emblemFailed, setEmblemFailed] = useState(false);

  return (
    <main
      data-testid="welcome-screen"
      className="relative z-10 min-h-[100dvh] w-full overflow-x-hidden flex flex-col justify-between"
    >
      {/* Frosted Midnight Glass Top Header */}
      <header className="w-full border-b border-indigo-400/20 bg-[#070918]/80 backdrop-blur-md">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl hardware-badge overflow-hidden shrink-0 shadow-[0_0_18px_rgba(139,92,246,0.32)]">
              {!emblemFailed ? (
                <img
                  src={HEADER_EMBLEM}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setEmblemFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display text-sm font-bold text-sky-300">X</span>
              )}
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Surround <span className="text-sky-300">X</span>
            </span>
          </div>

          <nav aria-label="Studio highlights" className="hidden md:flex items-center gap-7 text-sm font-medium text-indigo-100/80">
            <a href="#welcome-capabilities" className="hover:text-sky-300 transition-colors whitespace-nowrap shrink-0">
              Capabilities
            </a>
            <a href="#welcome-specs" className="hover:text-sky-300 transition-colors whitespace-nowrap shrink-0">
              Formats
            </a>
            <button
              type="button"
              onClick={onLaunchWithDemo}
              className="hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Demo Track
            </button>
          </nav>

          <button
            type="button"
            onClick={onEnterStudio}
            className="hardware-btn min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold text-indigo-100 hover:text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-300"
          >
            Enter Studio
          </button>
        </div>
      </header>

      {/* Hero Stage & Frosted Glass Showcase */}
      <div className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 flex flex-col justify-center gap-8 lg:gap-10">
        <section
          aria-label="Surround X Welcome"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
            className="lg:col-span-6 flex flex-col justify-center text-left"
          >
            <p className="text-xs sm:text-sm font-mono font-medium text-sky-300 mb-3 tracking-wide">
              Spatial Audio Mastering Studio
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] text-balance max-w-2xl">
              Stereo to{' '}
              <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                5.1 Dolby Digital
              </span>{' '}
              &amp; 8D Audio Studio
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Upmix stereo tracks into discrete 6-channel surround sound or 360° binaural 8D audio directly inside your browser. Calibrate every speaker channel on desktop or mobile and export 48 kHz streams cleanly.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onEnterStudio}
                className="hardware-cta-primary group inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-xl font-semibold text-sm cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-300"
              >
                <span>Enter Studio</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onLaunchWithDemo}
                className="hardware-btn inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl text-slate-100 font-semibold text-sm hover:text-white cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-300"
              >
                <Play className="w-4 h-4 text-violet-300" aria-hidden="true" />
                <span>Launch with Demo Track</span>
              </button>
            </div>

            <div
              id="welcome-specs"
              className="mt-6 pt-5 border-t border-indigo-400/20 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono tabular-nums text-indigo-200/75"
            >
              <span>48 kHz Master</span>
              <span aria-hidden="true">·</span>
              <span>AC3 / DTS / FLAC / 8D</span>
              <span aria-hidden="true">·</span>
              <span>Desktop &amp; Mobile Touch</span>
              <span aria-hidden="true">·</span>
              <span>Local WASM Processing</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient Breathing Purple & Blue Halo Behind Stage Frame */}
            <div
              aria-hidden="true"
              className="animate-ambient-breathe absolute -inset-6 rounded-3xl pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.24), rgba(56, 189, 248, 0.14) 52%, transparent 74%)',
              }}
            />

            <div className="glass-panel relative rounded-3xl overflow-hidden shadow-2xl">
              {!imageFailed ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={forestStudioImg || FINAL_THEATER_IMAGE}
                    alt="Surround X spatial home theater studio"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050510]/92 via-[#1e1b4b]/18 to-black/15"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-sky-200">
                      6-Channel Spatial Acoustic Stage
                    </span>
                    <span className="font-mono text-[11px] text-violet-300">
                      FL · C · FR · LFE · SL · SR
                    </span>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-6 text-center bg-[#07091a]">
                  <Speaker className="w-10 h-10 text-violet-300 mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">5.1 &amp; 8D Acoustic Stage</p>
                  <p className="text-xs text-slate-400 mt-1">FL · C · FR · LFE · SL · SR</p>
                </div>
              )}
            </div>
          </motion.div>
        </section>

        {/* Three Staggered Frosted Glass Feature Cards */}
        <section
          id="welcome-capabilities"
          aria-label="Studio capabilities"
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.14 + idx * 0.07, ease: EASE_OUT }}
                whileHover={{ y: -3 }}
                className="glass-panel rounded-2xl p-5 text-left"
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg hardware-badge text-sky-300 shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-sm font-semibold text-white">
                    {item.title}
                  </h2>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
              </motion.div>
            );
          })}
        </section>
      </div>

      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-8 pb-6 text-center sm:text-left">
        <p className="text-xs text-indigo-200/65">
          Client-side WebAssembly processing · Private local audio workflow
        </p>
      </footer>
    </main>
  );
}
