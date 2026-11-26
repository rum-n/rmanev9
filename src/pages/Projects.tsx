import { Layout } from "../components/Layout";
import { PageHeading } from "../components/PageHeading";
import { projects } from "../data/projects";
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

type Filter = "all" | "personal" | "client" | "app";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "personal", label: "Personal" },
  { value: "client", label: "Client" },
  { value: "app", label: "App" },
];

export const Projects = () => {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    return projects
      .filter((p) => filter === "all" || p.tags.includes(filter))
      .sort((a, b) => Number(b.year) - Number(a.year));
  }, [filter]);

  return (
    <Layout>
      <div className="w-full max-w-5xl overflow-x-hidden pb-3xl">
        <section>
          <PageHeading title="Projects">
            Ten years of things I've built - some to learn, some to earn.
          </PageHeading>

          <div className="flex flex-wrap gap-sm mb-xl">
            {FILTERS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setFilter(value)}
                className={`px-md py-sm rounded-md text-sm font-medium transition-all duration-normal ${
                  filter === value
                    ? "border border-blue-600 bg-blue-600 text-white"
                    : "border border-line bg-surface text-secondary hover:bg-surface-hover hover:-translate-y-0.5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid gap-lg grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <div
                key={i}
                className="bg-surface border-2 border-ink rounded-lg p-lg h-full flex flex-col shadow-card-sm transition-all duration-normal hover:bg-surface-hover hover:-translate-y-0.5 hover:shadow-card"
              >
                <h3 className="text-lg m-0 mb-xs text-primary font-semibold leading-normal">
                  {p.title}
                </h3>

                <p className="m-0 mb-md text-xs text-tertiary font-medium leading-normal">
                  {p.year} · {p.tech}
                </p>

                <p className="m-0 mb-md text-secondary leading-normal text-sm">
                  {p.description}
                </p>

                {(() => {
                  const links = [
                    p.path && { label: "Open →", url: p.path, internal: true },
                    p.url && { label: "Visit →", url: p.url },
                    p.appStoreUrl && {
                      label: "App Store →",
                      url: p.appStoreUrl,
                    },
                    p.playStoreUrl && {
                      label: "Google Play →",
                      url: p.playStoreUrl,
                    },
                  ].filter(Boolean) as {
                    label: string;
                    url: string;
                    internal?: boolean;
                  }[];

                  if (links.length === 0) return null;

                  return (
                    <div className="mt-auto pt-md border-t border-line flex flex-wrap gap-x-md gap-y-xs">
                      {links.map((link) =>
                        link.internal ? (
                          <Link
                            key={link.url}
                            to={link.url}
                            className="text-sm text-blue-600 no-underline font-semibold hover:text-blue-700"
                          >
                            {link.label}
                          </Link>
                        ) : (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 no-underline font-semibold hover:text-blue-700"
                          >
                            {link.label}
                          </a>
                        ),
                      )}
                    </div>
                  );
                })()}
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};
