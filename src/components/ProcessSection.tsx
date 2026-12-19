import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { PRODUCTION_STEPS } from '../data/lectureData';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PRODUCTION_STEPS[activeIndex];
  const progressPercent = ((activeIndex + 1) / PRODUCTION_STEPS.length) * 100;

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="mx-auto max-w-7xl border-t border-black/10 px-6 py-24 sm:px-8 lg:py-32"
    >
      <div className="mb-12 flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-[#6F6F6F]">
        <span className="font-serif text-base text-black tabular-nums">02</span>
        <span aria-hidden="true" className="h-px w-8 bg-black/25" />
        <span>Өндіріс жолы</span>
      </div>

      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="mb-4 text-xs tracking-[0.14em] text-[#6F6F6F]">
            Идеядан — қорғауға
          </p>
          <h2
            id="process-title"
            className="font-serif text-5xl font-normal leading-[0.95] tracking-[-1.6px] text-black [text-wrap:balance] sm:text-6xl lg:text-7xl"
          >
            Сегіз кезең.{' '}
            <em className="italic text-[#6F6F6F]">Бір жауапты тарих.</em>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#6F6F6F] sm:text-base">
          Әр кезең келесі қадамға негіз дайындайды. Кез келген көріністің тарихи
          дәлелі болуы керек.
        </p>
      </div>

      <div className="grid overflow-hidden rounded-2xl border border-black/10 lg:grid-cols-12">
        {/* Step selector list */}
        <div
          role="tablist"
          aria-label="Фильм жасау кезеңдері"
          className="divide-y divide-black/[0.08] border-b border-black/10 bg-white lg:col-span-5 lg:border-b-0 lg:border-r"
        >
          {PRODUCTION_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-black text-white'
                    : 'bg-white text-[#6F6F6F] hover:bg-[#FAFAFA] hover:text-black'
                }`}
              >
                <span className="flex items-center gap-4 min-w-0">
                  <span
                    className={`font-serif text-base tabular-nums shrink-0 ${
                      isActive ? 'text-white/70' : 'text-[#6F6F6F]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="truncate text-sm font-medium">{step.label}</span>
                </span>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Active stage detail panel */}
        <article
          aria-live="polite"
          className="flex flex-col bg-[#FAFAFA] p-8 sm:p-10 lg:col-span-7 lg:p-12"
        >
          <div className="flex items-center gap-3 text-xs tracking-[0.14em] text-[#6F6F6F]">
            <span className="font-serif text-base text-black tabular-nums">
              {currentStep.number} / 08
            </span>
            <span aria-hidden="true">·</span>
            <span>{currentStep.phase}</span>
          </div>

          <h3 className="mt-10 font-serif text-4xl font-normal leading-tight tracking-[-0.8px] text-black sm:text-5xl">
            {currentStep.title}
          </h3>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#6F6F6F]">
            {currentStep.text}
          </p>

          <div className="mt-8 border-y border-black/10 py-5">
            <span className="block text-xs tracking-[0.14em] text-[#6F6F6F]">
              Нәтижесі
            </span>
            <strong className="mt-1.5 block text-sm font-medium text-black sm:text-base">
              {currentStep.output}
            </strong>
          </div>

          <div className="mt-auto flex items-center justify-between gap-6 pt-10">
            <span className="text-xs text-[#6F6F6F] tabular-nums whitespace-nowrap">
              {activeIndex + 1} / {PRODUCTION_STEPS.length} қадам
            </span>
            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full bg-black transition-[width] duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </article>
      </div>

      <div className="mt-6 flex items-center gap-4 rounded-2xl border border-black/10 bg-white px-6 py-5">
        <Info className="h-4 w-4 shrink-0 text-[#6F6F6F]" aria-hidden="true" />
        <p className="flex-1 font-serif text-xl leading-snug text-black">
          Дерекпен расталмаған көркем шешім дайын фильмде факт ретінде
          көрсетілмеуі керек.
        </p>
        <span className="hidden text-xs tracking-[0.12em] text-[#6F6F6F] sm:inline whitespace-nowrap">
          Негізгі ереже
        </span>
      </div>
    </section>
  );
}
