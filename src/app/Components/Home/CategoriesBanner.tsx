import Link from "next/link";
import CateHeading from "../UI/CateHeading";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Data {
  name: string,
  img: string
}

function CategoryCard({data}:{data: Data}) {
  return (
    <div className="cursor-pointer relative border-1 border-main-primary hover:bg-main-primary duration-100 p-3 mt-[105px] w-full md:w-full md:max-w-[275px] h-[210px] flex items-end justify-center">
      {/* image circle */}

      {/* Text container */}
      {/* <div className="border-1 border-main-primary h-1/2 w-full p-3 flex justify-center items-end relative z-0"> */}
      <div className="absolute bottom-1/2 border-4 border-main-background rounded-full">
        <Image
          src={data.img}
          alt="Moisturizers image"
          height={210}
          width={210}
        />
      </div>
      <Link
        href={"/"}
        className="text-text-primary text-xl md:text-2xl tracking-tighter"
      >
        {data.name}
      </Link>
    </div>
  );
}

function CategoriesBanner() {

    const temp = [
      {name: "Moisturizers", img: "/Moisturizers.png"},
      {name: "Cleansers", img: "/Ellipse4.png"},
      {name: "Toners", img: "/Ellipse3.png"},
      {name: "Serums", img: "/Ellipse5.png"},
      {name: "Sunscreen", img: "/Ellipse7.png"},
    ]
  return (
    <div>
      <CateHeading>Categories</CateHeading>
      <div className="flex">
            <Carousel
      opts={{
        align: "start",
      }}
      className="w-full py-3 md:py-6 md:px-0 pl-2"
    >
      <CarouselContent>
        {temp?.map((t, i) => (
          <CarouselItem key={i} className="basis-[70%] sm:basis-[45%] md:basis-[40%] lg:basis-[30%] xl:basis-[20%]">
            <CategoryCard data={t} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="bg-main-secondary border-none text-main-background md:hidden"/>
      <CarouselNext className="bg-main-secondary border-none text-main-background md:hidden"/>
    </Carousel>
      </div>
    </div>
  );
}

export default CategoriesBanner;
