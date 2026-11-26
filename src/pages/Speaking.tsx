import { useMemo } from "react";
import { Layout } from "../components/Layout";
import { PageHeading } from "../components/PageHeading";
import { talks, type Talk } from "../data/talks";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const TalkCard = ({ talk }: { talk: Talk }) => {
  const links = [
    talk.videoUrl && { label: "Watch the talk →", url: talk.videoUrl },
    talk.slidesUrl && { label: "Slides →", url: talk.slidesUrl },
    talk.url && { label: "Talk page →", url: talk.url },
  ].filter(Boolean) as { label: string; url: string }[];

  return (
    <article className="bg-surface border-2 border-ink rounded-lg p-lg shadow-card-sm transition-all duration-normal hover:bg-surface-hover hover:-translate-y-0.5 hover:shadow-card">
      <p className="m-0 mb-xs text-xs text-tertiary font-medium leading-normal">
        {talk.event} · {formatDate(talk.date)}
        {talk.location ? ` · ${talk.location}` : ""}
        {talk.duration ? ` · ${talk.duration}` : ""}
      </p>

      <h2 className="text-lg m-0 mb-md text-primary font-semibold leading-normal">
        {talk.title}
      </h2>

      <p className="m-0 mb-md text-secondary leading-normal text-sm">
        {talk.description}
      </p>

      {talk.tags.length > 0 && (
        <div className="flex flex-wrap gap-xs mb-md">
          {talk.tags.map((tag) => (
            <span
              key={tag}
              className="bg-surface-hover text-secondary px-sm py-xs rounded-sm text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {links.length > 0 && (
        <div className="flex flex-wrap gap-lg pt-md border-t border-line">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 no-underline font-semibold hover:text-blue-700"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
};

export const Speaking = () => {
  const { upcoming, past } = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const byDateDesc = (a: Talk, b: Talk) => b.date.localeCompare(a.date);

    return {
      upcoming: talks
        .filter((t) => t.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date)),
      past: talks.filter((t) => t.date < today).sort(byDateDesc),
    };
  }, []);

  return (
    <Layout>
      <div className="w-full max-w-5xl overflow-x-hidden pb-3xl">
        <section>
          <PageHeading title="Speaking">
            Occasionally I get to talk about the things I've learned building
            software. Here's where I've done that.
          </PageHeading>

          {upcoming.length > 0 && (
            <div className="mb-2xl">
              <h2 className="text-sm font-bold text-primary mb-md uppercase tracking-wider">
                Upcoming
              </h2>
              <div className="flex flex-col gap-lg">
                {upcoming.map((talk) => (
                  <TalkCard key={talk.title + talk.date} talk={talk} />
                ))}
              </div>
            </div>
          )}

          {past.length > 0 && (
            <div>
              {upcoming.length > 0 && (
                <h2 className="text-sm font-bold text-primary mb-md uppercase tracking-wider">
                  Past
                </h2>
              )}
              <div className="flex flex-col gap-lg">
                {past.map((talk) => (
                  <TalkCard key={talk.title + talk.date} talk={talk} />
                ))}
              </div>
            </div>
          )}

          {talks.length === 0 && (
            <p className="text-tertiary text-sm">Nothing booked just yet.</p>
          )}
        </section>
      </div>
    </Layout>
  );
};
