import { Star } from "lucide-react";

function ReviewStars() {
  const starsArray = [1, 2, 3, 4, 5];
  return (
    <div className="flex gap-0.5">
      {starsArray.map((_, i) => (
        <Star key={i} className="h-4 w-4 text-yellow-400 fill-amber-400" strokeWidth={0.7} />
      ))}
    </div>
  );
}

export default ReviewStars;