import React from "react";
import { Link } from "react-router-dom";

export const CardGrid = ({ children }: { children: React.ReactNode }) => (
  <div className="grid gap-md md:gap-lg grid-cols-1 md:grid-cols-3">
    {children}
  </div>
);

type CardProps = {
  /** Omit for an item with nowhere to link to - renders as a plain card. */
  href?: string;
  /** true for off-site links, which open in a new tab. */
  external?: boolean;
  title: string;
  /** The muted line under the title: date, tech stack, event, etc. */
  meta: string;
  description: string;
};

const CARD_CLASSES =
  "flex flex-col h-full p-lg border-2 border-ink rounded-lg bg-surface no-underline shadow-card-sm transition-all duration-normal hover:bg-surface-hover hover:-translate-y-0.5 hover:shadow-card active:translate-y-0 active:shadow-card-sm";

/** One card shape for writing, projects and talks, so rows line up. */
export const Card = ({
  href,
  external,
  title,
  meta,
  description,
}: CardProps) => {
  const body = (
    <>
      <h3 className="text-lg font-bold text-primary m-0 mb-xs leading-normal">
        {title}
      </h3>
      <p className="text-xs font-medium text-tertiary m-0 mb-md leading-normal">
        {meta}
      </p>
      <p className="text-sm text-secondary m-0 leading-normal line-clamp-4">
        {description}
      </p>
    </>
  );

  if (!href) {
    return <div className={CARD_CLASSES}>{body}</div>;
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={CARD_CLASSES}
      >
        {body}
      </a>
    );
  }

  return (
    <Link to={href} className={CARD_CLASSES}>
      {body}
    </Link>
  );
};
