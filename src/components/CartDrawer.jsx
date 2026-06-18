import { X, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

const RESTAURANT_PHONE = "252610884242"; // no + or leading zeros

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();

  function sendOrderToWhatsApp() {
    if (cart.length === 0) return;
    const lines = cart.map(
      (i) => `${i.qty}x ${i.name} - $${(i.price * i.qty).toFixed(2)}`
    );
    const message =
      `New order from website:\n\n` +
      lines.join("\n") +
      `\n\nTotal: $${total.toFixed(2)}`;

    const url = `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
    clearCart();
    onClose();
  }

  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        open ? "visible" : "invisible"
      }`}
    >
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <div
        className={`absolute right-0 top-0 h-full w-full sm:w-96 bg-white p-5 flex flex-col transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-charcoal">Your Order</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3">
          {cart.length === 0 && (
            <p className="text-gray-400 text-sm">Your cart is empty.</p>
          )}
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center border-b pb-2">
              <div>
                <p className="font-medium">{item.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="px-2 bg-gray-100 rounded"
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="px-2 bg-gray-100 rounded"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span>${(item.price * item.qty).toFixed(2)}</span>
                <button onClick={() => removeFromCart(item.id)}>
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <div className="flex justify-between font-bold mb-3">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            onClick={sendOrderToWhatsApp}
            disabled={cart.length === 0}
            className="w-full bg-green-600 text-white py-2 rounded-lg disabled:opacity-40"
          >
            Send Order via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}