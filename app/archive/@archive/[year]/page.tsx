import NewsList from "@/components/NewsList";
import { DUMMY_NEWS } from "@/dummay-news";
import { getNewsForYear } from "@/lib/news";
import { notFound } from "next/navigation";

const FilteredNews = async ({
  params,
}: {
  params: Promise<{ year: string }>;
}) => {
  const { year } = await params;
  const filteredNews = getNewsForYear(Number(year));
  if (!filteredNews) {
    notFound();
  }
  return <NewsList news={filteredNews} />;
};

export default FilteredNews;
