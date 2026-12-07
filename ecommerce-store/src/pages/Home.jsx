import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadStore() {
      try {
        setLoading(true);
        setError("");
        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products"),
          fetch("https://fakestoreapi.com/products/categories")
        ]);
        if (!productsResponse.ok || !categoriesResponse.ok) throw new Error("The store API is unavailable.");
        const [productData, categoryData] = await Promise.all([
          productsResponse.json(), categoriesResponse.json()
        ]);
        if (active) {
          setProducts(productData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (active) setError(err.message || "Unable to load products. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStore();
    return () => { active = false; };
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    if (category !== "all") result = result.filter((product) => product.category === category);
    if (sort === "low-high") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high-low") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">WELCOME TO SHOPEASY</p>
          <h1>Find your next<br /><span>favourite thing.</span></h1>
          <p className="hero-copy">Explore everyday essentials and discover products you'll love.</p>
        </div>
        <div className="hero-art" aria-hidden="true"><span>✦</span><div className="hero-circle">SHOP<br />SMART</div></div>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div><p className="eyebrow">OUR COLLECTION</p><h2>Explore products</h2></div>
          {!loading && !error && <span className="result-count">{visibleProducts.length} products</span>}
        </div>
        <div className="filters">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." aria-label="Search products" />
          </label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="default">Sort by: Featured</option>
            <option value="low-high">Price: Low to high</option>
            <option value="high-low">Price: High to low</option>
          </select>
        </div>

        {loading && <div className="status-message"><div className="spinner" />Loading products...</div>}
        {error && <div className="status-message error-message"><h3>We couldn't load the store</h3><p>{error}</p><button className="button button-primary" onClick={() => window.location.reload()}>Try again</button></div>}
        {!loading && !error && visibleProducts.length === 0 && <div className="status-message">No products match your search.</div>}
        {!loading && !error && visibleProducts.length > 0 && (
          <div className="product-grid">
            {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>
    </main>
  );
}