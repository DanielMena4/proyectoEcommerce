import { useCart } from "../context/CartContext.jsx";
import { useOrder } from "../hooks/useOrder.js";

export default function Cart() {
  const { cart, clearCart } = useCart();
  const { makeOrder, loading } = useOrder();

  const handleOrder = async () => {
    if (cart.length === 0) return;

    const orderPayload = {
      customerId: 1, 
      items: cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
      notes: "Orden creada desde carrito",
    };

    try {
      await makeOrder(orderPayload);
      alert("Orden creada con éxito");
      clearCart();
    } catch (err) {
      console.error(err);
      alert("Error al crear la orden");
    }
  };

  return (
    <div>
      <h2>Carrito</h2>
      {cart.length === 0 ? <p>Carrito vacío 🛒</p> : null}
      {cart.map(item => (
        <p key={item.productId}>
          {item.name} — {item.quantity} x ${item.price}
        </p>
      ))}
      <button onClick={handleOrder} disabled={loading}>
        {loading ? "Creando orden..." : "Crear Orden"}
      </button>
    </div>
  );
}
