import ButtonPrimary from "../UI/ButtonPrimary";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

function IconsBorder({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-2 rounded-full border-1 border-main-background">
      {children}
    </div>
  );
}

function Banner() {
  return (
    <div className="bg-main-foreground relative h-[340px] md:h-[400px] w-full flex flex-col justify-between mb-10 md:mb-20">
      <div className="max-w-[1440px] mx-auto p-3 md:p4 w-full space-y-2">
        <h1 className="font-medium text-3xl md:text-5xl text-text-primary">
          Glow
        </h1>

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-main-primary -translate-x-full"></div>

          <h1 className="font-medium text-3xl md:text-5xl text-main-background bg-main-primary w-8/12 p-1 relative z-10">
            Starts Here.
          </h1>
        </div>

        <p className="text-sm text-text-secondary w-full max-w-[400px] py-3">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab
          consectetur odio excepturi architecto eos reprehenderit nesciunt earum
          delectus vero eum, aliquam voluptatum fuga ex similique aliquid odit
          quia porro placeat?
        </p>
        <ButtonPrimary>Shop Now</ButtonPrimary>
      </div>
      <nav className="bg-main-primary h-14">
        <div className="max-w-[1440px] mx-auto flex justify-end gap-3 items-center h-full">
          <h3 className="text-main-background tracking-tighter">Follow Us</h3>
          <div className="flex gap-4">
            <IconsBorder>
              <FaFacebook className="text-main-background size-6" />
            </IconsBorder>
            <IconsBorder>
              <FaInstagram className="text-main-background size-6"/>
            </IconsBorder>
            <IconsBorder>
              <FaYoutube className="text-main-background size-6"/>
            </IconsBorder>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Banner;
