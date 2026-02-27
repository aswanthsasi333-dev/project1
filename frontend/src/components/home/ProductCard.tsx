import type { Product } from "../../data/products.ts";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain"
      />

      <h3 className="mt-3 font-semibold">{product.title}</h3>

      <p className="text-blue-600 font-bold mt-1">
        ₹{product.price}
      </p>

      <button className="mt-3 w-full bg-yellow-400 py-2 rounded-md font-semibold hover:bg-yellow-500">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;