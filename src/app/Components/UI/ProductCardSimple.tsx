import Image from "next/image";
import ButtonPrimary from "./ButtonPrimary";

function ProductCardSimple() {
  const temp = [1, 1, 1];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 py-3 md:py-6">
      {temp.map((_, i) => (
        <div key={i} className="overflow-hidden flex flex-col">
          <div className="relative w-full h-full aspect-square overflow-hidden">
            <Image
              src="/product1.png"
              alt="product image"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-center justify-center p-3 md:p-5 gap-3 md:gap-5">
            <h1 className="text-2xl md:text-3xl leading-6 md:leading-7 tracking-tighter text-text-primary">
              Your Product Name
            </h1>
            <div>
              <ButtonPrimary>Shop Now</ButtonPrimary>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductCardSimple;
