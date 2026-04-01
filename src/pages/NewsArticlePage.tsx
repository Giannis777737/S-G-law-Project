import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useNewsArticles } from "@/hooks/useNewsArticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import JsonLd from "@/components/JsonLd";
import { Skeleton } from "@/components/ui/skeleton";

const NewsArticlePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: articles = [], isLoading } = useNewsArticles();
  const article = articles.find((a) => a.slug === slug);
  useDocumentTitle(article?.title);

  const jsonLdData = useMemo(() => {
    if (!article) return null;
    return [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
        "datePublished": article.isoDate,
        "description": article.excerpt,
        "author": { "@type": "Organization", "name": "Selekos Gouskou & Co Law Offices" },
        "publisher": { "@type": "Organization", "name": "Selekos Gouskou & Co Law Offices", "url": "https://www.selekos-gouskou.gr" },
        "mainEntityOfPage": `https://www.selekos-gouskou.gr/news/${article.slug}`
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.selekos-gouskou.gr/" },
          { "@type": "ListItem", "position": 2, "name": "News & Publications", "item": "https://www.selekos-gouskou.gr/#news" },
          { "@type": "ListItem", "position": 3, "name": article.title, "item": `https://www.selekos-gouskou.gr/news/${article.slug}` }
        ]
      }
    ];
  }, [article]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-28 sm:pt-36 md:pt-48">
          <section className="editorial-section">
            <div className="editorial-container">
              <Skeleton className="h-4 w-48 mb-12" />
              <Skeleton className="h-4 w-32 mb-6" />
              <Skeleton className="h-12 w-3/4 mb-12" />
              <div className="max-w-3xl flex flex-col gap-6">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  if (!article) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      {jsonLdData && jsonLdData.map((d, i) => <JsonLd key={i} data={d} />)}
      <Navbar />
      <main className="pt-28 sm:pt-36 md:pt-48">
        <section className="editorial-section">
          <div className="editorial-container">
            <Link to="/#news" className="editorial-link mb-12 inline-flex">
              <span>←</span> Back to News & Publications
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <time className="font-body text-xs text-muted-foreground" dateTime={article.isoDate}>
                {article.date}
              </time>
              <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
                {article.category}
              </span>
            </div>

            <h1 className="editorial-heading mb-12">{article.title}</h1>

            <div className="max-w-3xl flex flex-col gap-6">
              {article.content.map((paragraph, i) => (
                <p key={i} className="editorial-body">{paragraph}</p>
              ))}
            </div>

            <div className="mt-16">
              <Link to="/" className="editorial-link">
                <span>←</span> Back to home page
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NewsArticlePage;
