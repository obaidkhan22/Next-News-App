import { notFound } from "next/navigation";
import { DUMMY_NEWS } from "@/dummay-news";
import Link from "next/link";
import { getNewsItem } from "@/lib/news";
import Image from "next/image";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const image = DUMMY_NEWS.find((image) => image.slug === slug);

  return {
    title: image?.title,
    description: image?.content,
  };
}

const NewsDetails = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const news = await getNewsItem(slug);

  if (!news) {
    notFound();
  }
  return (
    <article className="news-article">
      <header>
        <Link href={`/news/${news.slug}/image`}>
          <Image
            style={{ width: "400px" }}
            width={220}
            height={300}
            src={`/images/news/${news.image}`}
            alt={news.title}
          />
        </Link>
        <h1>{news.title}</h1>
        <time dateTime={news.date}>{news.date}</time>
      </header>
      <p>{news.content}</p>
    </article>
  );
};

export default NewsDetails;
