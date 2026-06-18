import { restaurantInfo } from "../data/menuData";

export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-3xl font-bold text-charcoal mb-6">Visit Us</h1>
        <div className="space-y-4 text-gray-600">
          <p><span className="font-semibold text-charcoal">Address: </span>{restaurantInfo.address}</p>
          <p><span className="font-semibold text-charcoal">Phone: </span>{restaurantInfo.phone}</p>
          <p><span className="font-semibold text-charcoal">Hours: </span>{restaurantInfo.hours}</p>
        </div>

        
          <a
          href={`https://wa.me/${restaurantInfo.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-6 bg-green-600 text-white px-5 py-2.5 rounded-lg"
        >
          Message Us on WhatsApp
        </a>
      </div>

      <div className="rounded-xl overflow-hidden shadow h-72 md:h-auto">
        <iframe
          title="Sambuza Village location"
          className="w-full h-full"
          loading="lazy"
          src={`https://maps.google.com/maps?q=${restaurantInfo.lat},${restaurantInfo.lng}&z=16&output=embed`}
        />
      </div>
    </div>
  );
}