// src/components/Home/TrustBadges.jsx
import React from 'react';

const TrustBadges = () => {
    const badges = [
        { icon: 'fa-leaf', text: '100% Authentic Products' },
        { icon: 'fa-truck', text: 'Free Shipping ₹499+' },
        { icon: 'fa-undo-alt', text: 'Easy Returns' },
        { icon: 'fa-shield-alt', text: 'Secure Payments' },
        { icon: 'fa-gem', text: 'Rewards Program' }
    ];

    return (
        <section className="trust-badges" style={{
            padding: '40px 0',
            background: 'var(--white)',
            borderTop: '1px solid var(--gray-light)',
            borderBottom: '1px solid var(--gray-light)'
        }}>
            <div className="container">
                <div className="badges-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(5, 1fr)',
                    gap: '30px'
                }}>
                    {badges.map((badge, index) => (
                        <div key={index} className="badge" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            justifyContent: 'center'
                        }}>
                            <i className={`fas ${badge.icon}`} style={{
                                fontSize: '1.5rem',
                                color: 'var(--primary)'
                            }}></i>
                            <span style={{
                                fontSize: '0.9rem',
                                fontWeight: 500,
                                color: 'var(--dark)'
                            }}>{badge.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    .badges-grid {
                        grid-template-columns: repeat(3, 1fr) !important;
                    }
                }
                @media (max-width: 768px) {
                    .badges-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                    .badge {
                        justify-content: flex-start !important;
                    }
                }
                @media (max-width: 480px) {
                    .badges-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default TrustBadges;