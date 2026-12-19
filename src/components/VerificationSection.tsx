import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  RefreshCw,
  X,
} from 'lucide-react';
import {
  VERIFICATION_CHECKLIST,
  VERIFICATION_STATUSES,
  type VerificationStatus,
} from '../data/lectureData';
import { EditorialImage } from './EditorialImage';

function StatusIcon({ symbol }: { symbol: VerificationStatus['symbol'] }) {
  if (symbol === 'check') return <Check className="h-5 w-5" aria-hidden="true" />;
  if (symbol === 'refresh') return <RefreshCw className="h-4 w-4" aria-hidden="true" />;
  return <X className="h-5 w-5" aria-hidden="true" />;
}

export function VerificationSection() {
  const [statusIndex, setStatusIndex] = useState(0);
  const current = VERIFICATION_STATUSES[statusIndex];

  return (
    <section
      id="verification"
      aria-labelledby="verification-title"
      className="bg-[#0A0A0A] text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32">
        <div className="mb-12 flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-neutral-400">
          <span className="font-serif text-base text-white tabular-nums">03</span>
          <span aria-hidden="true" className="h-px w-8 bg-white/25" />
          <span>Сапаның кепілі</span>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 text-xs tracking-[0.14em] text-neutral-400">
              Тарихшының тексеруі
            </p>
            <h2
              id="verification-title"
              className="font-serif text-5xl font-normal leading-[0.95] tracking-[-1.6px] text-white [text-wrap:balance] sm:text-6xl"
            >
              Әр кадрдың{' '}
              <em className="italic text-neutral-400">өз дәлелі бар.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
              Верификация — дайын фильмге соңғы баға ғана емес, зерттеу сапасын
              бүкіл жоба бойы қамтамасыз ететін үдеріс.
            </p>

            <figure className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
              <EditorialImage
                src="/images/kazakhstan-yurt.jpg"
                alt="Қазақстандағы дәстүрлі киіз үй мен дала бейнеленген фотосурет"
                fallbackTitle="Дәстүрлі орта"
                className="h-56 w-full object-cover grayscale brightness-90"
              />
              <figcaption className="border-t border-white/10 px-4 py-3">
                <a
                  href="https://visitworldheritage.com/en/silk-road"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-neutral-400 transition-colors hover:text-white"
                >
                  Фото: World Heritage Journeys
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between text-xs tracking-[0.14em] text-neutral-400">
              <span>Верификация мәртебесі</span>
              <span className="font-serif text-sm text-white tabular-nums">
                {current.index} — 03
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Тексеру мәртебесін таңдау"
              className="mt-6 grid grid-cols-3 gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1"
            >
              {VERIFICATION_STATUSES.map((status, idx) => {
                const isActive = idx === statusIndex;
                return (
                  <button
                    key={status.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setStatusIndex(idx)}
                    className={`rounded-full px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap truncate cursor-pointer ${
                      isActive
                        ? 'bg-white text-black'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span className="hidden sm:inline mr-1.5 tabular-nums opacity-70">
                      {status.index}
                    </span>
                    {status.tabLabel}
                  </button>
                );
              })}
            </div>

            <div
              aria-live="polite"
              className="relative mt-8 min-h-[168px] border-b border-white/10 pb-8 pr-16"
            >
              <span className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white">
                <StatusIcon symbol={current.symbol} />
              </span>
              <p className="text-xs tracking-[0.14em] text-neutral-400">
                {current.kicker}
              </p>
              <h3 className="mt-2 font-serif text-4xl font-normal text-white">
                {current.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-300">
                {current.text}
              </p>
            </div>

            <div className="pt-7">
              <p className="text-xs tracking-[0.14em] text-neutral-400">
                Тарихшы нені қарайды?
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {VERIFICATION_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300"
                  >
                    <span aria-hidden="true" className="text-neutral-500">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5 text-xs text-neutral-300">
              <AlertCircle className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              <p>Елеулі қате түзетілмесе, фильм оқу қорына жіберілмейді.</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs tracking-[0.1em] text-neutral-400 sm:flex-row">
          <span className="text-white">Факт · Контекст · Ашық реконструкция</span>
          <span>Сапа тексерудің тәртібіне байланысты.</span>
        </div>
      </div>
    </section>
  );
}
