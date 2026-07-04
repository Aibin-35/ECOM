import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Check } from 'lucide-react';
import type { Product } from '../data/mockData';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent navigating to detail page
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="glass-panel glass-panel-interactive"
      style={{
        cursor: 'pointer',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        background: '#fff',
      }}
    >
      {/* Discount Tag */}
      {product.discount > 0 && (
        <span className="badge-discount" style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          zIndex: 10,
        }}>
          Save ${product.discount}
        </span>
      )}

      {/* Product Image Frame */}
      <div style={{
        width: '100%',
        aspectRatio: '1.2/1',
        overflow: 'hidden',
        background: '#f8fafc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        borderBottom: '1px solid var(--border-color-light)',
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '85%',
            height: '85%',
            objectFit: 'contain',
            transition: 'transform var(--transition-slow)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        />
      </div>

      {/* Info Container */}
      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
      }}>
        {/* Brand & Title */}
        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.5px' }}>
          {product.brand}
        </span>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.05rem',
          fontWeight: 700,
          margin: '4px 0',
          color: 'var(--text-primary)',
          lineHeight: '1.3',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          height: '2.6rem',
        }} title={product.name}>
          {product.name}
        </h3>

        {/* Rating */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          margin: '8px 0',
        }}>
          <div style={{ display: 'flex', gap: '1px' }}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={12}
                fill={s <= Math.round(product.rating) ? 'currentColor' : 'none'}
                color={s <= Math.round(product.rating) ? '#f59e0b' : 'var(--border-color)'}
              />
            ))}
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginLeft: '4px' }}>
            {product.rating}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            ({product.reviewsCount})
          </span>
        </div>

        {/* Stock status */}
        <div style={{ marginBottom: '16px', fontSize: '0.8rem' }}>
          {product.stock <= 3 ? (
            <span style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>
              Only {product.stock} left in stock - order soon
            </span>
          ) : (
            <span style={{ color: 'var(--success)', fontWeight: 600 }}>
              In Stock
            </span>
          )}
        </div>

        {/* Price & Add to Cart */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginTop: 'auto',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {product.discount > 0 && (
              <span className="price-strikethrough">
                M.R.P: ${product.originalPrice}
              </span>
            )}
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: '1',
            }}>
              ${product.price}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className={`btn ${added ? 'btn-primary' : 'btn-glow-cyan'}`}
            style={{
              height: '38px',
              padding: '0 16px',
              fontSize: '0.85rem',
              borderRadius: '18px',
            }}
            title="Add to Cart"
          >
            {added ? (
              <>
                <Check size={14} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart size={14} />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
