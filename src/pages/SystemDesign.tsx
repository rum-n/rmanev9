import { useEffect, useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { PageHeading } from "../components/PageHeading";
import {
  concepts,
  conceptCategories,
  framework,
  numbers,
  type ConceptCategory,
} from "../data/systemDesign";
import {
  questions,
  difficulties,
  type DesignQuestion,
  type Difficulty,
} from "../data/systemDesignQuestions";

const STORAGE_KEY = "system-design-reviewed";

/** Reading list state. Per-browser only - nothing leaves the page. */
const loadReviewed = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
};

const CARD = "bg-surface border-2 border-ink rounded-lg shadow-card-sm";
const PILL =
  "px-sm py-xs border-2 border-ink rounded-sm text-xs font-bold uppercase tracking-wider";
const JUMP =
  "px-md py-sm bg-surface border-2 border-ink rounded-lg text-xs font-bold uppercase tracking-wider text-primary no-underline shadow-card-sm transition-all duration-normal hover:-translate-y-0.5 hover:shadow-card";

const difficultyTone: Record<Difficulty, string> = {
  Core: "bg-sun text-ink",
  Common: "bg-teal text-ink",
  Advanced: "bg-coral text-ink",
};

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="m-0 pl-lg list-disc text-sm text-secondary leading-normal space-y-xs">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const SubHeading = ({ children }: { children: React.ReactNode }) => (
  <h4 className="m-0 mb-sm text-xs font-bold uppercase tracking-wider text-primary">
    {children}
  </h4>
);

const QuestionCard = ({
  question,
  isReviewed,
  onToggleReviewed,
}: {
  question: DesignQuestion;
  isReviewed: boolean;
  onToggleReviewed: () => void;
}) => {
  const [showOutline, setShowOutline] = useState(false);
  const [showDeepDive, setShowDeepDive] = useState(false);

  return (
    <article className={`${CARD} p-lg`}>
      <div className="flex flex-wrap items-start justify-between gap-md mb-sm">
        <button
          type="button"
          onClick={() => setShowOutline((open) => !open)}
          aria-expanded={showOutline}
          className="flex-grow text-left bg-transparent p-0 cursor-pointer border-0"
        >
          <h3 className="m-0 text-lg font-bold text-primary leading-normal">
            {question.title}
          </h3>
        </button>

        <button
          type="button"
          onClick={onToggleReviewed}
          aria-pressed={isReviewed}
          className={`${PILL} shrink-0 cursor-pointer transition-all duration-normal ${
            isReviewed
              ? "bg-teal text-ink"
              : "bg-surface text-tertiary hover:bg-surface-hover"
          }`}
        >
          {isReviewed ? "✓ Reviewed" : "Mark reviewed"}
        </button>
      </div>

      <div className="flex flex-wrap gap-xs mb-md">
        <span className={`${PILL} ${difficultyTone[question.difficulty]}`}>
          {question.difficulty}
        </span>
        {question.themes.map((theme) => (
          <span key={theme} className={`${PILL} bg-surface-hover text-secondary`}>
            {theme}
          </span>
        ))}
      </div>

      <p className="m-0 mb-md text-sm text-secondary leading-normal">
        <span className="font-bold text-primary">The crux: </span>
        {question.crux}
      </p>

      <button
        type="button"
        onClick={() => setShowOutline((open) => !open)}
        aria-expanded={showOutline}
        className="text-sm font-bold text-blue-600 bg-transparent border-0 p-0 cursor-pointer hover:text-blue-700"
      >
        {showOutline ? "Hide outline" : "Show outline"}
      </button>

      {showOutline && (
        <div className="mt-md pt-md border-t-2 border-ink/15 flex flex-col gap-md">
          <div className="grid gap-md md:grid-cols-2">
            <div>
              <SubHeading>Functional</SubHeading>
              <Bullets items={question.functional} />
            </div>
            <div>
              <SubHeading>Non-functional</SubHeading>
              <Bullets items={question.nonFunctional} />
            </div>
          </div>

          <div>
            <SubHeading>Back of the envelope</SubHeading>
            <Bullets items={question.estimates} />
          </div>

          <div>
            <SubHeading>Approach</SubHeading>
            <Bullets items={question.outline} />
          </div>

          <button
            type="button"
            onClick={() => setShowDeepDive((open) => !open)}
            aria-expanded={showDeepDive}
            className="self-start text-sm font-bold text-blue-600 bg-transparent border-0 p-0 cursor-pointer hover:text-blue-700"
          >
            {showDeepDive ? "Hide deep dive" : "Show deep dive"}
          </button>

          {showDeepDive && (
            <div className="pt-md border-t-2 border-ink/15 flex flex-col gap-md">
              <div className="grid gap-md md:grid-cols-2">
                <div>
                  <SubHeading>API sketch</SubHeading>
                  <Bullets items={question.api} />
                </div>
                <div>
                  <SubHeading>Data model</SubHeading>
                  <Bullets items={question.dataModel} />
                </div>
              </div>

              <div>
                <SubHeading>Key decisions</SubHeading>
                <div className="flex flex-col gap-sm">
                  {question.decisions.map((d) => (
                    <div
                      key={d.decision}
                      className="p-md bg-surface-hover border-2 border-ink/15 rounded-md"
                    >
                      <p className="m-0 mb-xs text-sm font-bold text-primary">
                        {d.decision}
                      </p>
                      <p className="m-0 mb-xs text-sm text-secondary leading-normal">
                        <span className="font-semibold">Choice: </span>
                        {d.choice}
                      </p>
                      <p className="m-0 text-sm text-secondary leading-normal">
                        <span className="font-semibold">Tradeoff: </span>
                        {d.tradeoff}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <SubHeading>Where they'll push</SubHeading>
                <Bullets items={question.deepDives} />
              </div>

              <div>
                <SubHeading>Common pitfalls</SubHeading>
                <Bullets items={question.pitfalls} />
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export const SystemDesign = () => {
  const [reviewed, setReviewed] = useState<Set<string>>(new Set());
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [onlyUnreviewed, setOnlyUnreviewed] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ConceptCategory | "all">("all");

  useEffect(() => {
    setReviewed(new Set(loadReviewed()));
  }, []);

  const toggleReviewed = (id: string) => {
    setReviewed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // Private browsing or blocked storage - progress just won't persist.
      }
      return next;
    });
  };

  const visibleQuestions = useMemo(() => {
    const term = search.trim().toLowerCase();
    return questions.filter((q) => {
      const matchesDifficulty =
        difficulty === "all" || q.difficulty === difficulty;
      const matchesReviewed = !onlyUnreviewed || !reviewed.has(q.id);
      const matchesSearch =
        term === "" ||
        `${q.title} ${q.crux} ${q.themes.join(" ")}`
          .toLowerCase()
          .includes(term);
      return matchesDifficulty && matchesReviewed && matchesSearch;
    });
  }, [difficulty, onlyUnreviewed, search, reviewed]);

  const visibleConcepts = useMemo(
    () =>
      concepts.filter((c) => category === "all" || c.category === category),
    [category],
  );

  const reviewedCount = questions.filter((q) => reviewed.has(q.id)).length;

  return (
    <Layout>
      <div className="w-full max-w-5xl pb-3xl">
        <PageHeading title="System Design">
          Interview prep I keep for myself, open to anyone who finds it useful.
          The method first, then {questions.length} standard questions worked
          through, {concepts.length} concepts with their tradeoffs, and the
          numbers worth memorising.
        </PageHeading>

        <nav className="flex flex-wrap gap-sm mb-2xl">
          <a href="#method" className={JUMP}>
            The method
          </a>
          <a href="#questions" className={JUMP}>
            {questions.length} questions
          </a>
          <a href="#concepts" className={JUMP}>
            {concepts.length} concepts
          </a>
          <a href="#numbers" className={JUMP}>
            Numbers
          </a>
        </nav>

        {/* ---------- The method ---------- */}
        <section id="method" className="mb-3xl scroll-mt-lg">
          <h2
            className="text-2xl md:text-3xl font-bold text-primary m-0 mb-sm leading-none"
            style={{ fontFamily: '"Bebas Neue", sans-serif' }}
          >
            The method
          </h2>
          <p className="m-0 mb-lg text-sm text-secondary leading-normal max-w-2xl">
            Same order every time. The value is in not having to decide what to
            do next while also designing.
          </p>

          <ol className="list-none m-0 p-0 flex flex-col gap-md">
            {framework.map((step, index) => (
              <li key={step.title} className={`${CARD} p-lg`}>
                <div className="flex flex-wrap items-baseline gap-md mb-sm">
                  <span className={`${PILL} bg-sun text-ink`}>
                    {index + 1}
                  </span>
                  <h3 className="m-0 text-lg font-bold text-primary">
                    {step.title}
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-wider text-tertiary">
                    {step.minutes}
                  </span>
                </div>
                <p className="m-0 mb-sm text-sm text-secondary leading-normal">
                  {step.detail}
                </p>
                <p className="m-0 text-sm text-secondary leading-normal">
                  <span className="font-bold text-primary">Watch for: </span>
                  {step.watchFor}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Questions ---------- */}
        <section id="questions" className="mb-3xl scroll-mt-lg">
          <h2
            className="text-2xl md:text-3xl font-bold text-primary m-0 mb-sm leading-none"
            style={{ fontFamily: '"Bebas Neue", sans-serif' }}
          >
            Questions
          </h2>
          <p className="m-0 mb-lg text-sm text-secondary leading-normal max-w-2xl">
            Read the title, try it yourself, then open the outline. The deep
            dive is behind a second expand so you can check your own reasoning
            rather than read ahead.
          </p>

          <div className="flex flex-col md:flex-row gap-md mb-md">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="flex-grow px-md py-sm bg-surface border-2 border-ink rounded-lg text-base text-primary shadow-card-sm placeholder:text-tertiary focus:outline-none focus:shadow-card box-border"
            />
            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value as Difficulty | "all")
              }
              aria-label="Filter by difficulty"
              className="px-md py-sm bg-surface border-2 border-ink rounded-lg text-base font-medium text-primary shadow-card-sm cursor-pointer focus:outline-none focus:shadow-card box-border"
            >
              <option value="all">All difficulties</option>
              {difficulties.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-md mb-lg">
            <button
              type="button"
              onClick={() => setOnlyUnreviewed((v) => !v)}
              aria-pressed={onlyUnreviewed}
              className={`${PILL} cursor-pointer transition-all duration-normal ${
                onlyUnreviewed
                  ? "bg-sun text-ink shadow-card-sm"
                  : "bg-surface text-secondary hover:bg-surface-hover"
              }`}
            >
              Unreviewed only
            </button>

            <p className="m-0 text-xs font-bold uppercase tracking-wider text-secondary">
              {reviewedCount} of {questions.length} reviewed
              {reviewedCount > 0 && (
                <>
                  {" · "}
                  <button
                    type="button"
                    onClick={() => {
                      setReviewed(new Set());
                      try {
                        localStorage.removeItem(STORAGE_KEY);
                      } catch {
                        // Nothing to clear if storage is unavailable.
                      }
                    }}
                    className="bg-transparent border-0 p-0 text-xs font-bold uppercase tracking-wider text-blue-600 cursor-pointer hover:text-blue-700"
                  >
                    Reset
                  </button>
                </>
              )}
            </p>
          </div>

          {visibleQuestions.length > 0 ? (
            <div className="flex flex-col gap-lg">
              {visibleQuestions.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  isReviewed={reviewed.has(q.id)}
                  onToggleReviewed={() => toggleReviewed(q.id)}
                />
              ))}
            </div>
          ) : (
            <p className="py-2xl text-center text-lg text-secondary">
              Nothing matches. {onlyUnreviewed && "You may have reviewed them all."}
            </p>
          )}
        </section>

        {/* ---------- Concepts ---------- */}
        <section id="concepts" className="mb-3xl scroll-mt-lg">
          <h2
            className="text-2xl md:text-3xl font-bold text-primary m-0 mb-sm leading-none"
            style={{ fontFamily: '"Bebas Neue", sans-serif' }}
          >
            Concepts
          </h2>
          <p className="m-0 mb-lg text-sm text-secondary leading-normal max-w-2xl">
            Each one with what it costs you, not just what it does. Knowing the
            tradeoff is what separates naming a thing from choosing it.
          </p>

          <div className="flex flex-wrap gap-sm mb-lg">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`${PILL} cursor-pointer transition-all duration-normal ${
                category === "all"
                  ? "bg-sun text-ink shadow-card-sm"
                  : "bg-surface text-secondary hover:bg-surface-hover"
              }`}
            >
              All
            </button>
            {conceptCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`${PILL} cursor-pointer transition-all duration-normal ${
                  category === c
                    ? "bg-sun text-ink shadow-card-sm"
                    : "bg-surface text-secondary hover:bg-surface-hover"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-md md:grid-cols-2">
            {visibleConcepts.map((concept) => (
              <article key={concept.id} className={`${CARD} p-lg`}>
                <div className="flex flex-wrap items-baseline justify-between gap-sm mb-sm">
                  <h3 className="m-0 text-base font-bold text-primary leading-normal">
                    {concept.name}
                  </h3>
                  <span className={`${PILL} bg-surface-hover text-secondary`}>
                    {concept.category}
                  </span>
                </div>
                <p className="m-0 mb-sm text-sm text-secondary leading-normal">
                  {concept.definition}
                </p>
                <p className="m-0 mb-sm text-sm text-secondary leading-normal">
                  <span className="font-bold text-primary">Use when: </span>
                  {concept.useWhen}
                </p>
                <p className="m-0 mb-sm text-sm text-secondary leading-normal">
                  <span className="font-bold text-primary">Tradeoff: </span>
                  {concept.tradeoff}
                </p>
                <p className="m-0 pt-sm border-t-2 border-ink/15 text-sm italic text-tertiary leading-normal">
                  {concept.followUp}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Numbers ---------- */}
        <section id="numbers" className="scroll-mt-lg">
          <h2
            className="text-2xl md:text-3xl font-bold text-primary m-0 mb-sm leading-none"
            style={{ fontFamily: '"Bebas Neue", sans-serif' }}
          >
            Numbers
          </h2>
          <p className="m-0 mb-lg text-sm text-secondary leading-normal max-w-2xl">
            Enough to do estimation out loud without stalling.
          </p>

          <div className="grid gap-lg md:grid-cols-2">
            {numbers.map((group) => (
              <div key={group.title} className={`${CARD} p-lg`}>
                <h3 className="m-0 mb-xs text-lg font-bold text-primary">
                  {group.title}
                </h3>
                <p className="m-0 mb-md text-xs text-tertiary leading-normal">
                  {group.caveat}
                </p>
                <dl className="m-0 flex flex-col gap-xs">
                  {group.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-wrap items-baseline justify-between gap-sm py-xs border-b-2 border-ink/10 last:border-b-0"
                    >
                      <dt className="text-sm text-secondary leading-normal">
                        {fact.label}
                        {fact.note && (
                          <span className="block text-xs text-tertiary">
                            {fact.note}
                          </span>
                        )}
                      </dt>
                      <dd className="m-0 text-sm font-bold text-primary whitespace-nowrap">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};
