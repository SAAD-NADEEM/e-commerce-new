import { best_sellers } from "@/app/Utils/fetch_products";
import ProductCard from "./ProductCard";
import { Best_sellers_type } from "@/app/Utils/interfaces";
import ProductsGridSkeleton from "./Skeletons/ProductsGridSkeleton";

async function ProductsGrid() {
  try {
    const data: Best_sellers_type[] = await best_sellers();

    if (!data || data.length === 0) {
      return <ProductsGridSkeleton />;
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 py-3 md:py-6">
        {data.map((d, i) => (
          <ProductCard key={i} data={d} />
        ))}
      </div>
    );
  } catch (error) {
    return <ProductsGridSkeleton />;
  }
}

export default ProductsGrid;
