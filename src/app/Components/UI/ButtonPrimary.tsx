import { Button } from "@/components/ui/button";

function ButtonPrimary({children}: {children: React.ReactNode}) {
  return (
    <Button className="text-text-primary bg-main-secondary hover:bg-main-primary hover:text-main-background w-[148px] border-1 rounded-none border-main-primary text-sm font-normal active:scale-95 active:bg-main-primary/80 shadow-sm">
      {children}
    </Button>
  );
}

export default ButtonPrimary;
