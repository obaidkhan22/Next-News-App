import { getAvailableNewsYears } from "@/lib/news";
import Link from "next/link";

export const metadata = {
  title: "News Archive",
  description: "Read news from different periods.",
};
const ArchiveNewsPage = async () => {
  const links = await getAvailableNewsYears();
  return (
    <header id="archive-header">
      <nav>
        <ul>
          {links.map((link) => (
            <li key={link}>
              <Link href={`/archive/${link}`}>{link}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default ArchiveNewsPage;
