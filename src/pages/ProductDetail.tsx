import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Check, Send, Shield, RefreshCw, Truck } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, addProductReview, products } = useProducts();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(getProductById(id || ''));
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'features'>('specs');

  // Review Form state
  const [reviewName, setReviewName] = useState(user?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Sync state if id changes
  useEffect(() => {
    const foundProduct = getProductById(id || '');
    if (!foundProduct) {
      navigate('/catalog');
    } else {
      setProduct(foundProduct);
      setQuantity(1);
      setReviewSuccess(false);
      setReviewComment('');
    }
  }, [id, getProductById, navigate]);

  // Sync user name to review form if logged in
  useEffect(() => {
    if (user) {
      setReviewName(user.name);
    }
  }, [user]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim() === '' || reviewComment.trim() === '') {
      setReviewError('Please complete all review fields.');
      return;
    }
    
    addProductReview(product.id, {
      user: reviewName,
      rating: reviewRating,
      comment: reviewComment,
    });

    setReviewComment('');
    setReviewError('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);

    // Refresh local product state
    const updated = getProductById(product.id);
    if (updated) setProduct(updated);
  };

  // Find related products (same category/brand, excluding current product)
  const relatedProducts = products
    .filter((p) => (p.category === product.category || p.brand === product.brand) && p.id !== product.id)
    .slice(0, 3);

  // Calculate estimated delivery date (current date + 2 days)
  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  // Calculate review breakdown percentages
  const totalReviews = product.reviews.length;
  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  product.reviews.forEach(r => {
    const rate = Math.round(r.rating) as 5|4|3|2|1;
    if (ratingCounts[rate] !== undefined) {
      ratingCounts[rate]++;
    }
  });

  const getRatingPercent = (rating: 5|4|3|2|1) => {
    if (totalReviews === 0) return 0;
    return Math.round((ratingCounts[rating] / totalReviews) * 100);
  };

  return (
    <div style={{ paddingTop: 'calc(var(--navbar-height) + 30px)', paddingBottom: '80px', minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      <div className="container">
        
        {/* Breadcrumb links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <Link to="/" style={{ color: 'var(--accent-primary)' }}>Home</Link>
          <span>&gt;</span>
          <Link to="/catalog" style={{ color: 'var(--accent-primary)' }}>Laptops</Link>
          <span>&gt;</span>
          <span style={{ color: 'var(--text-secondary)' }}>{product.name}</span>
        </div>

        {/* Core Layout: Grid for Image Gallery + Detail Info */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '40px',
          alignItems: 'flex-start',
          marginBottom: '56px',
        }} className="detail-layout">
          
          {/* LEFT: Image frame with white backing */}
          <div>
            <div className="glass-panel" style={{
              borderRadius: '8px',
              overflow: 'hidden',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
              aspectRatio: '1.2/1',
              padding: '36px',
            }}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '90%',
                  height: '90%',
                  objectFit: 'contain',
                }}
              />
            </div>
          </div>

          {/* RIGHT: Product specs / Purchase panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                {product.brand} &bull; {product.category}
              </span>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginTop: '4px', marginBottom: '8px', lineHeight: '1.2' }}>
                {product.name}
              </h1>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
                {product.tagline}
              </p>
            </div>

            {/* Ratings Summary */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ display: 'flex', gap: '1px' }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={14}
                      fill={s <= Math.round(product.rating) ? 'currentColor' : 'none'}
                      color={s <= Math.round(product.rating) ? '#f59e0b' : 'var(--border-color)'}
                    />
                  ))}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, marginLeft: '4px' }}>{product.rating}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>({product.reviewsCount} verified reviews)</span>
              </div>
            </div>

            <div style={{ height: '1px', background: 'var(--border-color-light)' }} />

            {/* Price block */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {product.discount > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--danger)', fontSize: '0.9rem', fontWeight: 700 }}>
                    -{Math.round((product.discount / product.originalPrice) * 100)}%
                  </span>
                  <span className="price-strikethrough" style={{ fontSize: '1rem' }}>
                    Original: ${product.originalPrice}
                  </span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.2rem',
                  fontWeight: 850,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.5px',
                }}>
                  ${product.price}
                </span>
                {product.discount > 0 && (
                  <span className="badge-discount" style={{ fontSize: '0.7rem' }}>
                    You Save ${product.discount}
                  </span>
                )}
              </div>
            </div>

            {/* Stock and Shipping estimates */}
            <div className="glass-panel" style={{ padding: '16px', background: 'var(--bg-secondary)', borderStyle: 'dashed' }}>
              {/* Stock status */}
              <div style={{ marginBottom: '8px', fontSize: '0.9rem' }}>
                {product.stock <= 3 ? (
                  <span style={{ color: 'var(--accent-secondary)', fontWeight: 700 }}>
                    Only {product.stock} left in stock - order soon
                  </span>
                ) : (
                  <span style={{ color: 'var(--success)', fontWeight: 700 }}>
                    In Stock (Ready to dispatch)
                  </span>
                )}
              </div>

              {/* Delivery Estimate */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Truck size={16} color="var(--accent-primary)" />
                <span>Get it by <strong style={{ color: 'var(--text-primary)' }}>{getDeliveryDate()}</strong> &mdash; Choose <strong style={{ color: 'var(--success)' }}>FREE Express Shipping</strong></span>
              </div>
            </div>

            {/* Specs / Features Tabs */}
            <div className="glass-panel" style={{ padding: '16px', background: '#fff' }}>
              <div style={{ display: 'flex', gap: '20px', borderBottom: '1px solid var(--border-color-light)', paddingBottom: '10px', marginBottom: '12px' }}>
                <button
                  onClick={() => setActiveTab('specs')}
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: activeTab === 'specs' ? 700 : 500,
                    color: activeTab === 'specs' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  Technical Specifications
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: activeTab === 'features' ? 700 : 500,
                    color: activeTab === 'features' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  Highlights
                </button>
              </div>

              {activeTab === 'specs' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', fontSize: '0.85rem', padding: '4px 0', borderBottom: '1px solid #f8fafc' }}>
                      <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{key}</span>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{val}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'none' }}>
                  {product.features.map((feat, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                      <Check size={14} color="var(--success)" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Purchase Control Actions */}
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '8px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '4px',
                padding: '4px',
              }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', cursor: 'pointer' }}
                >
                  -
                </button>
                <span style={{ width: '36px', textAlign: 'center', fontWeight: 700 }}>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', cursor: 'pointer' }}
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="btn btn-primary"
                style={{ flexGrow: 1, padding: '14px', borderRadius: '4px', background: 'var(--accent-secondary)', borderColor: 'var(--accent-secondary)' }}
              >
                {added ? (
                  <>
                    <Check size={16} />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    <span>Add to Cart &bull; ${(product.price * quantity).toLocaleString()}</span>
                  </>
                )}
              </button>
            </div>

            {/* Badges strip */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '8px' }}>
              <div className="glass-panel" style={{ padding: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', textAlign: 'center', borderRadius: '4px', background: '#fff' }}>
                <Truck size={14} color="var(--accent-primary)" />
                <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>Free Shipping</span>
              </div>
              <div className="glass-panel" style={{ padding: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', textAlign: 'center', borderRadius: '4px', background: '#fff' }}>
                <RefreshCw size={14} color="var(--accent-primary)" />
                <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>30-Day Returns</span>
              </div>
              <div className="glass-panel" style={{ padding: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', textAlign: 'center', borderRadius: '4px', background: '#fff' }}>
                <Shield size={14} color="var(--accent-primary)" />
                <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>1-Year Warranty</span>
              </div>
            </div>

          </div>
        </div>

        {/* CUSTOMER REVIEWS SECTION WITH BREAKDOWN CHART */}
        <section style={{ borderTop: '1px solid var(--border-color-light)', paddingTop: '48px', marginBottom: '56px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '48px',
            alignItems: 'flex-start',
          }} className="detail-layout">
            
            {/* Reviews Chart & Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Rating chart */}
              <div className="glass-panel" style={{ padding: '24px', background: '#fff' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
                  Customer Reviews Breakdown
                </h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{product.rating}</span>
                  <div>
                    <div style={{ display: 'flex', gap: '1px', marginBottom: '4px' }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={16}
                          fill={s <= Math.round(product.rating) ? 'currentColor' : 'none'}
                          color={s <= Math.round(product.rating) ? '#f59e0b' : 'var(--border-color)'}
                        />
                      ))}
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Based on {totalReviews} reports</span>
                  </div>
                </div>

                {/* Bars chart mapping */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {([5, 4, 3, 2, 1] as const).map((starVal) => {
                    const percent = getRatingPercent(starVal);
                    return (
                      <div key={starVal} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.8rem' }}>
                        <span style={{ width: '40px', fontWeight: 600 }}>{starVal} star</span>
                        <div style={{ flexGrow: 1, height: '12px', background: 'var(--bg-tertiary)', borderRadius: '6px', overflow: 'hidden' }}>
                          <div style={{ width: `${percent}%`, height: '100%', background: '#f59e0b', borderRadius: '6px' }} />
                        </div>
                        <span style={{ width: '32px', textAlign: 'right', color: 'var(--text-secondary)' }}>{percent}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Review submit form */}
              <div className="glass-panel" style={{ padding: '24px', background: '#fff' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '4px' }}>
                  Write a Review
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '16px' }}>
                  Share your user experience with this device.
                </p>

                <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {reviewError && (
                    <div style={{ color: 'var(--danger)', fontSize: '0.8rem', fontWeight: 700 }}>{reviewError}</div>
                  )}
                  {reviewSuccess && (
                    <div className="animate-scale-up" style={{ color: 'var(--success)', fontSize: '0.8rem', fontWeight: 700 }}>
                      Review submitted. Thank you for your feedback!
                    </div>
                  )}

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Reviewer Name</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      placeholder="e.g. John Doe"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Overall Rating</label>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          style={{ cursor: 'pointer' }}
                        >
                          <Star
                            size={20}
                            fill={star <= reviewRating ? 'currentColor' : 'none'}
                            color={star <= reviewRating ? '#f59e0b' : 'var(--text-muted)'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Detailed Review</label>
                    <textarea
                      required
                      rows={3}
                      className="form-input"
                      placeholder="Comment on performance, battery life, display, etc..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      style={{ resize: 'none', fontFamily: 'inherit' }}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '10px' }}>
                    <span>Submit Review</span>
                    <Send size={12} />
                  </button>
                </form>
              </div>
            </div>

            {/* Reviews list feed */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px' }}>
                Customer Feedbacks
              </h3>
              {product.reviews.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.85rem' }}>No reviews yet. Be the first to report.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {product.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="glass-panel"
                      style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', background: '#fff' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{rev.user}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '12px' }}>Verified Buyer &bull; {rev.date}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1px' }}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              size={10}
                              fill={s <= rev.rating ? 'currentColor' : 'none'}
                              color={s <= rev.rating ? '#f59e0b' : 'var(--border-color)'}
                            />
                          ))}
                        </div>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </section>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section style={{ borderTop: '1px solid var(--border-color-light)', paddingTop: '48px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '24px' }}>
              Customers Also Viewed
            </h2>
            <div className="grid-cols-3">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .detail-layout {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
      `}</style>
    </div>
  );
};
