import { Heart, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import Button from "./Button";

export default function ProductCard({ name, category, price, rating, image, label }) {
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={image} alt={name} loading="lazy" />
        {label && <span className="product-label">{label}</span>}
        <button className={`save-button ${saved ? "saved" : ""}`} aria-label="Save product" onClick={() => setSaved(!saved)}>
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <div className="product-category">{category}</div>
        <h3>{name}</h3>
        <div className="product-meta"><span><Star size={14} fill="currentColor" /> {rating}</span><strong>${price}</strong></div>
        <Button text={added ? "Added to bag" : "Add to bag"} color={added ? "mint" : "soft"} onClick={() => setAdded(!added)} />
      </div>
    </article>
  );
}