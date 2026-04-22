import React from 'react';

const CTASection = () => {
    return (
        <section className="cta-section" style={{
            padding: '100px 0',
            background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))',
            color: 'var(--white)',
            textAlign: 'center'
        }}>
            <div className="container">
                <div className="cta-content" style={{ maxWidth: '700px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', fontFamily: 'var(--font-secondary)' }}>Start Earning Peenies Today</h2>
                    <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '40px' }}>Join thousands of Indian customers who are getting rewarded for their skincare journey</p>
                    <div className="cta-actions" style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '30px' }}>
                        <a href="#" className="btn btn-primary btn-large" style={{
                            padding: '16px 40px',
                            borderRadius: '50px',
                            textDecoration: 'none',
                            fontWeight: 500,
                            fontSize: '1.1rem',
                            background: 'var(--white)',
                            color: 'var(--primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>Create Free Account</a>
                        <a href="#how-it-works" className="btn btn-outline-light" style={{
                            padding: '16px 40px',
                            borderRadius: '50px',
                            textDecoration: 'none',
                            fontWeight: 500,
                            fontSize: '1.1rem',
                            background: 'transparent',
                            border: '2px solid var(--white)',
                            color: 'var(--white)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>See How It Works</a>
                    </div>
                    <div className="cta-stats" style={{ display: 'flex', justifyContent: 'center', gap: '30px' }}>
                        <span style={{ fontSize: '0.95rem', opacity: 0.9 }}><i className="fas fa-check-circle"></i> No credit card required</span>
                        <span style={{ fontSize: '0.95rem', opacity: 0.9 }}><i className="fas fa-gift"></i> Get 50 bonus Peenies on signup</span>
                    </div>
                </div>
            </div>
            <style>{`
                @media (max-width: 768px) {
                    .cta-actions { flex-direction: column; }
                    .cta-stats { flex-direction: column; gap: 15px; }
                }
            `}</style>
        </section>
    );
};

export default CTASection;