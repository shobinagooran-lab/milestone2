import React from "react";
import { useEffect, useMemo, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";

const API = "https://fakestoreapi.com";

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
        const [productResponse, categoryResponse] = await Promise.all([
          fetch(`${API}/products`),
          fetch(`${API}/products/categories`)
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error("The store could not be reached. Please try again.");
        const [productData, categoryData] = await Promise.all([productResponse.json(), categoryResponse.json()]);
        if (active) {
          setProducts(productData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (active) setError(err.message || "Something went wrong. Please try again.");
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
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <section>
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">GOOD FINDS, EVERY DAY</p>
          <h1>Find your next<br /><span>favorite thing.</span></h1>
          <p className="hero-description">A little something for every part of your life. Explore our collection and make it yours.</p>
          <a href="#products" className="button button-light">Explore products <span>↘</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-card"><span>NEW<br />FINDS</span><b>✳</b></div>
          <span className="art-spark">✦</span>
        </div>
      </div>

      <section id="products" className="catalog-section">
        <div className="section-heading">
          <div><p className="eyebrow">THE COLLECTION</p><h2>Shop all products</h2></div>
          {!loading && !error && <span className="result-count">{visibleProducts.length} items</span>}
        </div>
        <div className="filters">
          <label className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." aria-label="Search products" /></label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="default">Sort: Featured</option>
            <option value="low">Price: Low to high</option>
            <option value="high">Price: High to low</option>
          </select>
        </div>
        {loading ? <Loader /> : error ? <div className="error-box"><h3>Oops! Something went wrong.</h3><p>{error}</p><button className="button button-dark" onClick={() => window.location.reload()}>Try again</button></div> : <ProductGrid products={visibleProducts} />}
      </section>
    </section>
  );
}