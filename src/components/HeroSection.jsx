import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="bg-charcoal text-cream py-20 px-4 text-center">
      <p className="text-gold tracking-widest text-sm mb-2">HALBEGA DAHABIGA</p>
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Sambuza Village</h1>
      <p className="max-w-xl mx-auto text-cream/80 mb-8">
        The golden standard of sambusa since 2001 — handmade pastries, grills,
        and pizza, made fresh daily in Mogadishu.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          to="/menu"
          className="bg-gold text-charcoal px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          View Menu
        </Link>
        <Link
          to="/contact"
          className="border border-gold text-gold px-6 py-3 rounded-lg font-semibold hover:bg-gold hover:text-charcoal transition"
        >
          Find Us
        </Link>
      </div>
    </section>
  );
}