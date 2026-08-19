import { Sparkles, Heart, Instagram, Facebook } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg,#f43f6a,#fbbf24)" }}>
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-serif font-bold text-white text-base">Wellness Beauty</span>
            </div>
            <p className="text-sm leading-relaxed">
              Premium skincare crafted with love for Pakistani skin. Natural ingredients, visible results.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
            <div className="space-y-2 text-sm">
              {["#benefits", "#ingredients", "#reviews", "#order"].map((href, i) => (
                <a key={href} href={href}
                  className="block hover:text-rose-400 transition-colors capitalize">
                  {["Benefits", "Ingredients", "Reviews", "Order Now"][i]}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Contact</h4>
            <div className="space-y-2 text-sm">
              <p>📞 +92 300 WELLNESS</p>
              <p>📧 hello@wellnessbeauty.pk</p>
              <p>📍 Lahore, Pakistan</p>
            </div>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-500 transition-colors">
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-500 transition-colors">
                <Facebook className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-xs">
          <p>© 2024 Wellness Beauty. Made with <Heart className="w-3 h-3 inline text-rose-500" fill="currentColor" /> in Pakistan.</p>
        </div>
      </div>
    </footer>
  );
}
