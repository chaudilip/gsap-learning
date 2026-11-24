import Link from "next/link";

export default function Timeline() {
  const pageLink = {
    lesson24: "/lessons/timeline/lesson24",
    lesson25: "/lessons/timeline/lesson25",
    lesson26: "/lessons/timeline/lesson26",
    lesson27: "/lessons/timeline/lesson27",
    lesson28: "/lessons/timeline/lesson28",
    lesson29: "/lessons/timeline/lesson29",
    lesson30: "/lessons/timeline/lesson30",
  };
  return (
    <div className="flex h-screen w-full items-center justify-center flex-wrap">
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {Object.keys(pageLink).map((lesson) => (
          <Link
            key={lesson}
            href={pageLink[lesson as keyof typeof pageLink]}
            className="bg-amber-200 h-24 w-24 flex items-center justify-center rounded-md text-amber-900"
          >
            {lesson}
          </Link>
        ))}
      </div>
    </div>
  );
}
