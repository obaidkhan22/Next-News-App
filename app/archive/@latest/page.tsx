import NewsList from "@/components/NewsList";
import { getLatestNews } from "@/lib/news";

export const metadata = {
  title: "Latest News",
  description: "explore latest news around the world.",
};
const LatestNewsPage = async () => {
  const latestNews = await getLatestNews();
  return (
    <>
      <h2>Latest News</h2>
      <NewsList news={latestNews} />
    </>
  );
};

export default LatestNewsPage;
