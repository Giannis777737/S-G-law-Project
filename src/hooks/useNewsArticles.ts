import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface NewsArticle {
  slug: string;
  date: string;
  isoDate: string;
  category: string;
  title: string;
  excerpt: string;
  content: string[];
}

export const useNewsArticles = () => {
  return useQuery({
    queryKey: ["news-articles"],
    queryFn: async (): Promise<NewsArticle[]> => {
      const { data, error } = await supabase
        .from("news_articles")
        .select("slug, date, iso_date, category, title, excerpt, content")
        .order("iso_date", { ascending: false });

      if (error) throw error;

      return (data ?? []).map((row) => ({
        slug: row.slug,
        date: row.date,
        isoDate: row.iso_date,
        category: row.category,
        title: row.title,
        excerpt: row.excerpt,
        content: row.content,
      }));
    },
    staleTime: 5 * 60 * 1000,
  });
};
