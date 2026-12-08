import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    async function loadProduct() {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) throw new Error("Product not found.");
        const data = await response.json();
        if (active) setProduct(data);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProduct();
    return () => { active = false; };
  }, [id]);

  if (loading) return <Loader message="Loading product details..." />;
  if (error || !product) return <div className="error-box"><h2>Product unavailable</h2><p>{error || "We couldn't find this product."}</p><Link className="button button-dark" to="/">Back to shop</Link></div>;

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to shop</Link>
      <div className="details-layout">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-copy">
          <p className="category-label">{product.category}</p>
          <h1>{product.title}</h1>
          <div className="details-rating"><span className="rating">★ {product.rating?.rate}</span> <span>({product.rating?.count} reviews)</span></div>
          <p className="details-price">${product.price.toFixed(2)}</p>
          <p className="details-description">{product.description}</p>
          <button className="button button-dark details-add" onClick={() => addToCart(product)}>Add to cart — ${product.price.toFixed(2)}</button>
          <p className="shipping-note">✓ Demo storefront · No payment required</p>
        </div>
      </div>
    </section>
  );
}