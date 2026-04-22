// src/pages/WalletPage.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import AnnouncementBar from '../components/Layout/AnnouncementBar';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Button from '../components/Common/Button';

const WalletPage = () => {
    const { currentUser, userData, updateUserData } = useAuth();
    const [redeemAmount, setRedeemAmount] = useState(0);

    const handleRedeem = async () => {
        if (redeemAmount < 100) {
            toast.error('Minimum redemption is 100 Peenies');
            return;
        }
        if (redeemAmount > (userData?.walletBalance || 0)) {
            toast.error('Insufficient balance');
            return;
        }

        const discount = Math.floor(redeemAmount / 100) * 100;
        const newBalance = (userData?.walletBalance || 0) - redeemAmount;
        await updateUserData({ walletBalance: newBalance });
        
        toast.success(`Redeemed ${redeemAmount} Peenies! Got ₹${discount} discount`);
        setRedeemAmount(0);
    };

    return (
        <>
            <AnnouncementBar />
            <Header />
            <div className="wallet-page" style={{
                padding: '60px 0',
                background: 'linear-gradient(135deg, #fff 0%, #f8f6f5 100%)',
                minHeight: 'calc(100vh - 200px)'
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h1 style={{
                            fontSize: '2.5rem',
                            fontWeight: 600,
                            marginBottom: '10px',
                            fontFamily: 'Playfair Display, serif'
                        }}>My Peenie Wallet</h1>
                        <p style={{ color: '#8C8C8C' }}>Track your rewards and redeem for discounts</p>
                    </div>

                    <div style={{
                        background: 'linear-gradient(135deg, #9B4B3E, #7A3A2F)',
                        borderRadius: '20px',
                        padding: '40px',
                        color: 'white',
                        textAlign: 'center',
                        marginBottom: '40px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.12)'
                    }}>
                        <div style={{ fontSize: '1rem', marginBottom: '10px', opacity: 0.9 }}>Current Balance</div>
                        <div style={{ fontSize: '4rem', fontWeight: 700 }}>{userData?.walletBalance || 0}</div>
                        <div style={{ fontSize: '1rem', opacity: 0.9 }}>Peenies</div>
                        <div style={{ marginTop: '15px' }}>
                            <span style={{
                                background: 'rgba(255,255,255,0.2)',
                                padding: '5px 15px',
                                borderRadius: '20px',
                                fontSize: '0.9rem'
                            }}>
                                = ₹{Math.floor((userData?.walletBalance || 0) / 100) * 100} Discount Value
                            </span>
                        </div>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '30px',
                        marginBottom: '40px'
                    }}>
                        <div style={{
                            background: 'white',
                            borderRadius: '16px',
                            padding: '25px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                        }}>
                            <h3 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <i className="fas fa-chart-line" style={{ color: '#9B4B3E' }}></i>
                                How to Earn
                            </h3>
                            <ul style={{ listStyle: 'none' }}>
                                <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <i className="fas fa-check-circle" style={{ color: '#10b981' }}></i>
                                    Complete daily routine: +2 Peenies per step
                                </li>
                                <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <i className="fas fa-check-circle" style={{ color: '#10b981' }}></i>
                                    Upload progress photos: Up to 53 Peenies
                                </li>
                                <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <i className="fas fa-check-circle" style={{ color: '#10b981' }}></i>
                                    Make a purchase: +10 Peenies per product
                                </li>
                            </ul>
                        </div>

                        <div style={{
                            background: 'white',
                            borderRadius: '16px',
                            padding: '25px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                        }}>
                            <h3 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <i className="fas fa-gift" style={{ color: '#9B4B3E' }}></i>
                                Redeem Rewards
                            </h3>
                            <div style={{ marginBottom: '20px' }}>
                                <div style={{ marginBottom: '10px', fontWeight: 500 }}>100 Peenies = ₹100 Discount</div>
                                <div style={{ fontSize: '0.9rem', color: '#8C8C8C' }}>Maximum ₹1000 discount per order</div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <input
                                    type="number"
                                    value={redeemAmount}
                                    onChange={(e) => setRedeemAmount(parseInt(e.target.value) || 0)}
                                    placeholder="Enter Peenies to redeem"
                                    style={{
                                        flex: 1,
                                        padding: '12px',
                                        border: '1px solid #E5E5E5',
                                        borderRadius: '30px',
                                        fontSize: '0.9rem'
                                    }}
                                />
                                <Button onClick={handleRedeem} disabled={redeemAmount < 100 || redeemAmount > (userData?.walletBalance || 0)}>
                                    Redeem
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default WalletPage;