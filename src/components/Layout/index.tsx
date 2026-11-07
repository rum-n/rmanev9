import React from "react";

type LayoutProps = {
  children: React.ReactNode;
};

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="relative mx-auto w-full px-md md:px-xl">{children}</div>
  );
};
