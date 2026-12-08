import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight } from 'lucide-react';
import { formatINR } from '../data/products';
import '../styles/modal.css';

export default function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) {
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> support.
  const handleBackdropClick = (event) => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    if (event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isDialogContent =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;

    if (!isDialogContent) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="product-dialog"
      closedby="any"
      aria-labelledby={product ? 'product-modal-title' : undefined}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {product && (
        <div className="product-dialog__layout">
          <div className="product-dialog__media">
            {!imageError ? (
              <img
                src={product.image}
                alt={product.imageAlt}
                fetchPriority="low"
                width="600"
                height="750"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="product-card__fallback">{product.name}</div>
            )}
          </div>

          <div className="product-dialog__content">
            <div className="product-dialog__top">
              <div>
                <span className="eyebrow">{product.category}</span>
                <h1 id="product-modal-title" className="product-dialog__title">
                  {product.name}
                </h1>
              </div>

              <button
                type="button"
                className="product-dialog__close"
                aria-label="Close product details"
                autoFocus
                onClick={() => dialogRef.current?.close()}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="product-dialog__price-row">
              <span className="price-inr product-dialog__price">
                {formatINR(product.price)}
              </span>
              <span className="product-dialog__lead">{product.leadTime}</span>
            </div>

            <p className="product-dialog__description">{product.description}</p>

            <div className="product-dialog__specs">
              <div>
                <span className="product-dialog__spec-label">Fabric</span>
                <span className="product-dialog__spec-value">{product.fabric}</span>
              </div>
              <div>
                <span className="product-dialog__spec-label">Silhouette</span>
                <span className="product-dialog__spec-value">{product.fit}</span>
              </div>
            </div>

            <div>
              <span className="product-dialog__sizes-label">Available Sizing</span>
              <div className="product-dialog__sizes">
                {product.sizes.map((size) => (
                  <span key={size} className="product-dialog__size-chip">
                    {size}
                  </span>
                ))}
              </div>
            </div>

            <ul className="product-dialog__highlights">
              {product.highlights.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="product-dialog__footer">
              <Link
                to={`/contact?product=${encodeURIComponent(product.name)}`}
                className="btn btn--accent"
                onClick={() => dialogRef.current?.close()}
              >
                <span>Enquire for Team Order</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => dialogRef.current?.close()}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
