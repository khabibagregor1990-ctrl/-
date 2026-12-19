import { useEffect, useRef } from 'react';
import { HERO_VIDEO_URL } from '../data/lectureData';

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const restartTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      video.style.opacity = '0.85';
      return;
    }

    const FADE_DURATION = 0.5;
    let isRestarting = false;

    const updateOpacity = () => {
      if (!video) return;
      if (isRestarting) {
        video.style.opacity = '0';
        rafRef.current = requestAnimationFrame(updateOpacity);
        return;
      }

      const { currentTime, duration } = video;
      if (Number.isFinite(duration) && duration > 0) {
        if (currentTime < FADE_DURATION) {
          video.style.opacity = String(Math.max(0, currentTime / FADE_DURATION));
        } else if (duration - currentTime < FADE_DURATION) {
          video.style.opacity = String(
            Math.max(0, (duration - currentTime) / FADE_DURATION)
          );
        } else {
          video.style.opacity = '1';
        }
      }

      rafRef.current = requestAnimationFrame(updateOpacity);
    };

    const handleEnded = () => {
      isRestarting = true;
      video.style.opacity = '0';
      if (restartTimeoutRef.current !== null) {
        window.clearTimeout(restartTimeoutRef.current);
      }
      restartTimeoutRef.current = window.setTimeout(() => {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay blocked by browser policy; poster remains visible.
          });
        }
        isRestarting = false;
      }, 100);
    };

    video.style.opacity = '0';
    const initialPlay = video.play();
    if (initialPlay !== undefined) {
      initialPlay.catch(() => {
        video.style.opacity = '1';
      });
    }

    video.addEventListener('ended', handleEnded);
    rafRef.current = requestAnimationFrame(updateOpacity);

    return () => {
      video.removeEventListener('ended', handleEnded);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      if (restartTimeoutRef.current !== null) {
        window.clearTimeout(restartTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative min-h-screen w-full overflow-hidden bg-background"
    >
      {/* Looping video background layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none z-0 overflow-hidden"
        style={{
          position: 'absolute',
          inset: 'auto 0 0 0',
          top: '300px',
        }}
      >
        <video
          ref={videoRef}
          src={HERO_VIDEO_URL}
          poster="/images/kolsai-background-poster.jpg"
          muted
          playsInline
          autoPlay
          preload="auto"
          className="h-full w-full object-cover object-center transition-none will-change-[opacity]"
          style={{ opacity: 0 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-white/15" />
      </div>

      {/* Hero foreground content */}
      <div
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pb-40 text-center"
        style={{ paddingTop: 'calc(8rem - 75px)' }}
      >
        <p className="animate-fade-rise mb-6 text-xs font-medium tracking-[0.18em] text-[#6F6F6F]">
          Тарих киностудиясы · Интерактивті дәріс · 12 мин
        </p>

        <h1
          id="hero-title"
          className="animate-fade-rise max-w-7xl font-serif text-5xl font-normal leading-[0.95] tracking-[-2.46px] text-[#000000] [text-wrap:balance] sm:text-7xl md:text-8xl"
        >
          Тарихты{' '}
          <em className="italic text-[#6F6F6F]">зертте,</em>
          <br />
          кино тілімен{' '}
          <em className="italic text-[#6F6F6F]">баянда.</em>
        </h1>

        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-[#6F6F6F] sm:text-lg">
          Оқиғаны зертте. Әр тұжырымды дерекпен тексер. Тарихи ойыңды кино
          тілімен жеткізіп, зерттеуден экранға дейінгі жауапты жолды меңгер.
        </p>

        <div className="animate-fade-rise-delay-2 mt-12 flex flex-col items-center gap-5 sm:flex-row">
          <a
            href="#idea"
            className="inline-flex items-center justify-center rounded-full bg-[#000000] px-14 py-5 text-base text-[#FFFFFF] transition-transform duration-200 hover:scale-[1.03] whitespace-nowrap shrink-0"
          >
            Дәрісті бастау
          </a>
          <a
            href="#process"
            className="text-sm text-[#6F6F6F] transition-colors duration-200 hover:text-black whitespace-nowrap shrink-0"
          >
            Өндіріс кезеңдерін көру →
          </a>
        </div>
      </div>
    </section>
  );
}
