import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  if (loading) return <main className="page-shell status-message"><div className="spinner" />Loading product...</main>;
  if (error || !product) return <main className="page-shell status-message"><h2>{error || "Product not found"}</h2><Link className="text-link" to="/">Back to store</Link></main>;

  return (
    <main className="page-shell">
      <Link className="back-link" to="/">← Back to products</Link>
      <section className="details-card">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="detail-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></p>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="description">{product.description}</p>
          <button className="button button-primary" onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </section>
    </main>
  );
}