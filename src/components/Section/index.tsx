import React from "react";
import { Link } from "react-router-dom";

type SectionProps = {
  title: string;
  /** Total number of items available, shown as a muted hint next to the title. */
  count?: number;
  /** Where the full list lives. Renders a "View all" link in the header row. */
  viewAllHref?: string;
  children: React.ReactNode;
};

/**
 * One heading treatment for every block on the site: title (+ count) on the
 * left, "View all" on the right, a rule underneath, consistent top spacing.
 */
export const Section = ({
  title,
  count,
  viewAllHref,
  children,
}: SectionProps) => (
  <section className="w-full md:w-3/4 mt-2xl md:mt-3xl">
    <div className="flex items-baseline justify-between gap-md border-b border-line pb-sm mb-lg">
      <div className="flex items-baseline gap-sm">
        <h2
          className="text-2xl md:text-3xl font-bold text-primary m-0 leading-none"
          style={{ fontFamily: '"Bebas Neue", sans-serif' }}
        >
          {title}
        </h2>
        {count !== undefined && (
          <span className="text-sm font-medium text-tertiary">{count}</span>
        )}
      </div>

      {viewAllHref && (
        <Link
          to={viewAllHref}
          className="shrink-0 text-sm font-semibold text-blue-600 no-underline whitespace-nowrap transition-colors duration-normal hover:text-blue-700"
        >
          View all →
        </Link>
      )}
    </div>

    {children}
  </section>
);
