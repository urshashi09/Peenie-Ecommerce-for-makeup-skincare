// src/pages/DashboardPage.jsx - Simplified working version
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const DashboardPage = () => {
    const { currentUser, userData, loading, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // If not logged in after loading, redirect to login
        if (!loading && !currentUser) {
            navigate('/login');
        }
    }, [currentUser, loading, navigate]);

    const handleLogout = async () => {
        await logout();
        toast.success('Logged out successfully');
        navigate('/');
    };

    // Show loading state
    if (loading) {
        return (
            <>
                <AnnouncementBar />
                <Header />
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '60vh'
                }}>
                    <div className="spinner"></div>
                </div>
                <Footer />
            </>
        );
    }

    // If no user, show nothing (will redirect)
    if (!currentUser) {
        return null;
    }

    // Dashboard stats
    const stats = [
        { label: 'Wallet Balance', value: `₹${userData?.walletBalance || 0}`, icon: 'fas fa-wallet', color: '#d8c9b6' },
        { label: 'Total Peenies', value: userData?.totalPeenies || 0, icon: 'fas fa-coins', color: '#c07a87' },
        { label: 'Routine Streak', value: `${userData?.routineStreak || 0} days`, icon: 'fas fa-fire', color: '#f5d3c8' },
        { label: 'Products Bought', value: userData?.productsBought || 0, icon: 'fas fa-shopping-bag', color: '#8c6a5d' }
    ];

    const quickActions = [
        { title: 'Track Routine', icon: 'fas fa-clipboard-list', link: '/routine', color: '#d8c9b6' },
        { title: 'Upload Photos', icon: 'fas fa-camera', link: '/photo', color: '#c07a87' },
        { title: 'View Wallet', icon: 'fas fa-wallet', link: '/wallet', color: '#f5d3c8' },
        { title: 'Shop Products', icon: 'fas fa-shopping-bag', link: '/products', color: '#8c6a5d' }
    ];

    return (
        <>
            <AnnouncementBar />
            <Header />
            <div style={{
                padding: '60px 0',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                minHeight: 'calc(100vh - 200px)'
            }}>
                <div className="container">
                    {/* Welcome Section */}
                    <div style={{
                        background: 'white',
                        borderRadius: '20px',
                        padding: '30px',
                        marginBottom: '30px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                            <div>
                                <h1 style={{
                                    fontSize: '2rem',
                                    fontWeight: 600,
                                    fontFamily: 'var(--font-secondary)',
                                    marginBottom: '10px'
                                }}>
                                    Welcome back, {currentUser?.displayName || currentUser?.email?.split('@')[0]}!
                                </h1>
                                <p style={{ color: 'var(--gray)' }}>
                                    Keep up your skincare streak to earn more Peenies!
                                </p>
                            </div>
                            {currentUser?.photoURL && (
                                <img 
                                    src={currentUser.photoURL} 
                                    alt={currentUser.displayName}
                                    style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        border: '3px solid var(--primary-light)'
                                    }}
                                />
                            )}
                            <button
                                onClick={handleLogout}
                                style={{
                                    padding: '10px 20px',
                                    background: 'transparent',
                                    border: '1px solid var(--gray-light)',
                                    borderRadius: '30px',
                                    cursor: 'pointer',
                                    color: 'var(--gray)'
                                }}
                            >
                                <i className="fas fa-sign-out-alt"></i> Logout
                            </button>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '20px',
                        marginBottom: '40px'
                    }}>
                        {stats.map((stat, index) => (
                            <div key={index} style={{
                                background: 'white',
                                padding: '25px',
                                borderRadius: '16px',
                                textAlign: 'center',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                                transition: 'all 0.3s'
                            }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: `${stat.color}20`,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 15px'
                                }}>
                                    <i className={stat.icon} style={{ fontSize: '1.5rem', color: stat.color }}></i>
                                </div>
                                <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '5px' }}>{stat.value}</h3>
                                <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Quick Actions */}
                    <h2 style={{
                        fontSize: '1.5rem',
                        fontWeight: 600,
                        marginBottom: '20px',
                        fontFamily: 'var(--font-secondary)'
                    }}>Quick Actions</h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '20px',
                        marginBottom: '40px'
                    }}>
                        {quickActions.map((action, index) => (
                            <Link key={index} to={action.link} style={{
                                textDecoration: 'none',
                                background: 'white',
                                padding: '30px 20px',
                                borderRadius: '16px',
                                textAlign: 'center',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                                transition: 'all 0.3s',
                                cursor: 'pointer'
                            }}>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    background: `${action.color}20`,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 15px'
                                }}>
                                    <i className={action.icon} style={{ fontSize: '1.8rem', color: action.color }}></i>
                                </div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--dark)' }}>{action.title}</h3>
                            </Link>
                        ))}
                    </div>

                    {/* Today's Routine Preview */}
                    <div style={{
                        background: 'white',
                        borderRadius: '20px',
                        padding: '30px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
                    }}>
                        <h2 style={{
                            fontSize: '1.3rem',
                            fontWeight: 600,
                            marginBottom: '20px',
                            fontFamily: 'var(--font-secondary)'
                        }}>Today's Routine</h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '20px'
                        }}>
                            <div>
                                <h3 style={{ fontSize: '1rem', marginBottom: '15px', color: 'var(--primary)' }}>Morning Routine</h3>
                                {['Cleanser', 'Vitamin C Serum', 'Moisturizer', 'Sunscreen'].map((step, idx) => (
                                    <div key={idx} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '10px',
                                        marginBottom: '8px',
                                        background: 'var(--off-white)',
                                        borderRadius: '10px'
                                    }}>
                                        <span>{step}</span>
                                        <button style={{
                                            padding: '5px 15px',
                                            background: 'var(--primary-light)',
                                            border: 'none',
                                            borderRadius: '20px',
                                            fontSize: '0.75rem',
                                            cursor: 'pointer'
                                        }}>Complete +2</button>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1rem', marginBottom: '15px', color: 'var(--primary)' }}>Night Routine</h3>
                                {['Oil Cleanser', 'Face Wash', 'Retinol Serum', 'Night Cream'].map((step, idx) => (
                                    <div key={idx} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '10px',
                                        marginBottom: '8px',
                                        background: 'var(--off-white)',
                                        borderRadius: '10px'
                                    }}>
                                        <span>{step}</span>
                                        <button style={{
                                            padding: '5px 15px',
                                            background: 'var(--primary-light)',
                                            border: 'none',
                                            borderRadius: '20px',
                                            fontSize: '0.75rem',
                                            cursor: 'pointer'
                                        }}>Complete +2</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />

            <style>{`
                .stat-card:hover, .quick-actions-grid a:hover {
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-md);
                }
                @media (max-width: 1024px) {
                    .stats-grid, .quick-actions-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (max-width: 640px) {
                    .stats-grid, .quick-actions-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </>
    );
};

export default DashboardPage;