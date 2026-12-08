import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();

  if (!cartItems.length) {
    return <section className="cart-page"><p className="eyebrow">YOUR BAG</p><div className="empty-cart"><div className="empty-cart-icon">♡</div><h1>Your cart is waiting</h1><p>Looks like you haven't added anything yet.</p><Link to="/" className="button button-dark">Continue shopping</Link></div></section>;
  }

  return (
    <section className="cart-page">
      <div className="section-heading"><div><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1></div><span className="result-count">{cartItems.length} products</span></div>
      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item-image"><img src={item.image} alt={item.title} /></div>
              <div className="cart-item-info">
                <p className="category-label">{item.category}</p>
                <h3>{item.title}</h3>
                <strong>${item.price.toFixed(2)}</strong>
                <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
              <div className="quantity-control">
                <button aria-label={`Decrease quantity of ${item.title}`} onClick={() => updateQuantity(item.id, -1)}>−</button>
                <span>{item.quantity}</span>
                <button aria-label={`Increase quantity of ${item.title}`} onClick={() => updateQuantity(item.id, 1)}>+</button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
          <div className="summary-line"><span>Shipping</span><span>Free</span></div>
          <div className="summary-total"><span>Total</span><strong>${cartTotal.toFixed(2)}</strong></div>
          <button className="button button-dark checkout-button" onClick={() => window.alert("This is a demo project. Checkout is not connected.")}>Continue to checkout</button>
          <Link to="/" className="continue-link">← Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}