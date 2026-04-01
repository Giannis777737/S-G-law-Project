import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { practiceAreas } from "@/data/practiceAreas";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import JsonLd from "@/components/JsonLd";

const PracticeAreaPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const area = practiceAreas.find((a) => a.slug === slug);
  useDocumentTitle(area?.title);

  const jsonLdData = useMemo(() => {
    if (!area) return null;
    return [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": area.title,
        "description": area.content[0],
        "provider": {
          "@type": "LegalService",
          "name": "Selekos Gouskou & Co Law Offices",
          "url": "https://www.selekos-gouskou.gr"
        },
        "url": `https://www.selekos-gouskou.gr/${area.slug}`
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.selekos-gouskou.gr/" },
          { "@type": "ListItem", "position": 2, "name": "Areas of Expertise", "item": "https://www.selekos-gouskou.gr/#areas-of-expertise" },
          { "@type": "ListItem", "position": 3, "name": area.title, "item": `https://www.selekos-gouskou.gr/${area.slug}` }
        ]
      }
    ];
  }, [area]);

  if (!area) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      {jsonLdData && jsonLdData.map((d, i) => <JsonLd key={i} data={d} />)}
      <Navbar />
      <main className="pt-28 sm:pt-36 md:pt-48">
        <section className="editorial-section">
          <div className="editorial-container">
            <Link
              to="/#areas-of-expertise"
              className="editorial-link mb-12 inline-flex"
            >
              <span>←</span> Back to Areas of Expertise
            </Link>

            <p className="editorial-label">Areas of Expertise</p>

            <h1 className="editorial-heading mb-12">{area.title}</h1>

            <div className="max-w-3xl flex flex-col gap-6">
              {area.content.map((paragraph, i) => (
                <p key={i} className="editorial-body">
                  {paragraph}
                </p>
              ))}

              {area.listItems && (
                <ul className="list-disc list-inside flex flex-col gap-2 ml-4">
                  {area.listItems.map((item, i) => (
                    <li
                      key={i}
                      className="font-body text-base text-muted-foreground leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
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

export default PracticeAreaPage;
