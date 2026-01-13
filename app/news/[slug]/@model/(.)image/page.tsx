import ModelWrapper from "@/components/ModelWrapper";
import { DUMMY_NEWS } from "@/dummay-news";
import { notFound } from "next/navigation";

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const newsItem = DUMMY_NEWS.find((news) => news.slug === slug);

  if (!newsItem) {
    notFound();
  }
  return (
    <ModelWrapper>
      <dialog className="model" open>
        <div className="fullscreen-image">
          <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
        </div>
      </dialog>
    </ModelWrapper>
  );
};

export default page;
