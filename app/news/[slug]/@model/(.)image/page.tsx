import ModelWrapper from "@/components/ModelWrapper";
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
    <ModelWrapper>
      <dialog className="model" open>
        <div className="fullscreen-image">
          <Image
            style={{ width: "800px" }}
            width={520}
            height={700}
            src={`/images/news/${newsItem.image}`}
            alt={newsItem.title}
          />
        </div>
      </dialog>
    </ModelWrapper>
  );
};

export default page;
