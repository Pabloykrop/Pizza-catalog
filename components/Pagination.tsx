import Link from "next/link";

type Props = {
  currentPage: number;
  totalPages: number;
};

function getPages(current: number, total: number): number[] {
  const delta = 2;

  const start = Math.max(1, current - delta);
  const end = Math.min(total, current + delta);

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export default function Pagination({ currentPage, totalPages }: Props) {
  const pages = getPages(currentPage, totalPages);

  return (
    <div className="flex gap-2 justify-center">
      <Link
        href={`?page=${Math.max(currentPage - 1, 1)}`}
        className="px-3 py-1 border rounded"
      >
        Назад
      </Link>

      {pages.map((p) => (
        <Link key={p} href={`?page=${p}`}>
          <div
            className={`px-3 py-1 border rounded ${
              p === currentPage ? "bg-black text-white" : ""
            }`}
          >
            {p}
          </div>
        </Link>
      ))}

      <Link
        href={`?page=${Math.min(currentPage + 1, totalPages)}`}
        className="px-3 py-1 border rounded"
      >
        Вперёд
      </Link>
    </div>
  );
}