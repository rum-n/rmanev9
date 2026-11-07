import { Layout } from "../components/Layout";
import { projects } from "../data/projects";
import { useState, useMemo } from "react";

type Filter = "all" | "personal" | "client";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "personal", label: "Personal" },
  { value: "client", label: "Client" },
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
      <div className="w-full max-w-5xl overflow-x-hidden pt-xl pb-3xl md:pt-2xl">
        <a
          href="/"
          className="inline-flex items-center text-primary hover:text-blue-600 transition-colors duration-normal mb-xl text-sm font-medium"
        >
          ← Back to home
        </a>

        <section>
          <h1 className="text-primary text-2xl m-0 mb-lg">Projects</h1>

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
                className="bg-surface border border-line rounded-md p-lg h-full flex flex-col shadow-sm transition-all duration-normal hover:border-blue-600 hover:-translate-y-0.5 hover:shadow-md"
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

                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-md border-t border-line text-sm text-blue-600 no-underline font-semibold hover:text-blue-700"
                  >
                    Visit →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};
