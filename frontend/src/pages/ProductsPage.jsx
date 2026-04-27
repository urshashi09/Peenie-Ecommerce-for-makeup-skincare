// src/pages/ProductsPage.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const ProductsPage = () => {
    const [searchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedBrand, setSelectedBrand] = useState('all');
    const [priceRange, setPriceRange] = useState(2000);

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        const category = searchParams.get('category');
        if (category && category !== 'all') {
            if (categories.length > 0) {
                const catTarget = category.toLowerCase().replace(/s$/, '');
                const exactCategory = categories.find(c => 
                    (c.id || '').toLowerCase().replace(/s$/, '') === catTarget || 
                    (c.name || '').toLowerCase().replace(/s$/, '') === catTarget
                );
                setSelectedCategory(exactCategory ? exactCategory.id : category);
            } else {
                setSelectedCategory(category);
            }
        } else {
            setSelectedCategory('all');
        }
        
        const brand = searchParams.get('brand');
        if (brand && brand !== 'all') {
            if (brands.length > 0) {
                const brandTarget = brand.toLowerCase().replace(/-/g, ' ');
                const exactBrand = brands.find(b => 
                    b.toLowerCase().replace(/-/g, ' ') === brandTarget || 
                    b.toLowerCase() === brand.toLowerCase()
                );
                setSelectedBrand(exactBrand || brand);
            } else {
                setSelectedBrand(brand);
            }
        } else {
            setSelectedBrand('all');
        }
    }, [searchParams, categories, brands]);

    useEffect(() => {
        filterProducts();
    }, [products, selectedCategory, selectedBrand, priceRange, searchParams]);

    const loadData = async () => {
        setLoading(true);
        try {
            const [productsData, categoriesData, brandsData] = await Promise.all([
                api.getProducts(),
                api.getCategories(),
                api.getBrands()
            ]);
            setProducts(productsData);
            setCategories(categoriesData);
            setBrands(brandsData);
            setFilteredProducts(productsData);
        } catch (error) {
            console.error('Error loading data:', error);
        }
        setLoading(false);
    };

    const filterProducts = () => {
        let filtered = [...products];
        
        if (selectedCategory && selectedCategory !== 'all') {
            const catTarget = selectedCategory.toLowerCase().replace(/s$/, ''); 
            filtered = filtered.filter(p => {
                const pCat = (p.category_id || p.category || '').toLowerCase().replace(/s$/, '');
                return pCat === catTarget;
            });
        }
        
        if (selectedBrand && selectedBrand !== 'all') {
            const brandTarget = selectedBrand.toLowerCase().replace(/-/g, ' ');
            filtered = filtered.filter(p => 
                (p.brand || '').toLowerCase().replace(/-/g, ' ') === brandTarget || 
                (p.brand || '') === selectedBrand
            );
        }
        
        const typeParam = searchParams.get('type');
        if (typeParam) {
            const typeStr = typeParam.toLowerCase().replace(/-/g, ' ');
            filtered = filtered.filter(p => 
                (p.name || '').toLowerCase().includes(typeStr) || 
                (p.description || '').toLowerCase().includes(typeStr)
            );
        }
        
        filtered = filtered.filter(p => p.price <= priceRange);
        
        setFilteredProducts(filtered);
    };

    if (loading) {
        return (
            <>
                <AnnouncementBar />
                <Header />
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                    <div className="spinner"></div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <AnnouncementBar />
            <Header />
            <div style={{
                padding: '40px 0',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                minHeight: 'calc(100vh - 200px)'
            }}>
                <div className="container">
                    <div style={{ marginBottom: '30px' }}>
                        <h1 style={{
                            fontSize: '2.5rem',
                            fontWeight: 600,
                            fontFamily: 'var(--font-secondary)',
                            marginBottom: '10px'
                        }}>Shop Skincare Products</h1>
                        <p style={{ color: 'var(--gray)' }}>Discover the best Indian skincare products</p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '280px 1fr',
                        gap: '30px'
                    }}>
                        {/* Sidebar Filters */}
                        <div style={{
                            background: 'white',
                            borderRadius: '16px',
                            padding: '20px',
                            boxShadow: 'var(--shadow-sm)',
                            height: 'fit-content',
                            position: 'sticky',
                            top: '100px'
                        }}>
                            <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Filters</h3>
                            
                            <div style={{ marginBottom: '25px' }}>
                                <h4 style={{ marginBottom: '12px', fontSize: '1rem', color: 'var(--primary)' }}>Categories</h4>
                                <button
                                    onClick={() => setSelectedCategory('all')}
                                    style={{
                                        display: 'block',
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '8px 12px',
                                        marginBottom: '5px',
                                        background: selectedCategory === 'all' ? 'var(--primary-light)' : 'transparent',
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        fontWeight: selectedCategory === 'all' ? 500 : 400
                                    }}
                                >
                                    All Products ({products.length})
                                </button>
                                {categories.map(cat => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setSelectedCategory(cat.id)}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            textAlign: 'left',
                                            padding: '8px 12px',
                                            marginBottom: '5px',
                                            background: selectedCategory === cat.id ? 'var(--primary-light)' : 'transparent',
                                            border: 'none',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            fontWeight: selectedCategory === cat.id ? 500 : 400
                                        }}
                                    >
                                        {cat.name} ({cat.product_count || 0})
                                    </button>
                                ))}
                            </div>

                            <div style={{ marginBottom: '25px' }}>
                                <h4 style={{ marginBottom: '12px', fontSize: '1rem', color: 'var(--primary)' }}>Brands</h4>
                                <select
                                    value={selectedBrand}
                                    onChange={(e) => setSelectedBrand(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        border: '1px solid var(--gray-light)',
                                        borderRadius: '8px',
                                        fontSize: '0.9rem'
                                    }}
                                >
                                    <option value="all">All Brands</option>
                                    {brands.map(brand => (
                                        <option key={brand} value={brand}>{brand}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <h4 style={{ marginBottom: '12px', fontSize: '1rem', color: 'var(--primary)' }}>Max Price: ₹{priceRange}</h4>
                                <input
                                    type="range"
                                    min="0"
                                    max="2000"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                                    style={{
                                        width: '100%',
                                        marginTop: '10px'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Products Grid */}
                        <div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '20px',
                                paddingBottom: '15px',
                                borderBottom: '1px solid var(--gray-light)'
                            }}>
                                <span>{filteredProducts.length} products found</span>
                            </div>

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(3, 1fr)',
                                gap: '20px'
                            }}>
                                {filteredProducts.map(product => (
                                    <Link key={product.id} to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                                        <div style={{
                                            background: 'white',
                                            borderRadius: '12px',
                                            overflow: 'hidden',
                                            boxShadow: 'var(--shadow-sm)',
                                            transition: 'all 0.3s',
                                            cursor: 'pointer'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-5px)';
                                            e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                                        }}>
                                            <div style={{
                                                width: '100%',
                                                aspectRatio: '1/1',
                                                overflow: 'hidden',
                                                background: '#f5f5f5'
                                            }}>
                                                <img 
                                                    src={product.image_url || 'https://via.placeholder.com/400x400/f5f5f5/cccccc?text=No+Image'} 
                                                    alt={product.name} 
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                        transition: 'transform 0.3s'
                                                    }} 
                                                />
                                            </div>
                                            <div style={{ padding: '15px' }}>
                                                <div style={{
                                                    fontSize: '0.7rem',
                                                    fontWeight: 600,
                                                    color: 'var(--primary)',
                                                    textTransform: 'uppercase',
                                                    marginBottom: '5px'
                                                }}>{product.brand}</div>
                                                <div style={{
                                                    fontSize: '0.9rem',
                                                    fontWeight: 600,
                                                    marginBottom: '5px',
                                                    color: 'var(--dark)',
                                                    lineHeight: 1.3
                                                }}>{product.name}</div>
                                                <div style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    marginBottom: '5px'
                                                }}>
                                                    <div style={{ color: '#FFB800' }}>
                                                        {'★'.repeat(Math.floor(product.rating || 4))}
                                                        {'☆'.repeat(5 - Math.floor(product.rating || 4))}
                                                    </div>
                                                    <span style={{ fontSize: '0.7rem', color: 'var(--gray)' }}>({product.reviews || 0})</span>
                                                </div>
                                                <div style={{
                                                    fontSize: '1.1rem',
                                                    fontWeight: 700,
                                                    color: 'var(--primary)'
                                                }}>
                                                    ₹{product.price}
                                                    {product.mrp && product.mrp > product.price && (
                                                        <>
                                                            <span style={{
                                                                fontSize: '0.8rem',
                                                                color: 'var(--gray)',
                                                                textDecoration: 'line-through',
                                                                marginLeft: '8px'
                                                            }}>₹{product.mrp}</span>
                                                            <span style={{
                                                                fontSize: '0.7rem',
                                                                color: '#10b981',
                                                                marginLeft: '8px'
                                                            }}>{Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF</span>
                                                        </>
                                                    )}
                                                </div>
                                                <div style={{
                                                    marginTop: '10px',
                                                    fontSize: '0.7rem',
                                                    color: 'var(--primary)',
                                                    background: 'rgba(216,201,182,0.2)',
                                                    padding: '4px 8px',
                                                    borderRadius: '20px',
                                                    display: 'inline-block'
                                                }}>
                                                    <i className="fas fa-coins"></i> Earn 10 Peenies
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />

            <style>{`
                @media (max-width: 992px) {
                    .products-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (max-width: 768px) {
                    .products-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </>
    );
};

export default ProductsPage;