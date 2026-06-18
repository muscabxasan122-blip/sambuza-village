import { restaurantInfo } from "../data/menuData";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 py-8 px-4 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-4 text-sm">
        <div>
          <p className="text-gold font-semibold">Sambuza Village</p>
          <p>{restaurantInfo.address}</p>
        </div>
        <div>
          <p>{restaurantInfo.phone}</p>
          <p>{restaurantInfo.hours}</p>
        </div>
        <p className="text-cream/50">
          © {new Date().getFullYear()} Sambuza Village. All rights reserved.
        </p>
      </div>
    </footer>
  );
}