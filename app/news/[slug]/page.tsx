import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allNewsArticles } from "@/lib/data/news/articles";
import ArticleDetail from "@/components/News/ArticleDetail";

interface ArticlePageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return allNewsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const article = allNewsArticles.find((a) => a.slug === params.slug);

  if (!article) {
    return {
      title: "Articolul nu a fost găsit",
    };
  }

  return {
    title: `${article.title} - Liceul Teoretic Anghel Saligny`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = allNewsArticles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <main>
      <ArticleDetail article={article} />
    </main>
  );
}