"use client";
import NewsList from "@/components/NewsList";
import { DUMMY_NEWSType } from "@/dummay-news";
import { useEffect, useState } from "react";
const NewsPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [news, setNews] = useState<null | DUMMY_NEWSType[]>(null);

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      const response = await fetch("http://localhost:8080/news");

      if (!response.ok) {
        setError("Failed fetching news.");
        setLoading(false);
      }

      const news = await response.json();
      setNews(news);
      setLoading(false);
    }
    fetchNews();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  let newsContent;
  if (news) {
    newsContent = <NewsList news={news} />;
  }
  return (
    <main>
      <h1>News Page</h1>
      {newsContent}
    </main>
  );
};

export default NewsPage;
