function BrandLogo({ invert }: { invert?: boolean }) {
  return (
    <div>
      <h1
        className={`text-2xl font-medium tracking-tighter ${
          invert ? "text-main-background" : "text-text-primary"
        }`}
      >
        <span className="text-main-primary">Brand</span> Name
      </h1>
    </div>
  );
}

export default BrandLogo;
