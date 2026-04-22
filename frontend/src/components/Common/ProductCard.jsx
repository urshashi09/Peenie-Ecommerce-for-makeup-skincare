import React from 'react';
import Button from './Button';

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="product-card" style={{
            background: 'var(--white)',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)',
            transition: 'all 0.3s',
            border: '1px solid var(--gray-light)'
        }}>
            <div className="product-image" style={{
                width: '100%',
                aspectRatio: '1/1',
                overflow: 'hidden',
                background: '#f5f5f5'
            }}>
                <img src={product.image} alt={product.name} style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s'
                }} />
            </div>
            <div className="product-info" style={{ padding: '15px 12px 18px' }}>
                <div className="product-brand" style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'var(--primary)',
                    textTransform: 'uppercase',
                    marginBottom: '4px'
                }}>{product.brand}</div>
                <div className="product-category" style={{
                    fontSize: '0.65rem',
                    color: 'var(--gray)',
                    textTransform: 'uppercase',
                    marginBottom: '4px'
                }}>{product.category}</div>
                <div className="product-title" style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    margin: '5px 0 8px',
                    lineHeight: 1.4,
                    minHeight: '42px'
                }}>{product.name}</div>
                <div className="product-price" style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: '5px'
                }}>
                    ₹{product.price} 
                    <span className="product-mrp" style={{
                        fontSize: '0.8rem',
                        color: 'var(--gray)',
                        textDecoration: 'line-through',
                        marginLeft: '8px',
                        fontWeight: 400
                    }}>₹{product.mrp}</span>
                </div>
                <Button 
                    type="primary"
                    size="small"
                    fullWidth={true}
                    icon="shopping-bag"
                    onClick={() => onAddToCart(product.id)}
                >
                    Add • +10 Peenies
                </Button>
            </div>
            <style>{`
                .product-card:hover {
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-lg);
                }
                .product-card:hover .product-image img {
                    transform: scale(1.05);
                }
            `}</style>
        </div>
    );
};

export default ProductCard;