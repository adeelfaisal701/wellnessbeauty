import { Star, Quote } from "lucide-react";

const REVIEWS = [
  { name: "Ayesha K.", city: "Lahore", rating: 5, text: "I've tried so many serums but nothing worked like this. In just 2 weeks my skin is literally glowing! My friends keep asking what I'm using 😍", avatar: "A", date: "2 weeks ago" },
  { name: "Sana M.", city: "Karachi", rating: 5, text: "Best investment I've made for my skin. The pigmentation on my cheeks has faded so much. Highly recommend to every Pakistani girl!", avatar: "S", date: "1 month ago" },
  { name: "Fatima R.", city: "Islamabad", rating: 5, text: "Was skeptical at first but honestly WOW. Non-greasy, absorbs quickly, and my dark spots are visibly lighter. Will definitely repurchase.", avatar: "F", date: "3 weeks ago" },
  { name: "Zara A.", city: "Rawalpindi", rating: 5, text: "My dermatologist actually recommended a vitamin C serum and this is exactly what I needed. Safe, effective, and affordable. Love it!", avatar: "Z", date: "1 week ago" },
  { name: "Hina B.", city: "Faisalabad", rating: 4, text: "Great serum overall. My skin feels much more hydrated and has a healthy glow. Just wish the bottle was bigger!", avatar: "H", date: "2 months ago" },
  { name: "Maryam N.", city: "Lahore", rating: 5, text: "Ordered 3 bottles for me and my sisters. All of us are obsessed. Packaging is beautiful too, perfect gift idea!", avatar: "M", date: "5 days ago" },
];

const gradients = [
  "from-rose-400 to-pink-500",
  "from-purple-400 to-rose-400",
  "from-amber-400 to-rose-400",
  "from-teal-400 to-rose-400",
  "from-blue-400 to-rose-400",
  "from-rose-500 to-orange-400",
];

export default function ReviewsSection({
  rating,
  reviewCount,
}: {
  rating: number;
  reviewCount: number;
}) {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="section-tag">Real Results</span>
          <h2 className="font-serif text-3xl sm:text-4xl xl:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Loved by{" "}
            <span className="text-gradient">{reviewCount.toLocaleString()}+</span>{" "}
            Customers
          </h2>

          {/* Rating summary */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 star-filled" fill="currentColor" />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">{rating}</span>
            <span className="text-gray-500">/ 5.0</span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <div key={i}
              className="relative p-6 rounded-3xl bg-gradient-to-br from-white to-rose-50/30
                         border border-rose-100/50 hover:shadow-beauty hover:-translate-y-1
                         transition-all duration-300">
              <Quote className="w-8 h-8 text-rose-200 mb-3" />

              <div className="flex items-center gap-1 mb-3">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 star-filled" fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">&ldquo;{r.text}&rdquo;</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradients[i]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                    {r.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{r.name}</p>
                    <p className="text-xs text-gray-400">{r.city}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{r.date}</span>
              </div>

              {/* Verified badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[10px] font-medium text-green-700">Verified</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#order" className="btn-primary inline-flex">
            Join {reviewCount.toLocaleString()}+ Happy Customers ✨
          </a>
        </div>
      </div>
    </section>
  );
}
