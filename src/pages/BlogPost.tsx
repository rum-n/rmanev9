import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Layout } from "../components/Layout";
import { blogPosts } from "../data/blogPosts";

export const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const post = blogPosts.find((post) => post.slug === slug);

  if (!post) {
    return (
      <Layout>
        <div className="w-full flex justify-center">
          <div className="w-full max-w-3xl overflow-x-hidden pt-xl pb-3xl md:pt-2xl">
            <section>
              <button
                onClick={() => navigate("/writing")}
                className="bg-surface border border-line text-secondary cursor-pointer text-base px-md py-sm rounded-lg inline-flex items-center gap-xs transition-all duration-normal backdrop-blur-sm mb-xl hover:bg-surface-hover hover:text-primary hover:-translate-x-0.5 hover:shadow-md"
              >
                ← Back to Writing
              </button>
              <h1>Post not found</h1>
            </section>
          </div>
        </div>
      </Layout>
    );
  }

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < blogPosts.length - 1;
  const previousPost = hasPrevious ? blogPosts[currentIndex - 1] : null;
  const nextPost = hasNext ? blogPosts[currentIndex + 1] : null;

  const handleBack = () => {
    navigate("/writing", {
      state: location.state || {},
    });
  };

  const handleNavigate = (postSlug: string) => {
    navigate(`/writing/${postSlug}`, {
      state: location.state || {},
    });
  };

  return (
    <Layout>
      <div className="w-full flex justify-center">
        <div className="w-full max-w-3xl overflow-x-hidden pt-xl pb-3xl md:pt-2xl">
          <section>
            <button
              onClick={handleBack}
              className="bg-surface border border-line text-secondary cursor-pointer text-base px-md py-sm rounded-lg inline-flex items-center gap-xs transition-all duration-normal backdrop-blur-sm mb-xl hover:bg-surface-hover hover:text-primary hover:-translate-x-0.5 hover:shadow-md"
            >
              ← Back to Writing
            </button>

            <article className="bg-surface border border-line rounded-lg p-lg md:p-2xl shadow-sm">
              <header className="mb-2xl pb-lg border-b border-line">
                <h1 className="text-primary text-2xl md:text-3xl font-bold leading-tight m-0 mb-md tracking-tight break-words max-w-full">
                  {post.title}
                </h1>
                <div className="flex items-center gap-md">
                  <span className="text-sm text-tertiary font-medium">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <div className="flex flex-wrap gap-xs">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-surface-hover text-secondary px-sm py-xs rounded-sm text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </header>

              <div
                className="prose"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </article>

            <div className="flex justify-between items-center mt-xl gap-lg flex-wrap">
              {previousPost ? (
                <button
                  onClick={() => handleNavigate(previousPost.slug)}
                  className="bg-surface border border-line text-secondary cursor-pointer text-sm px-md py-sm rounded-lg inline-flex items-center gap-xs transition-all duration-normal backdrop-blur-sm flex-1 min-w-0 text-left hover:bg-surface-hover hover:text-primary hover:-translate-y-0.5 hover:shadow-md"
                >
                  ← <span className="truncate">{previousPost.title}</span>
                </button>
              ) : (
                <div className="flex-1" />
              )}

              {nextPost && (
                <button
                  onClick={() => handleNavigate(nextPost.slug)}
                  className="bg-surface border border-line text-secondary cursor-pointer text-sm px-md py-sm rounded-lg inline-flex items-center gap-xs transition-all duration-normal backdrop-blur-sm flex-1 min-w-0 text-left hover:bg-surface-hover hover:text-primary hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="truncate">{nextPost.title}</span> →
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};
