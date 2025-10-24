
function CateHeading({children}: {children: React.ReactNode}) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-3 items-center cursor-default">
        <h1 className="md:text-4xl text-2xl tracking-tighter text-text-primary font-semibold">{children}</h1>
      </div>
    </div>
  );
}

export default CateHeading;
