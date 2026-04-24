type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <div className="border rounded-xl p-4 hover:shadow-lg transition">
      <img
        src={`/${product.image}`}
        className="h-40 w-full object-cover rounded-lg"
      />
      <h2 className="mt-2 font-bold">{product.name}</h2>
      <p className="text-gray-500">{product.price} ₽</p>
    </div>
  );
}