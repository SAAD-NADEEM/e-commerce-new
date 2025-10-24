import Image from "next/image";
import ButtonPrimary from "../UI/ButtonPrimary";

function AboutUsBanner() {
  return (
    <div className="h-full full-bleed bg-main-foreground overflow-hidden">
      <div className="max-w-[1440px] px-3 md:px-4 py-5 lg:py-12 mx-auto flex flex-col gap-3 md:gap-0 md:flex-row justify-between items-center h-full">
        {/* left side with image */}
        <div className="w-full md:w-[48%] max-h-[400px] relative aspect-square">
          <Image
            src="/aboutus.png"
            alt="about us image"
            fill
            className="object-cover"
          />
        </div>
        {/* right side with headings and text */}
        <div className="w-full md:w-[48%] space-y-3 md:space-y-6">
          <h1 className="md:text-4xl text-2xl tracking-tighter text-text-primary font-semibold">
            About Us
          </h1>
          <p className="text-text-secondary text-sm md:text-1">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. At, velit
            facere dignissimos dolorum, commodi eos inventore ipsam esse ut
            perspiciatis quam, repudiandae id error nostrum exercitationem
            itaque saepe nisi reprehenderit!
          </p>

          <p className="text-text-secondary text-sm md:text-1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
            voluptas dolore ratione accusantium recusandae nulla? Doloremque
            tempore corporis provident assumenda adipisci reiciendis vitae ex
            commodi consectetur! Eveniet cumque magnam vel Lorem ipsum, dolor
            sit amet consectetur adipisicing elit. Labore quibusdam deleniti
            repudiandae eum voluptatibus nobis beatae omnis perspiciatis
            adipisci quos. Nobis animi totam blanditiis sequi voluptas debitis
            mollitia perspiciatis vitae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea architecto culpa enim  consequatur doloremque.
          </p>

          <div className="pt-2">
            <ButtonPrimary>Read More</ButtonPrimary>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUsBanner;
