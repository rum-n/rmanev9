import { useEffect, useMemo, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { PageHeading } from "../components/PageHeading";
import { flashcards, type Flashcard } from "../data/flashcards";

const ALL_TOPICS = "all";
const CARDS_PER_PAGE = 20;

/** Ink border + hard shadow, shared by the controls and the cards. */
const CHUNKY_CONTROL =
  "border-[3px] border-ink rounded-lg shadow-card-sm transition-all duration-normal hover:-translate-y-0.5 hover:shadow-card active:translate-y-0 active:shadow-card-sm";

const FlipCard = ({ card }: { card: Flashcard }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFlipped((flipped) => !flipped)}
      aria-pressed={isFlipped}
      className="group block w-full h-[300px] md:h-[400px] p-0 bg-transparent rounded-2xl text-left cursor-pointer shadow-card-xl transition-all duration-normal hover:-translate-y-0.5 hover:shadow-card-2xl active:translate-y-0 active:shadow-card focus-visible:outline-none focus-visible:shadow-card-2xl"
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative w-full h-full border-4 border-ink rounded-2xl transition-transform duration-slow"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Question */}
        <div
          className="absolute inset-0 flex flex-col items-start p-lg md:p-xl bg-gradient-to-br from-sun to-coral border-[3px] border-ink rounded-lg overflow-y-auto"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="mb-md md:mb-lg px-sm py-xs border-2 border-ink rounded-sm bg-white/80 text-xs md:text-sm font-bold uppercase tracking-wider text-ink">
            {card.topic}
          </span>
          <h2 className="m-0 text-base md:text-xl font-extrabold leading-snug text-ink">
            {card.question}
          </h2>
        </div>

        {/* Answer */}
        <div
          className="absolute inset-0 flex flex-col items-start p-lg md:p-xl bg-gradient-to-br from-teal to-teal-deep border-[3px] border-ink rounded-lg overflow-y-auto"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="mb-sm md:mb-md px-sm py-xs border-2 border-white/30 rounded-md bg-ink/80 text-[0.625rem] md:text-xs font-bold uppercase tracking-widest text-white/90">
            Answer
          </span>
          <p className="m-0 p-md md:p-lg border-2 border-white/30 rounded-md bg-ink/30 text-sm md:text-base font-semibold leading-relaxed text-white">
            {card.answer}
          </p>
        </div>
      </div>
    </button>
  );
};

export const Flashcards = () => {
  const [topic, setTopic] = useState<string>(ALL_TOPICS);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasPaged = useRef(false);

  const topics = useMemo(
    () => Array.from(new Set(flashcards.map((card) => card.topic))).sort(),
    [],
  );

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return flashcards.filter((card) => {
      const matchesTopic = topic === ALL_TOPICS || card.topic === topic;
      const matchesSearch =
        term === "" ||
        `${card.question} ${card.answer}`.toLowerCase().includes(term);

      return matchesTopic && matchesSearch;
    });
  }, [topic, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / CARDS_PER_PAGE));
  const paginated = filtered.slice(
    (currentPage - 1) * CARDS_PER_PAGE,
    currentPage * CARDS_PER_PAGE,
  );

  // Paging from the buttons at the bottom would otherwise leave you at the
  // bottom of the next page. Filtering shouldn't move the view.
  useEffect(() => {
    if (!hasPaged.current) return;
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [currentPage]);

  const goToPage = (page: number) => {
    hasPaged.current = true;
    setCurrentPage(page);
  };

  const resetTo = (apply: () => void) => {
    hasPaged.current = false;
    apply();
    setCurrentPage(1);
  };

  return (
    <Layout>
      <div className="w-full max-w-5xl pb-3xl">
        <section>
          <PageHeading title="Devjob Flashcards">
            {flashcards.length} questions that come up in developer interviews,
            across {topics.length} topics. Click a card to flip it.
          </PageHeading>

          <div className="flex flex-col md:flex-row gap-md mb-lg">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) =>
                resetTo(() => setSearchTerm(event.target.value))
              }
              placeholder="Search questions and answers..."
              className={`flex-grow bg-surface px-md py-sm text-base text-primary placeholder:text-tertiary focus:outline-none focus:shadow-card box-border md:px-lg md:py-md ${CHUNKY_CONTROL}`}
            />

            <select
              value={topic}
              onChange={(event) => resetTo(() => setTopic(event.target.value))}
              aria-label="Filter by topic"
              className={`cursor-pointer bg-surface px-md py-sm text-base font-medium text-primary focus:outline-none focus:shadow-card box-border md:px-lg md:py-md ${CHUNKY_CONTROL}`}
            >
              <option value={ALL_TOPICS}>All topics</option>
              {topics.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <p className="mb-lg text-xs font-bold uppercase tracking-wider text-secondary">
            {filtered.length === flashcards.length
              ? `${flashcards.length} cards`
              : `${filtered.length} of ${flashcards.length} cards`}
            {totalPages > 1 && ` · page ${currentPage} of ${totalPages}`}
          </p>

          {paginated.length > 0 ? (
            <div
              ref={gridRef}
              className="grid gap-lg md:gap-xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 scroll-mt-xl"
            >
              {paginated.map((card) => (
                <FlipCard key={card.id} card={card} />
              ))}
            </div>
          ) : (
            <p className="py-3xl text-center text-lg text-secondary">
              No cards match your search.
            </p>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-md mt-2xl">
              <button
                type="button"
                onClick={() => goToPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`px-md py-sm text-sm font-bold uppercase tracking-wider ${
                  currentPage === 1
                    ? "border-[3px] border-ink rounded-lg bg-surface-hover text-tertiary cursor-not-allowed"
                    : `bg-sun text-ink ${CHUNKY_CONTROL}`
                }`}
              >
                Previous
              </button>

              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`px-md py-sm text-sm font-bold uppercase tracking-wider ${
                  currentPage === totalPages
                    ? "border-[3px] border-ink rounded-lg bg-surface-hover text-tertiary cursor-not-allowed"
                    : `bg-sun text-ink ${CHUNKY_CONTROL}`
                }`}
              >
                Next
              </button>
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
};
