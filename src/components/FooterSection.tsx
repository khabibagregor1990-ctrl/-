import { ArrowUp } from 'lucide-react';

export function FooterSection() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-24 text-center sm:px-8 lg:pt-32">
        <p className="text-xs tracking-[0.18em] text-neutral-400">
          Тарихтың келесі кадры — сенен
        </p>

        <h2 className="mx-auto mt-6 max-w-4xl font-serif text-6xl font-normal leading-[0.95] tracking-[-2px] text-white sm:text-7xl md:text-8xl">
          Зертте.{' '}
          <em className="italic text-neutral-400">Дәлелде.</em> Баянда.
        </h2>

        <p className="mx-auto mt-7 max-w-xl font-serif text-xl leading-snug text-neutral-300 sm:text-2xl">
          Жақсы тарихи фильм — шындықты қызық етіп қана көрсетпейді. Ол әр
          тұжырымның қайдан шыққанын ашық айтады.
        </p>

        <a
          href="#top"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-9 py-3.5 text-sm text-black transition-transform duration-200 hover:scale-[1.03] whitespace-nowrap"
        >
          Дәрісті қайта қарау
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>

        <div className="mt-24 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
          <span className="font-serif text-base text-white">
            Qaztarih<sup className="ml-0.5 text-[10px]">®</sup>
          </span>
          <span>Тарих киностудиясы · Интерактивті дәріс</span>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
