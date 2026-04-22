import React from 'react';
import { testimonials } from '../../data/products';

const Testimonials = () => {
    return (
        <section className="testimonials" style={{ padding: '80px 0', background: 'var(--light)' }}>
            <div className="container">
                <div className="section-header" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 50px' }}>
                    <span className="section-tag" style={{ display: 'inline-block', fontSize: '0.8rem', letterSpacing: '2px', color: 'var(--primary)', fontWeight: 600, marginBottom: '15px', textTransform: 'uppercase' }}>TESTIMONIALS</span>
                    <h2 className="section-title" style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '15px', fontFamily: 'var(--font-secondary)' }}>What Our Indian Customers Say</h2>
                    <p className="section-description" style={{ fontSize: '1rem', color: 'var(--gray)', lineHeight: 1.8 }}>Real stories from real people earning real rewards</p>
                </div>
                <div className="testimonials-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '30px'
                }}>
                    {testimonials.map(testimonial => (
                        <div key={testimonial.id} className="testimonial-card" style={{
                            background: 'var(--white)',
                            padding: '30px',
                            borderRadius: 'var(--border-radius)',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'all 0.3s'
                        }}>
                            <div className="testimonial-rating" style={{ color: '#FFB800', marginBottom: '20px' }}>
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <i key={i} className="fas fa-star"></i>
                                ))}
                            </div>
                            <p className="testimonial-text" style={{
                                color: 'var(--gray-dark)',
                                fontStyle: 'italic',
                                lineHeight: 1.8,
                                marginBottom: '20px',
                                fontSize: '0.95rem'
                            }}>"{testimonial.comment}"</p>
                            <div className="testimonial-author" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <img src={testimonial.image} alt={testimonial.name} style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    objectFit: 'cover'
                                }} />
                                <div>
                                    <h4 style={{ fontSize: '1rem', marginBottom: '5px' }}>{testimonial.name}</h4>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>{testimonial.location} • {testimonial.points} Peenies</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                .testimonial-card:hover {
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-lg);
                }
                @media (max-width: 768px) {
                    .testimonials-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </section>
    );
};

export default Testimonials;