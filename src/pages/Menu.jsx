import { menuData } from "../data/menuData";
import MenuCard from "../components/MenuCard";

export default function Menu() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-charcoal mb-8">Our Menu</h1>
      {menuData.map((cat) => (
        <section key={cat.category} className="mb-10">
          <h2 className="text-xl font-semibold text-gold mb-4">
            {cat.category}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cat.items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}