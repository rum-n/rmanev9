import React from "react";
import { SiteHeader } from "../SiteHeader";

type LayoutProps = {
  children: React.ReactNode;
  /**
   * false when the page renders its own header - the homepage does, so that its
   * hero title can sit at the very top of the screen.
   */
  showHeader?: boolean;
};

export const Layout = ({ children, showHeader = true }: LayoutProps) => {
  return (
    <div className="relative mx-auto w-full px-md md:px-xl">
      {showHeader && <SiteHeader />}
      {children}
    </div>
  );
};
