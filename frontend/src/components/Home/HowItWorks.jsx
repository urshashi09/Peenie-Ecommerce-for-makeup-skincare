// src/components/Home/HowItWorks.jsx
import React from 'react';

const HowItWorks = () => {
    const steps = [
        { number: '01', icon: 'fa-user-plus', title: 'Create Account', description: 'Sign up for free and get 50 bonus Peenies instantly' },
        { number: '02', icon: 'fa-clipboard-list', title: 'Build Routine', description: 'Create your personalized skincare routine' },
        { number: '03', icon: 'fa-check-circle', title: 'Track Progress', description: 'Complete steps and upload progress photos' },
        { number: '04', icon: 'fa-gift', title: 'Earn & Redeem', description: 'Collect Peenies and get discounts' }
    ];

    return (
        <section className="how-it-works" style={{
            padding: '80px 0',
            background: 'var(--white)'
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
                    }}>HOW IT WORKS</span>
                    <h2 className="section-title" style={{
                        fontSize: '2.5rem',
                        marginBottom: '20px',
                        color: 'var(--dark)',
                        fontFamily: 'var(--font-secondary)'
                    }}>Your Journey to Rewards</h2>
                    <p className="section-description" style={{
                        color: 'var(--gray)',
                        fontSize: '1rem'
                    }}>Simple steps to start earning Peenies and redeeming rewards</p>
                </div>

                <div className="steps-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '30px'
                }}>
                    {steps.map((step, index) => (
                        <div key={index} className="step-card" style={{
                            textAlign: 'center',
                            padding: '30px',
                            background: 'var(--white)',
                            borderRadius: 'var(--border-radius)',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--gray-light)',
                            transition: 'all 0.3s ease',
                            position: 'relative'
                        }}>
                            <div className="step-number" style={{
                                position: 'absolute',
                                top: '15px',
                                left: '15px',
                                fontSize: '2rem',
                                fontWeight: 700,
                                color: 'var(--gray-light)',
                                fontFamily: 'var(--font-secondary)',
                                opacity: 0.5
                            }}>{step.number}</div>
                            <div className="step-icon" style={{
                                width: '70px',
                                height: '70px',
                                background: 'var(--primary-light)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px',
                                fontSize: '1.8rem',
                                color: 'var(--primary)',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <i className={`fas ${step.icon}`}></i>
                            </div>
                            <h3 style={{
                                fontSize: '1.2rem',
                                marginBottom: '12px',
                                color: 'var(--dark)'
                            }}>{step.title}</h3>
                            <p style={{
                                color: 'var(--gray)',
                                fontSize: '0.9rem',
                                lineHeight: '1.6'
                            }}>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .step-card:hover {
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-md);
                    border-color: var(--primary-light);
                }
                @media (max-width: 1024px) {
                    .steps-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (max-width: 768px) {
                    .steps-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default HowItWorks;