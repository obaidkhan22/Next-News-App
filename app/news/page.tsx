import NewsList from "@/components/NewsList";
import { DUMMY_NEWS } from "@/dummay-news";

const NewsPage = () => {
  return (
    <main>
      <h1>News Page</h1>
      <NewsList news={DUMMY_NEWS} />
    </main>
  );
};

export default NewsPage;
