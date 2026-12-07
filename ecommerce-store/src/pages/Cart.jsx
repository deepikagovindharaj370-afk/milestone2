import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increase, decrease, remove, total } = useCart();

  if (cart.length === 0) {
    return (
      <main className="page-shell">
        <section className="empty-cart">
          <div className="empty-icon">🛍️</div>
          <h1>Your cart is empty</h1>
          <p>Looks like you haven't added anything yet.</p>
          <Link className="button button-primary" to="/">Continue shopping</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <div className="section-heading cart-heading"><div><p className="eyebrow">YOUR SELECTION</p><h1>Shopping cart</h1></div><Link className="text-link" to="/">Continue shopping</Link></div>
      <div className="cart-layout">
        <section className="cart-items">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="cart-item-info">
                <h2>{item.title}</h2>
                <p>${item.price.toFixed(2)} each</p>
                <button className="remove-button" onClick={() => remove(item.id)}>Remove</button>
              </div>
              <div className="quantity-control">
                <button onClick={() => decrease(item.id)} aria-label={`Decrease ${item.title} quantity`}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => increase(item.id)} aria-label={`Increase ${item.title} quantity`}>+</button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </section>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div><span>Items</span><span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></div>
          <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          <p className="summary-note">Shipping and taxes are not included in this demo.</p>
          <button className="button button-primary full-button" onClick={() => window.alert("Checkout is a demo feature.")}>Proceed to checkout</button>
        </aside>
      </div>
    </main>
  );
}