import { restaurantInfo } from "../data/menuData";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-14">
      <h1 className="text-3xl font-bold text-charcoal mb-4">Our Story</h1>
      <p className="text-gray-600 mb-8">
        Sambuza Village has been perfecting the sambusa since 2001 — house-made
        pastry, fillings, and dipping sauces, served with the same recipe that
        earned us the name "Halbega Dahabiga," the golden standard. From a
        small sambusa stand to a full menu of grills, pizza, and Somali
        favorites, we've kept the same commitment to fresh, halal food made
        daily.
      </p>

      <div className="grid sm:grid-cols-2 gap-8">
        <div>
          <h2 className="font-semibold text-gold mb-2">What We Offer</h2>
          <ul className="text-gray-600 space-y-1">
            {restaurantInfo.offerings.map((o) => (
              <li key={o}>✓ {o}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-gold mb-2">Service Options</h2>
          <ul className="text-gray-600 space-y-1">
            {restaurantInfo.serviceOptions.map((s) => (
              <li key={s}>✓ {s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-gold mb-2">Dining</h2>
          <ul className="text-gray-600 space-y-1">
            {restaurantInfo.diningOptions.map((d) => (
              <li key={d}>✓ {d}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-gold mb-2">Highlights</h2>
          <ul className="text-gray-600 space-y-1">
            {restaurantInfo.highlights.map((h) => (
              <li key={h}>✓ {h}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}