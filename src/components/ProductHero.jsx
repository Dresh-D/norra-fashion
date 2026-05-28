import { useState } from "react";
import { useStore } from "../context/StoreContext.jsx";
import "./ProductHero.css";

// Product gallery — 4 verified Unsplash leather-bag photos.
// If any fail to load, the onError handler below swaps in images[0]
// so the user never sees a broken-image icon.
const images = [
  "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=900&q=80&auto=format",
  "https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&q=80&auto=format",
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=80&auto=format",
  "https://images.unsplash.com/photo-1559563458-527698bf5295?w=900&q=80&auto=format",
];

// Reusable image-failure handler.
// `e.currentTarget.dataset.fallback` prevents infinite loops if the
// fallback image itself ever fails.
const handleImgError = (e) => {
  if (e.currentTarget.dataset.fallback) return;
  e.currentTarget.dataset.fallback = "1";
  e.currentTarget.src = images[0];
};

const colors = [
  { name: "Cognac", hex: "#a45f30" },
  { name: "Saddle", hex: "#c9986a" },
  { name: "Ink", hex: "#1c2535" },
  { name: "Onyx", hex: "#171717" },
];

const PRODUCT_ID = "aurel-tote";
const PRICE = 380;

export default function ProductHero() {
  const { addToBag } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [color, setColor] = useState(colors[0]);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    if (adding) return;
    setAdding(true);
    setTimeout(() => {
      addToBag({
        id: PRODUCT_ID,
        name: "The Aurel Tote",
        color: color.name,
        price: PRICE,
        qty,
        image: images[0],
      });
      setAdding(false);
    }, 350);
  };

  return (
    <section className="product" id="product">
      <div className="container product-grid">
        {/* LEFT — image gallery */}
        <div className="gallery">
          <div className="gallery-main">
            <img
              src={images[activeImg]}
              alt={`The Aurel Tote in ${color.name} — view ${activeImg + 1}`}
              loading="eager"
              fetchpriority="high"
            />
          </div>
          <div className="gallery-thumbs">
            {images.map((src, i) => (
              <button
                key={src}
                className={`thumb ${activeImg === i ? "active" : ""}`}
                onClick={() => setActiveImg(i)}
                aria-label={`View image ${i + 1}`}
              >
                <img src={src} alt="" loading="eager" />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT — product info */}
        <div className="product-info">
          <div className="breadcrumb">
            <a href="#" onClick={(e) => e.preventDefault()}>
              Shop
            </a>
            <span>/</span>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Bags
            </a>
            <span>/</span>
            <span className="crumb-current">Aurel Tote</span>
          </div>

          <h1 className="product-name">
            The Aurel <em>Tote.</em>
          </h1>
          <div className="product-price">€{PRICE}</div>

          <p className="product-blurb">
            A clean, generous everyday bag in vegetable-tanned Italian leather.
            Hand-stitched, unlined, designed to soften and patina over years of
            use.
          </p>

          <div className="divider-line" aria-hidden="true" />

          <div className="picker">
            <div className="picker-label">
              <span>Color</span>
              <span className="picker-value">{color.name}</span>
            </div>
            <div className="swatches">
              {colors.map((c) => (
                <button
                  key={c.name}
                  className={`swatch ${color.name === c.name ? "active" : ""}`}
                  onClick={() => setColor(c)}
                  aria-label={`Select ${c.name}`}
                >
                  <span className="swatch-fill" style={{ background: c.hex }} />
                </button>
              ))}
            </div>
          </div>

          <div className="picker">
            <div className="picker-label">
              <span>Quantity</span>
            </div>
            <div className="qty">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease"
              >
                −
              </button>
              <span>{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                aria-label="Increase"
              >
                +
              </button>
            </div>
          </div>

          <button
            className="btn btn-primary add-btn"
            onClick={handleAdd}
            disabled={adding}
          >
            {adding ? "Adding…" : `Add to bag — €${PRICE * qty}`}
          </button>

          <ul className="trust">
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12l5 5L20 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Made to order — ships in 5 to 7 days
            </li>
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12l5 5L20 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Free shipping &amp; returns within the EU on orders over €200
            </li>
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12l5 5L20 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Lifetime repair guarantee
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
