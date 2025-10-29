import { Toggle } from "@/components/ui/toggle";
import ReviewStars from "./ReviewStars";
import { HeartIcon } from "lucide-react";
import Image from "next/image";
import ButtonSecondary from "./ButtonSecondary";
import { Best_sellers_type } from "@/app/Utils/interfaces";
import Link from "next/link";

function ProductCard({ data }: { data: Best_sellers_type }) {
  return (
    <div className="overflow-hidden flex flex-col border-1 md:border-2 border-main-primary">
      <header className="flex items-center justify-between pl-3 pr-1">
        <ReviewStars />
        <Toggle
          aria-label="toggle favourite"
          className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-main-primary"
        >
          <HeartIcon className="text-main-primary" />
        </Toggle>
      </header>
      <div className="relative w-full h-full aspect-square overflow-hidden border-main-primary border-y-2">
        <Image
          src={data.image}
          alt="product image"
          fill
          className="object-contain"
          // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <footer className="p-3 space-y-3">
        <Link href={`/${data._id}`}>
          <h1 className="text-2xl md:text-3xl leading-6 md:leading-7 line-clamp-1 tracking-tighter text-text-primary">
            {data.name}
          </h1>
        </Link>
        <p className="text-sm text-text-secondary line-clamp-2">
          {data.details}
        </p>
        <div className="w-2/4">
          <ButtonSecondary>Add to Card</ButtonSecondary>
        </div>
      </footer>
    </div>
  );
}

export default ProductCard;
