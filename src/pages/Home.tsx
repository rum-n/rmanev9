import AsciiLineAnimation from "../components/AsciiLineAnimation";
import { Layout } from "../components/Layout";
import { SiteHeader } from "../components/SiteHeader";
import { Section } from "../components/Section";
import { Card, CardGrid } from "../components/Card";
import { NowPlaying } from "../components/NowPlaying";
import { blogPosts } from "../data/blogPosts";
import { projects } from "../data/projects";
import { talks } from "../data/talks";

const ASCII_LINE_COUNT = 28;

const socialLinks = [
  { name: "GitHub", url: "https://github.com/rum-n" },
  { name: "X (Twitter)", url: "https://x.com/room_n" },
  { name: "Medium", url: "https://room-n.medium.com/" },
  { name: "Bluesky", url: "https://bsky.app/profile/room-n.bsky.social" },
];

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export const Home = () => {
  const latestPosts = blogPosts.slice(0, 3);
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 3);
  const latestTalks = [...talks]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <Layout showHeader={false}>
      <h1
        className="text-md md:text-7xl font-bold m-0 mb-xl font-sans tracking-tighter font-inter"
        style={{ lineHeight: "0.7" }}
      >
        <span
          className="text-primary md:text-[160px] uppercase"
          style={{ fontFamily: '"Bebas Neue", sans-serif' }}
        >
          Embrace
        </span>
        <br />
        <span
          className="text-primary italic md:text-[100px]"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          the struggle
        </span>
      </h1>

      <div className="gap-[0.5rem] hidden md:flex">
        {Array.from({ length: ASCII_LINE_COUNT }, (_, i) => (
          <AsciiLineAnimation key={i} />
        ))}
      </div>

      <SiteHeader floating />

      <img
        src="/assets/comp.png"
        alt="Illustration"
        className="absolute hidden md:block flex-shrink-0 md:w-16 sm:w-12"
        style={{ width: "450px", right: "200px", top: "100px" }}
      />

      <div className="w-full max-w-full overflow-x-hidden">
        <div className="w-full md:w-1/2 mt-lg md:mt-xl">
          <p className="text-md leading-normal text-secondary mb-md">
            Since you're already here - nice to meet you! I'm Rumen, I'm a
            software engineer and this is my personal website. I think everyone
            should have one, even if you don't think you have anything to
            showcase. Consider it an act of rebelion. It's how we counter the
            monopoly on our attention.
          </p>
          <p className="text-md leading-normal text-secondary mb-lg">
            You're welcome to stay and look around. If you see something you
            like, feel free to reach out.
          </p>

          <div className="flex flex-wrap items-center gap-x-lg gap-y-sm">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline text-sm font-medium text-secondary transition-colors duration-normal hover:text-primary hover:underline"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <Section title="Writing" count={blogPosts.length} viewAllHref="/writing">
          <CardGrid>
            {latestPosts.map((post) => (
              <Card
                key={post.id}
                href={`/writing/${post.slug}`}
                title={post.title}
                meta={formatDate(post.date)}
                description={post.excerpt}
              />
            ))}
          </CardGrid>
        </Section>

        <Section
          title="Projects"
          count={projects.length}
          viewAllHref="/projects"
        >
          <CardGrid>
            {featuredProjects.map((project) => (
              <Card
                key={project.title}
                href={project.path ?? project.url}
                external={!project.path}
                title={project.title}
                meta={`${project.year} · ${project.tech}`}
                description={project.description}
              />
            ))}
          </CardGrid>
        </Section>

        {latestTalks.length > 0 && (
          <Section title="Speaking" count={talks.length} viewAllHref="/speaking">
            <CardGrid>
              {latestTalks.map((talk) => (
                <Card
                  key={talk.title + talk.date}
                  href="/speaking"
                  title={talk.title}
                  meta={`${talk.event} · ${formatDate(talk.date)}`}
                  description={talk.description}
                />
              ))}
            </CardGrid>
          </Section>
        )}

        <div className="w-full mt-xl md:mt-2xl">
          <NowPlaying />
        </div>
      </div>

      <div className="w-full relative mt-2xl md:mt-3xl">
        <div
          className="absolute inset-0 h-32 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(187, 220, 229, 1), rgba(187, 220, 229, 0))",
          }}
        />
        <img
          src="/assets/forest.webp"
          alt="Forest"
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="w-full overflow-hidden py-md z-10">
        <div className="animate-scroll whitespace-nowrap font-bold text-lg">
          <span className="inline-block text-sm">
            Go outside • Build something cool • Make mistakes • Learn a new
            skill • Help others • Go outside • Build something cool • Make
            mistakes • Learn a new skill • Help others •
          </span>
        </div>
      </div>
    </Layout>
  );
};
