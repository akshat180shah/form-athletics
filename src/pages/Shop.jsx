import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import '../styles/shop.css';

export default function Shop({ onSelectProduct }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const validInitial = PRODUCT_CATEGORIES.includes(initialCategory)
    ? initialCategory
    : 'All';

  const [activeCategory, setActiveCategory] = useState(validInitial);

  useEffect(() => {
    const paramCategory = searchParams.get('category');
    if (paramCategory && PRODUCT_CATEGORIES.includes(paramCategory)) {
      setActiveCategory(paramCategory);
    } else if (!paramCategory) {
      setActiveCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <section className="shop-hero">
        <div className="container shop-hero__inner">
          <SectionHeading
            dark
            as="h1"
            eyebrow="Collection"
            title="PERFORMANCE KIT CATALOGUE."
            subtitle="Matchday jerseys, court uniforms, track layers, and sideline equipment built for custom squad orders."
          />
          <p className="shop-hero__count" aria-live="polite">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'Product' : 'Products'}
          </p>
        </div>
      </section>

      <div className="shop-controls">
        <div className="container">
          <div className="shop-filters" role="group" aria-label="Filter products by category">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${
                  activeCategory === category ? 'filter-btn--active' : ''
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="shop-catalog" aria-label="Product catalogue">
        <div className="container">
          {filteredProducts.length > 0 ? (
            <div className="shop-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          ) : (
            <div className="shop-empty">
              <p>No products matched this category.</p>
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => handleCategoryChange('All')}
              >
                Show All Products
              </button>
            </div>
          )}

          <div className="shop-banner">
            <div>
              <h2 className="display-title shop-banner__title">
                NEED A FULL SQUAD ROSTER QUOTE?
              </h2>
              <p className="shop-banner__text">
                Every garment in our catalogue can be produced with custom colours,
                player numbers, club crests, and sponsor placements.
              </p>
            </div>
            <Link to="/contact" className="btn btn--accent">
              <span>Start Custom Enquiry</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
