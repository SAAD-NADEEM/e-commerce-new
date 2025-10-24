import { Skeleton } from "@/components/ui/skeleton";
import { HeartIcon } from "lucide-react";

function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden flex flex-col border-1 md:border-2 border-main-primary">
      <header className="flex items-center justify-between pl-3 pr-1 py-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-8 w-8 rounded-full">
          <HeartIcon className="h-4 w-4 text-gray-300" />
        </Skeleton>
      </header>
      
      <div className="relative w-full h-full aspect-square overflow-hidden">
        <Skeleton className="w-full h-full" />
      </div>
      
      <footer className="p-3 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
        <Skeleton className="h-10 w-2/4" />
      </footer>
    </div>
  );
}



function ProductsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 py-3 md:py-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default ProductsGridSkeleton;