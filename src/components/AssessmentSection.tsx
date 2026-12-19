import { useEffect, useState } from 'react';
import { ASSESSMENT_CRITERIA } from '../data/lectureData';

const STORAGE_KEY = 'qaztarih-ai-understood';

export function AssessmentSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [understood, setUnderstood] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(understood));
    } catch {
      // Ignore storage quota or sandbox restrictions.
    }
  }, [understood]);

  const current = ASSESSMENT_CRITERIA[selectedIndex];

  return (
    <section
      id="assessment"
      aria-labelledby="assessment-title"
      className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32"
    >
      <div className="mb-12 flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-[#6F6F6F]">
        <span className="font-serif text-base text-black tabular-nums">04</span>
        <span aria-hidden="true" className="h-px w-8 bg-black/25" />
        <span>Ашық бағалау</span>
      </div>

      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="mb-4 text-xs tracking-[0.14em] text-[#6F6F6F]">
            Көркем эффекттен — тарихи дәлелге
          </p>
          <h2
            id="assessment-title"
            className="font-serif text-5xl font-normal leading-[0.95] tracking-[-1.6px] text-black [text-wrap:balance] sm:text-6xl lg:text-7xl"
          >
            Әдемі кадр{' '}
            <em className="italic text-[#6F6F6F]">қатені өтемейді.</em>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#6F6F6F] sm:text-base">
          Тарихи дәлдік пен зерттеу жұмысы жалпы бағалаудың негізгі бөлігін
          құрайды.
        </p>
      </div>

      <div className="grid items-stretch gap-10 border-t border-black/10 pt-10 lg:grid-cols-12">
        <div className="flex flex-col divide-y divide-black/10 lg:col-span-7">
          {ASSESSMENT_CRITERIA.map((criterion, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={criterion.number}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedIndex(index)}
                className={`group py-5 text-left transition-colors cursor-pointer ${
                  isActive ? 'text-black' : 'text-[#6F6F6F] hover:text-black'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-serif text-sm tabular-nums ${
                        isActive ? 'text-black' : 'text-[#6F6F6F]'
                      }`}
                    >
                      {criterion.number}
                    </span>
                    <span className="text-sm font-medium sm:text-base">
                      {criterion.name}
                    </span>
                  </span>
                  <span className="font-serif text-3xl text-black tabular-nums shrink-0">
                    {criterion.value}
                    <span className="ml-0.5 font-sans text-xs text-[#6F6F6F]">%</span>
                  </span>
                </div>
                <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-black/10 pl-0">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isActive ? 'bg-black' : 'bg-black/30 group-hover:bg-black/60'
                    }`}
                    style={{ width: `${criterion.value}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <article
          aria-live="polite"
          className="flex flex-col justify-between rounded-2xl border border-black/10 bg-[#FAFAFA] p-8 sm:p-10 lg:col-span-5"
        >
          <div>
            <p className="text-xs tracking-[0.14em] text-[#6F6F6F]">
              Бағалау өлшемі
            </p>
            <div className="mt-5 font-serif text-7xl leading-none text-black tabular-nums sm:text-8xl">
              {current.value}
              <span className="text-3xl text-[#6F6F6F]">%</span>
            </div>
            <h3 className="mt-6 font-serif text-3xl text-black">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6F6F6F]">
              {current.text}
            </p>
          </div>
          <div className="mt-8 border-t border-black/10 pt-5">
            <span className="text-xs font-medium tracking-[0.12em] text-black">
              Маңызды
            </span>
            <p className="mt-1.5 text-xs text-[#6F6F6F]">
              Жеке қорғау әр қатысушыға бөлек бағаланады.
            </p>
          </div>
        </article>
      </div>

      {/* Academic integrity toggle */}
      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-black/10 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 font-serif text-sm text-black">
            ЖИ
          </span>
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-black">
              ЖИ және академиялық адалдық
            </p>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#6F6F6F]">
              ЖИ — өндіріс құралы; ол оқушының тарихи білімін алмастырмайды. ЖИ
              қолданылған тұстарды ашық көрсетіп, жалған дәйексөз бен ойдан
              шығарылған деректі шынайы факт ретінде ұсынба.
            </p>
          </div>
        </div>

        <label className="inline-flex shrink-0 cursor-pointer items-center gap-3 select-none">
          <input
            type="checkbox"
            checked={understood}
            onChange={(e) => setUnderstood(e.target.checked)}
            className="peer sr-only"
          />
          <span className="relative h-6 w-11 rounded-full bg-black/15 transition-colors peer-checked:bg-black peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black">
            <span
              className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
                understood ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </span>
          <span className="text-sm font-medium text-black whitespace-nowrap">
            Түсіндім
          </span>
        </label>
      </div>

      {understood && (
        <p
          role="status"
          aria-live="polite"
          className="mt-3 text-xs text-[#6F6F6F]"
        >
          Белгі сақталды: ЖИ қолданылса, оны ашық көрсетіп, тарихи деректі бөлек
          тексересің.
        </p>
      )}
    </section>
  );
}
