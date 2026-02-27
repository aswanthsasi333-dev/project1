import { categories } from "../../data/categories";

const CategorySection = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white shadow hover:shadow-lg rounded-lg overflow-hidden cursor-pointer"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="h-40 w-full object-cover"
            />
            <div className="p-3 text-center font-semibold">
              {cat.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;