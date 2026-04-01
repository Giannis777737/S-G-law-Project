import { Link } from "react-router-dom";
import { useNewsArticles } from "@/hooks/useNewsArticles";
import AnimatedSection, { AnimatedItem } from "@/components/AnimatedSection";
import { Skeleton } from "@/components/ui/skeleton";

const NewsSection = () => {
  const { data: newsArticles = [], isLoading } = useNewsArticles();

  return (
    <section id="news" className="editorial-section" aria-labelledby="news-heading">
      <div className="editorial-container">
        <AnimatedSection className="mb-16">
          <AnimatedItem>
            <p className="editorial-label" aria-hidden="true">News & Publications</p>
          </AnimatedItem>
          <AnimatedItem>
            <h2 id="news-heading" className="editorial-heading-sm">Latest Updates</h2>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="border-b border-border md:odd:border-r py-6 sm:py-8 md:py-10 md:odd:pr-12 md:even:pl-12">
                  <Skeleton className="h-4 w-32 mb-4" />
                  <Skeleton className="h-8 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0" role="list">
              {newsArticles.map((item, index) => (
                <AnimatedItem key={item.slug}>
                  <article
                    className="border-b border-border md:odd:border-r py-6 sm:py-8 md:py-10 md:odd:pr-12 md:even:pl-12"
                    role="listitem"
                  >
                    <Link
                      to={`/news/${item.slug}`}
                      className="group block"
                      aria-label={`${item.title} — ${item.date}`}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <time className="font-body text-xs text-muted-foreground" dateTime={item.isoDate}>
                          {item.date}
                        </time>
                        <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="font-heading text-2xl text-foreground mb-3 group-hover:opacity-60 transition-opacity duration-300">
                        {item.title}
                      </h3>

                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {item.excerpt}
                      </p>
                    </Link>
                  </article>
                </AnimatedItem>
              ))}
            </div>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default NewsSection;
