import { Button } from "@/components/ui/button";

function ButtonSecondary({ children }: { children: React.ReactNode }) {
  return (
    <Button className="bg-main-background border-main-primary border-1 md:border-2 font-semibold hover:bg-main-primary text-main-primary hover:text-main-background text-sm rounded-none w-full active:scale-95 shadow-sm">
      {children}
    </Button>
  );
}

export default ButtonSecondary;
