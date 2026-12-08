import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatINR } from '../data/products';

export default function ProductCard({ product, onSelect }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="product-card">
      <div className="product-card__media">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            width="480"
            height="600"
            style={{ objectPosition: product.imagePosition || 'center center' }}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="product-card__fallback" aria-label={product.name}>
            {product.name}
          </div>
        )}
        {product.badge && <span className="product-card__badge">{product.badge}</span>}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">{product.category}</span>
          <span className="price-inr product-card__price">{formatINR(product.price)}</span>
        </div>

        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__fabric">{product.fabric}</p>

        <button
          type="button"
          className="product-card__action"
          onClick={() => onSelect(product)}
        >
          <span>View Product</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
