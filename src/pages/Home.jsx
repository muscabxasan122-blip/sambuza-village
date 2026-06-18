import HeroSection from "../components/HeroSection";
import MenuCard from "../components/MenuCard";
import { menuData, restaurantInfo } from "../data/menuData";

export default function Home() {
  const featured = [
    menuData[0].items[0],   // Sambuza
    menuData[3].items[1],   // Beef Pizza
    menuData[2].items[0],   // Hilib Ari
  ];

  return (
    <div>
      <HeroSection />

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-charcoal mb-6 text-center">
          Customer Favorites
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-cream/60 py-14 px-4 text-center">
        <h2 className="text-2xl font-bold text-charcoal mb-3">
          {restaurantInfo.tagline}
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600">
          Open daily {restaurantInfo.hours}. Dine-in, takeaway, and delivery
          available — call or order online and we'll confirm on WhatsApp.
        </p>
      </section>
    </div>
  );
}