import { getProducts } from "@/lib/products";
import ProductList from "@/components/ProductList";
import Pagination from "@/components/Pagination";

export default async function Page({ searchParams }: any) {
  const params = await searchParams;

  const page = Math.max(Number(params?.page) || 1, 1);

  const { data, totalPages } = await getProducts(page, 6);

  return (
    <div className="p-6 space-y-6">
      <ProductList products={data} />
      <Pagination currentPage={page} totalPages={totalPages} />
    </div>
  );
}