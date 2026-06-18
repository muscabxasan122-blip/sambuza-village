import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function MenuCard({ item }) {
  const { addToCart } = useCart();
  const [size, setSize] = useState(item.sizes ? item.sizes[0] : null);
  const [filling, setFilling] = useState(item.fillings ? item.fillings[0] : null);
  const [addOns, setAddOns] = useState([]);

  const basePrice = size ? size.price : item.price;
  const addOnsTotal = addOns.reduce((sum, a) => sum + a.price, 0);
  const finalPrice = basePrice + addOnsTotal;

  function toggleAddOn(addOn) {
    setAddOns((prev) =>
      prev.includes(addOn) ? prev.filter((a) => a !== addOn) : [...prev, addOn]
    );
  }

  function handleAddToCart() {
    const nameParts = [item.name];
    if (size) nameParts.push(`(${size.label})`);
    if (filling) nameParts.push(`- ${filling}`);
    if (addOns.length) nameParts.push(`+ ${addOns.map((a) => a.label).join(", ")}`);

    const cartId = [item.id, size?.label, filling, addOns.map((a) => a.label).join(",")]
      .filter(Boolean)
      .join("|");

    addToCart({
      id: cartId,
      name: nameParts.join(" "),
      price: finalPrice,
    });
  }

  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col justify-between">
      <div>
        <h3 className="font-semibold text-lg text-charcoal">{item.name}</h3>
        {item.description && (
          <p className="text-sm text-gray-500 mt-1">{item.description}</p>
        )}

        {item.sizes && (
          <div className="flex gap-2 mt-3 flex-wrap">
            {item.sizes.map((s) => (
              <button
                key={s.label}
                onClick={() => setSize(s)}
                className={`text-xs px-2 py-1 rounded border ${
                  size?.label === s.label
                    ? "bg-gold text-charcoal border-gold"
                    : "border-gray-300 text-gray-600"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        {item.fillings && (
          <select
            value={filling}
            onChange={(e) => setFilling(e.target.value)}
            className="mt-3 text-sm border border-gray-300 rounded px-2 py-1 w-full"
          >
            {item.fillings.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        )}

        {item.addOns && (
          <div className="mt-3 space-y-1">
            {item.addOns.map((a) => (
              <label key={a.label} className="flex items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={addOns.includes(a)}
                  onChange={() => toggleAddOn(a)}
                />
                {a.label} (+${a.price.toFixed(2)})
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="font-bold text-gold">${finalPrice.toFixed(2)}</span>
        <button
          onClick={handleAddToCart}
          className="bg-charcoal text-cream text-sm px-3 py-1.5 rounded-lg hover:bg-gold hover:text-charcoal transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}