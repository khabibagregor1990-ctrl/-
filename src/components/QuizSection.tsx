import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, RotateCcw, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/lectureData';
import { EditorialImage } from './EditorialImage';

const BEST_SCORE_KEY = 'qaztarih-quiz-best';
const LETTERS = ['A', 'B', 'C'];

export function QuizSection() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
    } catch {
      return 0;
    }
  });

  const question = QUIZ_QUESTIONS[questionIndex];
  const answered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correct;
  const progressPercent = finished
    ? 100
    : ((questionIndex + (answered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  const handleSelect = (optionIndex: number) => {
    if (answered || finished) return;
    setSelectedAnswer(optionIndex);
    if (optionIndex === question.correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (finished) {
      setQuestionIndex(0);
      setSelectedAnswer(null);
      setScore(0);
      setFinished(false);
      return;
    }
    if (!answered) return;
    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      return;
    }
    const updatedBest = Math.max(bestScore, score);
    setBestScore(updatedBest);
    try {
      localStorage.setItem(BEST_SCORE_KEY, String(updatedBest));
    } catch {
      // Ignore storage errors.
    }
    setFinished(true);
  };

  const percent = Math.round((score / QUIZ_QUESTIONS.length) * 100);
  const summaryTitle =
    percent === 100
      ? 'Өте жақсы!'
      : percent >= 50
        ? 'Жақсы бастама.'
        : 'Зерттеуді жалғастыр.';

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-title"
      className="mx-auto max-w-7xl border-t border-black/10 px-6 py-24 sm:px-8 lg:py-32"
    >
      <div className="mb-12 flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-[#6F6F6F]">
        <span className="font-serif text-base text-black tabular-nums">05</span>
        <span aria-hidden="true" className="h-px w-8 bg-black/25" />
        <span>Өзіңді тексер</span>
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="mb-4 text-xs tracking-[0.14em] text-[#6F6F6F]">
            Білімді бекіт
          </p>
          <h2
            id="quiz-title"
            className="font-serif text-5xl font-normal leading-[0.95] tracking-[-1.6px] text-black [text-wrap:balance] sm:text-6xl"
          >
            Зерттеуші{' '}
            <em className="italic text-[#6F6F6F]">дайын ба?</em>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#6F6F6F] sm:text-base">
            Төрт қысқа сұраққа жауап бер. Қателессең, түсіндірме бірден
            көрсетіледі.
          </p>

          <figure className="mt-9 overflow-hidden rounded-2xl border border-black/10 bg-[#FAFAFA]">
            <EditorialImage
              src="/images/silk-road-valley.jpg"
              alt="Жібек жолы бойындағы таулы өңірдің көрнекі фотосуреті"
              fallbackTitle="Жібек жолы өңірі"
              className="h-56 w-full object-cover grayscale"
            />
            <figcaption className="flex items-center justify-between gap-2 border-t border-black/[0.06] px-4 py-3 text-xs text-[#6F6F6F]">
              <span>Көрнекілік — дәлел емес</span>
              <a
                href="https://www.theatlantic.com/photo/2017/11/a-photo-trip-along-the-ancient-silk-road/546767/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-black transition-colors hover:text-[#6F6F6F] whitespace-nowrap"
              >
                The Atlantic
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>

        <div className="rounded-2xl border border-black/10 bg-[#FAFAFA] p-6 sm:p-10 lg:col-span-7">
          <div className="flex items-center justify-between gap-4 text-xs tracking-[0.14em] text-[#6F6F6F]">
            <span className="tabular-nums">
              {finished
                ? 'Қорытынды'
                : `${String(questionIndex + 1).padStart(2, '0')} / ${String(
                    QUIZ_QUESTIONS.length
                  ).padStart(2, '0')} сұрақ`}
            </span>
            <div className="h-[2px] w-28 overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full bg-black transition-[width] duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {!finished ? (
            <>
              <h3 className="mt-8 font-serif text-3xl font-normal leading-snug text-black sm:text-4xl">
                {question.q}
              </h3>

              <div className="mt-7 grid gap-3">
                {question.options.map((option, i) => {
                  const isRightChoice = i === question.correct;
                  const isChosen = i === selectedAnswer;

                  let stateClass =
                    'border-black/10 bg-white text-black hover:border-black/40';
                  if (answered) {
                    if (isRightChoice) {
                      stateClass = 'border-black bg-black text-white';
                    } else if (isChosen) {
                      stateClass =
                        'border-black/40 bg-neutral-200 text-black';
                    } else {
                      stateClass =
                        'border-black/10 bg-white/60 text-[#6F6F6F]';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelect(i)}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors duration-150 ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      } ${stateClass}`}
                    >
                      <span className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-serif text-sm ${
                            answered && isRightChoice
                              ? 'border-white/40 text-white'
                              : 'border-black/15 text-[#6F6F6F]'
                          }`}
                        >
                          {LETTERS[i]}
                        </span>
                        <span className="leading-snug">{option}</span>
                      </span>
                      {answered && isRightChoice && (
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      {answered && isChosen && !isRightChoice && (
                        <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                aria-live="polite"
                className="mt-5 min-h-[44px] text-sm leading-relaxed text-[#6F6F6F]"
              >
                {answered && (
                  <p className="text-black">
                    <span className="mr-2 font-medium">
                      {isCorrect ? 'Дұрыс:' : 'Түсіндірме:'}
                    </span>
                    <span className="text-[#6F6F6F]">{question.why}</span>
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="py-10">
              <p className="font-serif text-5xl text-black tabular-nums sm:text-6xl">
                {percent}%
              </p>
              <h3 className="mt-4 font-serif text-3xl text-black sm:text-4xl">
                {summaryTitle} Сенің нәтижең: {score} / {QUIZ_QUESTIONS.length}.
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#6F6F6F]">
                {percent === 100
                  ? 'Сен зерттеу логикасының негізгі қадамдарын дұрыс түсіндің.'
                  : 'Негізгі ұғымдарды тағы бір шолып, сұрақтарды қайта байқап көр. Дәрістегі бөлімдерге қайта орала аласың.'}
              </p>
              {bestScore > 0 && (
                <p className="mt-3 text-xs text-[#6F6F6F] tabular-nums">
                  Ең үздік нәтиже: {bestScore} / {QUIZ_QUESTIONS.length}
                </p>
              )}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/10 pt-5">
            <span className="text-xs tracking-[0.12em] text-[#6F6F6F] tabular-nums">
              {finished ? `Нәтиже: ${percent}%` : `Ұпай: ${score}`}
            </span>

            <button
              type="button"
              onClick={handleNext}
              disabled={!finished && !answered}
              className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-2.5 text-sm text-white transition-transform duration-200 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {finished ? (
                <>
                  Қайта өту
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              ) : questionIndex === QUIZ_QUESTIONS.length - 1 ? (
                <>
                  Нәтижені көру
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              ) : answered ? (
                <>
                  Келесі сұрақ
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              ) : (
                'Жауапты таңда'
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
