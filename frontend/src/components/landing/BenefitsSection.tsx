import { CheckCircle2, Droplets, Sun, Sparkles, Clock, Zap, Smile } from "lucide-react";
const icons = [Droplets, Sun, Sparkles, Clock, Zap, Smile];
const gradients = [
  "from-rose-400 to-pink-500",
  "from-amber-400 to-orange-500",
  "from-purple-400 to-rose-500",
  "from-teal-400 to-cyan-500",
  "from-rose-500 to-red-500",
  "from-pink-400 to-rose-400",
];
export default function BenefitsSection({ benefits }: { benefits: string[] }) {
  return (
    <section id="benefits" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="section-tag">Why You&apos;ll Love It</span>
          <h2 className="font-serif text-3xl sm:text-4xl xl:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Your Skin Deserves{" "}
            <span className="text-gradient">the Best</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
            Scientifically formulated to deliver visible results from the very first application.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={i}
                className="group relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white to-rose-50/40
                           border border-rose-100/60 hover:border-rose-200 transition-all duration-300
                           hover:shadow-beauty hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradients[i % gradients.length]}
                                flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <p className="font-semibold text-gray-800 text-base leading-snug">{benefit}</p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <CheckCircle2 className="w-5 h-5 text-rose-400" />
                </div>
              </div>
            );
          })}
        </div>
        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 p-8 rounded-3xl"
          style={{ background: "linear-gradient(135deg,#fff1f3,#fdf2f8,#fff8f0)" }}>
          {[
            { value: "14", unit: "Days", label: "To visible results" },
            { value: "97%", unit: "", label: "Natural ingredients" },
            { value: "2.8K+", unit: "", label: "Happy customers" },
            { value: "48h", unit: "", label: "Hydration duration" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-gradient">
                {s.value}
                <span className="text-lg">{s.unit}</span>
              </div>
              <p className="text-gray-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
