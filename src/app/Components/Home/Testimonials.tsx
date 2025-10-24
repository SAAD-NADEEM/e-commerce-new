import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import CateHeading from "../UI/CateHeading";
import ReviewStars from "../UI/ReviewStars";

function FeedbackCard() {
  return (
    <div className="border-2 border-main-primary">
      <div className="p-6 space-y-5">
        <ReviewStars />
        <p className="text-sm text-text-secondary text-justify">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nemo
          pariatur recusandae eaque at culpa quam omnis, molestias quos. Alias
          dignissimos minima maiores ad recusandae soluta assumenda totam optio
          provident omnis.
        </p>
      </div>
      <footer className="p-6 pt-2 border-t-2 border-main-primary">
        <h3 className="text-xl text-text-primary">Customer Name</h3>
        <p className="text-main-primary text-xs">Satisfied Customer</p>
      </footer>
    </div>
  );
}

function Testimonials() {
  const temp = [1, 1, 1, 1, 1, 1];

  return (
    <div>
      <CateHeading>Customer Feedback</CateHeading>
      <div className="flex overflow-hidden">
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full py-3 md:py-6 md:px-0 pl-2"
        >
          <CarouselContent>
            {temp?.map((_, i) => (
              <CarouselItem
                key={i}
                className="basis-[70%] sm:basis-[45%] md:basis-[40%] lg:basis-[30%] xl:basis-[25%]"
              >
                <FeedbackCard />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="bg-main-secondary border-none text-main-background" />
          <CarouselNext className="bg-main-secondary border-none text-main-background" />
        </Carousel>
      </div>
    </div>
  );
}

export default Testimonials;
