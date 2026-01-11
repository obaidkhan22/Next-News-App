import { DUMMY_NEWS } from "@/dummay-news";
import { notFound } from "next/navigation";

const NewsDetails = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const news = DUMMY_NEWS.find((news) => news.slug === slug);
  if (!news) {
    notFound();
  }
  return (
    <article className="news-article">
      <header>
        <img src={`/images/news/${news.image}`} alt={news.title} />
        <h1>{news.title}</h1>
        <time dateTime={news.date}>{news.date}</time>
      </header>
      <p>{news.content}</p>
    </article>
  );
};

export default NewsDetails;
