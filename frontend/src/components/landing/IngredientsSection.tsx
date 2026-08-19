import { Leaf, Droplets, FlaskConical } from "lucide-react";

export default function IngredientsSection({
  ingredients,
  howToUse,
}: {
  ingredients: string[];
  howToUse: string;
}) {
  return (
    <section
      id="ingredients"
      className="py-20 sm:py-28"
      style={{ background: "linear-gradient(135deg,#fdf2f8 0%,#fff1f3 50%,#fce7f3 100%)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Ingredients */}
          <div>
            <span className="section-tag">Clean Formula</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-4 mb-3">
              Pure{" "}
              <span className="text-gradient">Ingredients</span>
            </h2>
            <p className="text-gray-500 mb-8">
              Every ingredient is carefully selected for maximum efficacy and skin safety.
            </p>

            <div className="space-y-3">
              {ingredients.map((ing, i) => (
                <div key={i}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 border border-white/80
                             hover:bg-white hover:shadow-card transition-all duration-200">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg,rgba(244,63,106,0.1),rgba(251,191,36,0.1))" }}>
                    {i % 3 === 0 ? (
                      <Leaf className="w-4 h-4 text-rose-500" />
                    ) : i % 3 === 1 ? (
                      <Droplets className="w-4 h-4 text-pink-500" />
                    ) : (
                      <FlaskConical className="w-4 h-4 text-amber-500" />
                    )}
                  </div>
                  <span className="font-medium text-gray-700 text-sm">{ing}</span>
                  <div className="ml-auto w-2 h-2 rounded-full bg-rose-300 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* How to use */}
          <div>
            <div className="card-glass p-8 sm:p-10 border border-white/60">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: "linear-gradient(135deg,#f43f6a,#fbbf24)" }}>
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                How To Use
              </h3>
              <p className="text-gray-600 leading-relaxed text-base">{howToUse}</p>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { step: "1", icon: "💧", label: "Cleanse" },
                  { step: "2", icon: "✨", label: "Apply Serum" },
                  { step: "3", icon: "🌟", label: "Moisturize" },
                ].map((s) => (
                  <div key={s.step} className="text-center">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-2 bg-rose-50 border border-rose-100">
                      <span className="text-xl">{s.icon}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Free from */}
            <div className="mt-6 p-6 rounded-2xl bg-white/60 border border-white/60">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Free From</p>
              <div className="flex flex-wrap gap-2">
                {["Parabens","Sulfates","Artificial Fragrances","Mineral Oils","Silicones","Harsh Chemicals"].map((item) => (
                  <span key={item}
                    className="px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-xs font-medium text-rose-600">
                    ✕ {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
