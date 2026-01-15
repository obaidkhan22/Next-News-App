import NewsList from "@/components/NewsList";
import { getAllNews } from "@/lib/news";
const NewsPage = async () => {
  const news = getAllNews();
  return (
    <main>
      <h1>News Page</h1>
      <NewsList news={news} />
    </main>
  );
};

export default NewsPage;
