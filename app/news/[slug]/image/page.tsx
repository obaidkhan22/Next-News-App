import { getNewsItem } from "@/lib/news";
import Image from "next/image";
import { notFound } from "next/navigation";

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const newsItem = await getNewsItem(slug);

  if (!newsItem) {
    notFound();
  }
  return (
    <div className="fullscreen-image">
      <Image
        style={{ width: "400px" }}
        width={220}
        height={300}
        src={`/images/news/${newsItem.image}`}
        alt={newsItem.title}
      />
    </div>
  );
};

export default page;
