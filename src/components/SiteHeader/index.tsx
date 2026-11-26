import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Writing", href: "/writing" },
  { label: "Projects", href: "/projects" },
  { label: "Speaking", href: "/speaking" },
  { label: "System Design", href: "/system-design" },
];

type SiteHeaderProps = {
  /**
   * Floating variant, for the homepage: on large screens it sits in the top
   * right corner without taking vertical space, so the hero title stays at the
   * very top of the screen. Below that it falls back to normal flow, and is
   * rendered after the hero. The wordmark is dropped - you're already home.
   */
  floating?: boolean;
};

export const SiteHeader = ({ floating = false }: SiteHeaderProps) => {
  const { pathname } = useLocation();

  const wrapperClasses = floating
    ? "w-full flex items-baseline justify-start gap-md my-lg lg:absolute lg:top-lg lg:right-xl lg:w-auto lg:my-0 lg:gap-lg lg:justify-end lg:z-sticky"
    : "w-full flex flex-wrap items-baseline justify-between gap-x-lg gap-y-sm py-lg mb-lg";

  return (
    <header className={wrapperClasses}>
      {!floating && (
        <Link
          to="/"
          className="text-sm font-bold uppercase tracking-wider text-primary no-underline transition-colors duration-normal hover:text-blue-600"
        >
          Rumen Manev
        </Link>
      )}

      <nav className="flex items-baseline gap-md lg:gap-lg">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              to={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`text-sm font-medium no-underline transition-colors duration-normal ${
                isActive
                  ? "text-primary underline underline-offset-4"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
};
