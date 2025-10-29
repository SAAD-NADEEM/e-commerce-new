import Link from "next/link";

function BrandLogo({ invert }: { invert?: boolean }) {
  return (
    <Link href={"/"}>
      <h1
        className={`text-2xl font-medium tracking-tighter cursor-pointer ${
          invert ? "text-main-background" : "text-text-primary"
        }`}
      >
        <span className="text-main-primary">Brand</span> Name
      </h1>
    </Link>
  );
}

export default BrandLogo;
