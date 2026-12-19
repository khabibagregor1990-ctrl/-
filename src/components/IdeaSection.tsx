import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

export function IdeaSection() {
  return (
    <section
      id="idea"
      aria-labelledby="idea-title"
      className="mx-auto max-w-7xl border-t border-black/10 px-6 py-24 sm:px-8 lg:py-32"
    >
      <div className="mb-12 flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-[#6F6F6F]">
        <span className="font-serif text-base text-black tabular-nums">01</span>
        <span aria-hidden="true" className="h-px w-8 bg-black/25" />
        <span>Негізгі идея</span>
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="mb-4 text-xs tracking-[0.14em] text-[#6F6F6F]">
            Көрерменнен — зерттеушіге
          </p>
          <h2
            id="idea-title"
            className="font-serif text-5xl font-normal leading-[0.95] tracking-[-1.6px] text-black [text-wrap:balance] sm:text-6xl lg:text-7xl"
          >
            Тарихты көру аз.{' '}
            <em className="italic text-[#6F6F6F]">Түсіну керек.</em>
          </h2>
        </div>

        <div className="space-y-5 lg:col-span-6 lg:pt-6">
          <p className="font-serif text-2xl leading-snug text-black sm:text-3xl">
            Фильм жасау — әуелі дұрыс сұрақ қоюдан басталады.
          </p>
          <p className="max-w-[65ch] text-base leading-relaxed text-[#6F6F6F]">
            «Тарих киностудиясы» жобасында білім алушы тарихи тақырыпты зерттейді,
            дереккөздерді салыстырады, дәлелді сценарий жазады және қысқаметражды
            фильм арқылы өз түсінігін ұсынады.
          </p>
          <p className="max-w-[65ch] text-base leading-relaxed text-[#6F6F6F]">
            Кино — тарих сабағын алмастырмайды. Ол зерттеуді, талдауды,
            шығармашылық шешімді және білімді қорғауды бір арнаға тоғыстыратын оқу
            өнімі.
          </p>

          <div className="mt-8 rounded-2xl border border-black/10 bg-[#FAFAFA] p-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#6F6F6F]">
              Негізгі сұрақ
            </p>
            <p className="mt-2 font-serif text-2xl leading-snug text-black">
              Бұл оқиға неліктен болды және оның қоғамға әсері қандай?
            </p>
          </div>
        </div>
      </div>

      {/* Curated editorial visual triptych */}
      <div className="mt-20 grid items-stretch gap-6 md:grid-cols-3">
        <figure className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#FAFAFA]">
          <div className="overflow-hidden">
            <EditorialImage
              src="/images/archival-history.jpg"
              alt="Қазақстан тарихына қатысты архивтік фотоматериалдардың шынайы бейнесі"
              fallbackTitle="Архивтік мұра"
              className="h-72 w-full object-cover grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          </div>
          <figcaption className="mt-auto flex flex-col gap-1 border-t border-black/[0.06] p-5">
            <span className="text-xs font-medium tracking-[0.12em] text-[#6F6F6F]">
              Архивтік мұра
            </span>
            <a
              href="https://voicesoncentralasia.org/archival-treasures-of-kazakhstan-offer-new-images-and-voices-of-its-history/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm text-black transition-colors hover:text-[#6F6F6F]"
            >
              Қазақстан тарихының архив қоры
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </figcaption>
        </figure>

        <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-[#F5F5F5] p-6">
          <div>
            <span aria-hidden="true" className="block h-px w-8 bg-black" />
            <p className="mt-6 font-serif text-2xl leading-snug text-black sm:text-3xl">
              «Дереккөзсіз тарихи тұжырымды қорғау қиын.»
            </p>
            <p className="mt-3 text-xs tracking-[0.12em] text-[#6F6F6F]">
              Жобаның әдістемелік қағидасы
            </p>
          </div>
          <figure className="mt-6 overflow-hidden rounded-xl border border-black/[0.08] bg-white">
            <EditorialImage
              src="/images/balbal-stones.jpg"
              alt="Орталық Азияның түркі дәуіріне қатысты балбал тастар"
              fallbackTitle="Балбал тастар"
              className="h-32 w-full object-cover grayscale"
            />
            <figcaption className="p-3">
              <a
                href="https://silkadv.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#6F6F6F] transition-colors hover:text-black"
              >
                Орталық Азиядағы түркі тас мүсіндері · Silk Road Adventures
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>

        <figure className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#FAFAFA]">
          <div className="overflow-hidden">
            <EditorialImage
              src="/images/film-set.jpg"
              alt="Түсірілім алаңындағы оператор мен камераның нақты фотосуреті"
              fallbackTitle="Киноөндіріс"
              className="h-72 w-full object-cover grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          </div>
          <figcaption className="mt-auto flex flex-col gap-1 border-t border-black/[0.06] p-5">
            <span className="text-xs font-medium tracking-[0.12em] text-[#6F6F6F]">
              Авторлық өнім
            </span>
            <a
              href="https://www.sonycine.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm text-black transition-colors hover:text-[#6F6F6F]"
            >
              Киноөндіріс барысы · Sony Cine
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
          <span className="text-xs tracking-[0.12em] text-[#6F6F6F]">
            Жобаның тірек сұрағы
          </span>
          <span className="font-serif text-xl text-black">
            Қандай тұжырымымды қай дерек растайды?
          </span>
        </div>
        <a
          href="#process"
          className="inline-flex items-center gap-1.5 text-sm text-black transition-colors hover:text-[#6F6F6F] whitespace-nowrap shrink-0"
        >
          Өндіріс кезеңдеріне өту
          <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
