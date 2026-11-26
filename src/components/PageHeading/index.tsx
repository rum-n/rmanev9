import React from "react";

type PageHeadingProps = {
  title: string;
  /** Optional standfirst paragraph under the title. */
  children?: React.ReactNode;
};

/** The page title treatment, matching the Section headings on the homepage. */
export const PageHeading = ({ title, children }: PageHeadingProps) => (
  <div className="mb-xl border-b border-line pb-md">
    <h1
      className="text-4xl md:text-5xl font-bold text-primary m-0 leading-none"
      style={{ fontFamily: '"Bebas Neue", sans-serif' }}
    >
      {title}
    </h1>
    {children && (
      <p className="mt-md mb-0 max-w-2xl text-sm text-secondary leading-normal">
        {children}
      </p>
    )}
  </div>
);
