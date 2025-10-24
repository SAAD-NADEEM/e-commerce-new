import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  MenuIcon,
  SearchIcon,
  ShoppingCartIcon,
  User2Icon,
} from "lucide-react";
import Link from "next/link";
import BrandLogo from "../UI/BrandLogo";

function LilstOfLinks() {
  const linksArray = ["Home", "About Us", "Shop", "Collection", "Contact Us"];

  return (
    <>
      {linksArray.map((l, i) => (
        <li key={i} className="flex gap-1">
          <Link
            href={"/"}
            className="font-medium md:font-normal leading-4 hover:underline"
          >
            {l}
          </Link>
        </li>
      ))}
    </>
  );
}

function IconsBorder({ children }: { children: React.ReactNode }) {
  return <div className="bg-main-secondary p-2 rounded-full border-1 border-text-secondary">{children}</div>;
}

function Header() {
  return (
    <header className="bg-main-foreground">
      <div className="max-w-[1440px] mx-auto flex flex-row p-3 md:p-4 justify-between">
        {/* ---------- Menu Icon ----------  */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger>
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle className="text-main-background bg-main-primary text-2xl font-medium p-3">
                  Menu
                </SheetTitle>
                <SheetDescription>
                  {/* ---------- menu items ----------  */}
                  <div className="p-3 space-y-3">
                    <li className="flex gap-1">
                      <SearchIcon className="h-4 w-4" />
                      <Link href={"/"} className="font-medium leading-4">
                        Search
                      </Link>
                    </li>

                    <li className="flex gap-1">
                      <User2Icon className="h-4 w-4" />
                      <Link href={"/"} className="font-medium leading-4">
                        Account
                      </Link>
                    </li>

                    <LilstOfLinks />
                  </div>
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>

        {/* ---------- Logo area ----------  */}
        <BrandLogo />

        {/* ---------- Desktop header Nav Links ----------  */}
        <div className="md:flex gap-5 items-center hidden">
          <LilstOfLinks />
        </div>

        {/* ---------- Cart Logo ----------  */}
        <div className="flex gap-4 items-center">
          {/* Search Icon */}
          <IconsBorder>
            <SearchIcon strokeWidth={1.5} className="md:flex hidden" />
          </IconsBorder>
          {/* User icon */}
          <IconsBorder>
            <User2Icon strokeWidth={1.5} className="md:flex hidden" />
          </IconsBorder>
          {/* Cart icon */}
          <IconsBorder>
            <ShoppingCartIcon strokeWidth={1.5} />
          </IconsBorder>
        </div>
      </div>
    </header>
  );
}

export default Header;
