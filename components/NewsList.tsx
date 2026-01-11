import { DUMMY_NEWSType } from "@/dummay-news";
import Link from "next/link";

const NewsList = ({ news }: { news: DUMMY_NEWSType[] }) => {
  return (
    <ul className="news-list">
      {news.map((news) => (
        <li key={news.id}>
          <Link href={`/news/${news.slug}`}>
            {<img src={`/images/news/${news.image}`} alt={news.title} />}
            <span>{news.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NewsList;
