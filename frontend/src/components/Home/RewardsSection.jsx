// src/components/Home/RewardsSection.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const RewardsSection = () => {
    const rewardCards = [
        {
            icon: 'fa-camera',
            title: 'Photo Milestones',
            rewards: [
                { label: 'Day 1 Photo', points: '+5 Peenies' },
                { label: 'Day 7 Photo', points: '+9 Peenies' },
                { label: 'Day 14 Photo', points: '+14 Peenies' },
                { label: 'Day 30 Photo', points: '+25 Peenies', highlight: true }
            ],
            total: '53 Peenies'
        },
        {
            icon: 'fa-calendar-check',
            title: 'Routine Streaks',
            rewards: [
                { label: 'Daily Login', points: '+2 Peenies' },
                { label: '7 Day Streak', points: '+10 Peenies' },
                { label: '30 Day Streak', points: '+25 Peenies', highlight: true }
            ],
            total: '37+ Peenies'
        },
        {
            icon: 'fa-shopping-bag',
            title: 'Purchase Rewards',
            rewards: [
                { label: 'Per Product', points: '+10 Peenies' },
                { label: 'First Purchase', points: '+50 Peenies' },
                { label: 'Product Review', points: '+5 Peenies' }
            ],
            total: 'Up to 65+ Peenies'
        }
    ];

    return (
        <section className="rewards-section" style={{
            padding: '80px 0',
            background: 'var(--off-white)'
        }}>
            <div className="container">
                <div className="section-header" style={{
                    textAlign: 'center',
                    maxWidth: '600px',
                    margin: '0 auto 50px'
                }}>
                    <span className="section-tag" style={{
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        letterSpacing: '2px',
                        color: 'var(--primary)',
                        textTransform: 'uppercase',
                        marginBottom: '15px'
                    }}>EARNING STRUCTURE</span>
                    <h2 className="section-title" style={{
                        fontSize: '2.5rem',
                        marginBottom: '20px',
                        color: 'var(--dark)',
                        fontFamily: 'var(--font-secondary)'
                    }}>How Many Peenies You Can Earn</h2>
                    <p className="section-description" style={{
                        color: 'var(--gray)',
                        fontSize: '1rem'
                    }}>Transparent rewards system - no hidden terms, just real earnings</p>
                </div>

                <div className="rewards-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '30px',
                    marginBottom: '40px'
                }}>
                    {rewardCards.map((card, idx) => (
                        <div key={idx} className="reward-card-detailed" style={{
                            background: 'var(--white)',
                            borderRadius: 'var(--border-radius)',
                            padding: '30px',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--gray-light)',
                            transition: 'all 0.3s ease'
                        }}>
                            <div className="reward-card-header" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                marginBottom: '25px'
                            }}>
                                <div className="reward-icon-large" style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'var(--primary-light)',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.5rem',
                                    color: 'var(--primary)'
                                }}>
                                    <i className={`fas ${card.icon}`}></i>
                                </div>
                                <h3 style={{
                                    fontSize: '1.2rem',
                                    color: 'var(--dark)'
                                }}>{card.title}</h3>
                            </div>
                            <div className="reward-list" style={{ marginBottom: '25px' }}>
                                {card.rewards.map((reward, rIdx) => (
                                    <div key={rIdx} className={`reward-row ${reward.highlight ? 'highlight' : ''}`} style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '12px 0',
                                        borderBottom: '1px solid var(--gray-light)',
                                        ...(reward.highlight && {
                                            background: 'var(--primary-light)',
                                            margin: '0 -20px',
                                            padding: '12px 20px',
                                            borderRadius: 'var(--border-radius-sm)',
                                            borderBottom: 'none'
                                        })
                                    }}>
                                        <span>{reward.label}</span>
                                        <span className="reward-points-badge" style={{
                                            background: 'var(--primary-light)',
                                            color: 'var(--primary-dark)',
                                            padding: '5px 12px',
                                            borderRadius: '50px',
                                            fontWeight: 600,
                                            fontSize: '0.85rem'
                                        }}>{reward.points}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="reward-total" style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingTop: '20px',
                                borderTop: '2px solid var(--gray-light)',
                                fontWeight: 600
                            }}>
                                <span>Total Possible</span>
                                <strong style={{
                                    color: 'var(--primary)',
                                    fontSize: '1.2rem'
                                }}>{card.total}</strong>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="conversion-box" style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                    borderRadius: 'var(--border-radius)',
                    padding: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '30px',
                    color: 'var(--white)'
                }}>
                    <div className="conversion-content">
                        <h4 style={{
                            fontSize: '1.3rem',
                            marginBottom: '15px',
                            fontFamily: 'var(--font-secondary)'
                        }}>Peenie Conversion Rate</h4>
                        <div className="conversion-rate" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '20px',
                            marginBottom: '10px'
                        }}>
                            <span className="rate-value" style={{
                                fontSize: '2rem',
                                fontWeight: 700
                            }}>100 Peenies</span>
                            <i className="fas fa-arrow-right" style={{ fontSize: '1.5rem', opacity: 0.8 }}></i>
                            <span className="rate-value" style={{
                                fontSize: '2rem',
                                fontWeight: 700
                            }}>₹100 Discount</span>
                        </div>
                        <p className="conversion-note" style={{
                            opacity: 0.9,
                            fontSize: '0.9rem'
                        }}>Maximum discount ₹1000 per order</p>
                    </div>
                    <Link to="/rewards" className="btn btn-outline" style={{
                        borderColor: 'rgba(255,255,255,0.5)',
                        color: 'var(--white)',
                        padding: '12px 28px',
                        borderRadius: '50px',
                        textDecoration: 'none',
                        fontWeight: 500,
                        background: 'transparent',
                        border: '1.5px solid rgba(255,255,255,0.3)'
                    }}>
                        View Full Rewards Program
                    </Link>
                </div>
            </div>

            <style>{`
                .reward-card-detailed:hover {
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-md);
                    border-color: var(--primary);
                }
                .conversion-box .btn-outline:hover {
                    border-color: var(--white);
                    background: rgba(255,255,255,0.1);
                }
                @media (max-width: 1024px) {
                    .rewards-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (max-width: 768px) {
                    .rewards-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .conversion-box {
                        flex-direction: column;
                        text-align: center;
                    }
                    .conversion-rate {
                        justify-content: center;
                    }
                }
            `}</style>
        </section>
    );
};

export default RewardsSection;